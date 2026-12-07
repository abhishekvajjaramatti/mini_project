import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { StudentRegistrationPage } from './pages/StudentRegistrationPage';
import { LoginPage } from './pages/LoginPage';
import { StudentDashboard } from './pages/StudentDashboard';
import { SubjectSelectionPage } from './pages/SubjectSelectionPage';
import { InteractiveQuizPage } from './pages/InteractiveQuizPage';
import { AITutorChatPage } from './pages/AITutorChatPage';
import { PersonalizedLearningPage } from './pages/PersonalizedLearningPage';
import { GamificationPage } from './pages/GamificationPage';
import { StudentProgressDashboard } from './pages/StudentProgressDashboard';
import { TeacherDashboard } from './pages/TeacherDashboard';
import { LanguageSelectionPage } from './pages/LanguageSelectionPage';
import { OfflineLearningPage } from './pages/OfflineLearningPage';
import { UserSession } from './services/api';

export function App() {
  const [user, setUser] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem('ruraledu_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activePage, setActivePage] = useState<string>(() => {
    const savedUser = localStorage.getItem('ruraledu_user');
    return savedUser ? 'dashboard' : 'landing';
  });

  const [pageHistory, setPageHistory] = useState<string[]>([]);
  const [language, setLanguage] = useState<string>('kn');
  const [quizParams, setQuizParams] = useState<any>({
    subject_id: 'sub-math',
    topic: 'Fractions',
    difficulty_level: 'beginner'
  });

  // Register service worker on initial mount
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((reg) => console.log('[PWA] Service Worker registered with scope:', reg.scope))
        .catch((err) => console.warn('[PWA] Service Worker registration failed:', err));
    }
  }, []);

  const handleLoginSuccess = (loggedInUser: UserSession) => {
    setUser(loggedInUser);
    localStorage.setItem('ruraledu_user', JSON.stringify(loggedInUser));
    if (loggedInUser.preferred_language) {
      setLanguage(loggedInUser.preferred_language);
    }
    setPageHistory([]);
    if (loggedInUser.role === 'teacher') {
      setActivePage('teacher');
    } else {
      setActivePage('dashboard');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ruraledu_user');
    setPageHistory([]);
    setActivePage('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: string, params?: any) => {
    if (params) {
      setQuizParams(params);
    }
    if (page !== activePage) {
      setPageHistory((prev) => [...prev, activePage]);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavbarSetPage = (page: string) => {
    if (page !== activePage) {
      setPageHistory((prev) => [...prev, activePage]);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (pageHistory.length > 0) {
      const next = [...pageHistory];
      const prevPage = next.pop()!;
      setPageHistory(next);
      setActivePage(prevPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Fallback destination if direct landing or no history
      if (activePage !== 'landing') {
        setActivePage(user ? 'dashboard' : 'landing');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // Back button is visible whenever there is history, or when not on the home/root page
  const canGoBack = pageHistory.length > 0 || (activePage !== 'landing' && (user ? activePage !== 'dashboard' : true));

  return (
    <div className="min-h-screen bg-[#0d0f18] text-gray-100 flex flex-col font-sans selection:bg-purple-600 selection:text-white">
      <Navbar
        user={user}
        activePage={activePage}
        setActivePage={handleNavbarSetPage}
        language={language}
        setLanguage={setLanguage}
        onLogout={handleLogout}
        onBack={handleBack}
        canGoBack={canGoBack}
      />

      <main className="flex-1">
        {activePage === 'landing' && (
          <LandingPage
            onSelectUser={handleLoginSuccess}
            onNavigate={handleNavigate}
            language={language}
          />
        )}

        {activePage === 'register' && (
          <StudentRegistrationPage
            onRegisterSuccess={handleLoginSuccess}
            onNavigateToLogin={() => handleNavigate('login')}
            activeLanguage={language}
          />
        )}

        {activePage === 'login' && (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onNavigateToRegister={() => handleNavigate('register')}
          />
        )}

        {activePage === 'dashboard' && user && (
          <StudentDashboard
            user={user}
            onNavigate={handleNavigate}
            language={language}
          />
        )}

        {activePage === 'subjects' && user && (
          <SubjectSelectionPage
            user={user}
            onNavigate={handleNavigate}
            language={language}
          />
        )}

        {activePage === 'quiz' && user && (
          <InteractiveQuizPage
            user={user}
            quizParams={quizParams}
            language={language}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'tutor' && user && (
          <AITutorChatPage
            user={user}
            language={language}
          />
        )}

        {activePage === 'personalized' && user && (
          <PersonalizedLearningPage
            user={user}
            onNavigate={handleNavigate}
            language={language}
          />
        )}

        {activePage === 'gamification' && user && (
          <GamificationPage
            user={user}
            language={language}
          />
        )}

        {activePage === 'progress' && user && (
          <StudentProgressDashboard
            user={user}
            onNavigate={handleNavigate}
            language={language}
          />
        )}

        {activePage === 'teacher' && user && (
          <TeacherDashboard
            user={user}
            language={language}
          />
        )}

        {activePage === 'language' && user && (
          <LanguageSelectionPage
            user={user}
            currentLanguage={language}
            onLanguageChange={setLanguage}
          />
        )}

        {activePage === 'offline' && (
          <OfflineLearningPage
            user={user || {
              id: "guest-user",
              email: "guest@rural.edu",
              full_name: "Guest Student",
              role: "student",
              avatar_url: "avatar-1",
              preferred_language: language,
              profile: {
                grade_level: 6,
                current_xp: 50,
                current_level: 1,
                streak_days: 1,
                total_quizzes_completed: 0,
                school_name: "Rural Model School"
              }
            }}
            language={language}
          />
        )}
      </main>
    </div>
  );
}

export default App;
