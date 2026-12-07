/**
 * API Client for RuralEdu Backend
 * =================================
 * Connects React UI to FastAPI backend with automatic offline fallback handling
 * and resilient JSON parsing to prevent "Unexpected end of JSON input" errors.
 */

import { getCachedCurriculum, queueOfflineAttempt } from './offlineStorage';

const BASE_URL = '/api';

export interface UserSession {
  id: string;
  email: string;
  full_name: string;
  role: 'student' | 'teacher' | 'admin';
  avatar_url: string;
  preferred_language: string;
  profile?: any;
}

/**
 * Robust JSON fetch wrapper that never throws "Unexpected end of JSON input".
 * Handles empty bodies, proxy failures, HTML error pages, and network dropouts gracefully.
 */
async function safeFetch(url: string, options?: RequestInit): Promise<{ ok: boolean; status: number; data: any; error?: string }> {
  try {
    const res = await fetch(url, options);
    const text = await res.text();
    let data: any = null;

    if (text && text.trim().length > 0) {
      try {
        data = JSON.parse(text);
      } catch (parseErr) {
        // Response was not JSON (e.g. HTML 502/504 or proxy error page)
        data = { detail: text.length < 200 ? text : `Server returned error (${res.status})` };
      }
    } else {
      data = { detail: res.ok ? null : `Server returned HTTP ${res.status} with empty response` };
    }

    let errorMsg: string | undefined = undefined;
    if (!res.ok) {
      if (typeof data?.detail === 'string') {
        errorMsg = data.detail;
      } else if (Array.isArray(data?.detail)) {
        errorMsg = data.detail.map((d: any) => d.msg || JSON.stringify(d)).join(', ');
      } else {
        errorMsg = `Server error (${res.status})`;
      }
    }
    return { ok: res.ok, status: res.status, data, error: errorMsg };
  } catch (netErr: any) {
    return { ok: false, status: 0, data: null, error: netErr?.message || 'Network connection failed' };
  }
}

export const api = {
  // 1. Auth: Login
  async login(email: string, password: string) {
    const res = await safeFetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim(), password })
    });

    if (res.ok && res.data) {
      return res.data;
    }

    // Check if user was registered locally in offline mode
    const offlineUsers: UserSession[] = JSON.parse(localStorage.getItem('ruraledu_offline_users') || '[]');
    const matched = offlineUsers.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (matched) {
      return {
        message: 'Offline login successful',
        user: matched,
        token: `offline-token-${matched.id}`
      };
    }

    if (res.status === 401 || res.status === 400) {
      throw new Error(res.error || 'Invalid email or password.');
    }

    // Backend offline fallback explanation
    throw new Error(res.error || 'Unable to connect to backend server. Please verify the server is running on port 8000.');
  },

  // 1. Auth: Register
  async register(data: any) {
    const res = await safeFetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (res.ok && res.data) {
      // Cache user locally for offline access
      const offlineUsers: UserSession[] = JSON.parse(localStorage.getItem('ruraledu_offline_users') || '[]');
      if (!offlineUsers.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
        offlineUsers.push(res.data.user);
        localStorage.setItem('ruraledu_offline_users', JSON.stringify(offlineUsers));
      }
      return res.data;
    }

    // If server returned a business validation error (e.g. account already exists)
    if (res.status === 400 || res.status === 422) {
      throw new Error(res.error || 'An account with this email already exists.');
    }

    // If backend server is unreachable (status 0, 502, 504), activate offline student registration
    console.warn('Backend server unreachable during registration. Creating local offline student profile...');
    const offlineUser: UserSession = {
      id: `usr-offline-${Date.now()}`,
      email: data.email,
      full_name: data.full_name,
      role: data.role || 'student',
      avatar_url: data.avatar_url || 'avatar-1',
      preferred_language: data.preferred_language || 'en',
      profile: {
        grade_level: data.grade_level || 6,
        preferred_language: data.preferred_language || 'en',
        school_name: data.school_name || 'Govt Model High School',
        village_district: data.village_district || 'Belhe, Pune',
        current_xp: 50,
        current_level: 1,
        streak_days: 1,
        total_quizzes_completed: 0
      }
    };

    const offlineUsers: UserSession[] = JSON.parse(localStorage.getItem('ruraledu_offline_users') || '[]');
    offlineUsers.push(offlineUser);
    localStorage.setItem('ruraledu_offline_users', JSON.stringify(offlineUsers));

    return {
      message: 'Offline student profile initialized successfully',
      user: offlineUser,
      token: `offline-token-${offlineUser.id}`
    };
  },

  async updateLanguage(userId: string, preferred_language: string) {
    const res = await safeFetch(`${BASE_URL}/auth/profile/${userId}/language`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ preferred_language })
    });
    return res.data || { status: 'offline', preferred_language };
  },

  // 2. Curriculum
  async getSubjects() {
    const res = await safeFetch(`${BASE_URL}/curriculum/subjects`);
    if (res.ok && res.data) {
      return res.data;
    }
    const cached = await getCachedCurriculum();
    return cached ? cached.subjects : [];
  },

  async getLessons(subjectId?: string, topic?: string) {
    let url = `${BASE_URL}/curriculum/lessons`;
    const params = new URLSearchParams();
    if (subjectId) params.append('subject_id', subjectId);
    if (topic) params.append('topic', topic);
    if (params.toString()) url += `?${params.toString()}`;

    const res = await safeFetch(url);
    if (res.ok && res.data) {
      return res.data;
    }

    const cached = await getCachedCurriculum();
    if (cached && cached.lessons) {
      return cached.lessons.filter((l: any) =>
        (!subjectId || l.subject_id === subjectId) && (!topic || l.topic === topic)
      );
    }
    return [];
  },

  async getQuestions(subjectId?: string, topic?: string, difficulty?: string, language: string = 'en', limit: number = 5) {
    let url = `${BASE_URL}/curriculum/questions?language=${language}&limit=${limit}`;
    if (subjectId) url += `&subject_id=${subjectId}`;
    if (topic) url += `&topic=${topic}`;
    if (difficulty) url += `&difficulty_level=${difficulty}`;

    const res = await safeFetch(url);
    if (res.ok && res.data) {
      return res.data;
    }

    const cached = await getCachedCurriculum();
    if (cached && cached.questions) {
      let filtered = cached.questions.filter((q: any) =>
        (!subjectId || q.subject_id === subjectId) &&
        (!topic || q.topic === topic) &&
        (!difficulty || q.difficulty_level === difficulty)
      );
      if (filtered.length === 0) filtered = cached.questions;
      return filtered.slice(0, limit);
    }
    return [];
  },

  async getOfflinePackage() {
    const res = await safeFetch(`${BASE_URL}/curriculum/offline-package`);
    if (!res.ok) throw new Error(res.error || 'Failed to download offline package');
    return res.data;
  },

  // 3. Quiz & Knowledge Tracing
  async submitQuiz(payload: any) {
    const res = await safeFetch(`${BASE_URL}/quiz/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok && res.data) {
      return res.data;
    }

    // Offline queuing fallback
    await queueOfflineAttempt({
      client_uuid: payload.client_uuid || `offline-${Date.now()}`,
      student_id: payload.student_id,
      subject_id: payload.subject_id,
      topic: payload.topic,
      difficulty_level: payload.difficulty_level,
      total_questions: payload.total_questions,
      correct_answers: payload.correct_answers,
      time_taken_seconds: payload.time_taken_seconds || 30,
      client_timestamp: new Date().toISOString(),
      responses: payload.responses
    });

    return {
      status: 'offline_queued',
      message: 'Attempt saved offline in IndexedDB. Will sync when back online!',
      score_percentage: Math.round((payload.correct_answers / Math.max(1, payload.total_questions)) * 100),
      xp_earned: 50 + (payload.correct_answers * 15)
    };
  },

  async getQuizHistory(studentId: string) {
    const res = await safeFetch(`${BASE_URL}/quiz/history/${studentId}`);
    return res.ok && res.data ? res.data : [];
  },

  // 4. Adaptive Recommendations
  async getRecommendations(studentId: string) {
    const res = await safeFetch(`${BASE_URL}/recommendations/${studentId}`);
    return res.ok && res.data ? res.data : [];
  },

  async completeRecommendation(recId: string) {
    const res = await safeFetch(`${BASE_URL}/recommendations/complete/${recId}`, { method: 'POST' });
    return res.ok && res.data ? res.data : null;
  },

  // 5. RAG AI Tutor
  async tutorChat(query: string, studentId: string = 'guest', language: string = 'en', requestHintOnly: boolean = false) {
    const res = await safeFetch(`${BASE_URL}/tutor/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query,
        student_id: studentId,
        language,
        request_hint_only: requestHintOnly
      })
    });
    return res.ok && res.data ? res.data : { response: "AI Tutor is temporarily operating in local offline mode." };
  },

  // 6. Gamification
  async getLeaderboard() {
    const res = await safeFetch(`${BASE_URL}/gamification/leaderboard`);
    return res.ok && res.data ? res.data : [];
  },

  async getBadges(studentId: string) {
    const res = await safeFetch(`${BASE_URL}/gamification/badges/${studentId}`);
    return res.ok && res.data ? res.data : [];
  },

  // 7. Teacher Dashboard
  async getTeacherDashboard() {
    const res = await safeFetch(`${BASE_URL}/teacher/dashboard`);
    if (!res.ok) throw new Error(res.error || 'Failed to fetch teacher dashboard');
    return res.data;
  },

  // 8. Evaluation Metrics
  async getEvaluationMetrics() {
    const res = await safeFetch(`${BASE_URL}/evaluation/metrics`);
    return res.ok && res.data ? res.data : null;
  }
};
