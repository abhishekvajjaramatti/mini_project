import React from 'react';
import { 
  Sparkles, Brain, Bot, WifiOff, Globe, 
  ArrowRight, CheckCircle2, UserCheck
} from 'lucide-react';
import { UserSession } from '../services/api';
import { landingTranslations } from '../utils/translations';

interface LandingPageProps {
  onSelectUser: (user: UserSession) => void;
  onNavigate: (page: string) => void;
  language: string;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onSelectUser,
  onNavigate,
  language
}) => {
  const t = landingTranslations[language] || landingTranslations['en'];

  // Pre-configured demo personas for instant one-click testing
  const demoUsers: UserSession[] = [
    {
      id: "usr-student-001",
      email: "shreya@rural.edu",
      full_name: "Shreya Tambade (Student)",
      role: "student",
      avatar_url: "avatar-1",
      preferred_language: "kn",
      profile: {
        grade_level: 6,
        current_xp: 320,
        current_level: 2,
        streak_days: 4,
        total_quizzes_completed: 3,
        school_name: "Samarth High School, Belhe"
      }
    },
    {
      id: "usr-student-002",
      email: "omkar@rural.edu",
      full_name: "Omkar Tambade (Student)",
      role: "student",
      avatar_url: "avatar-2",
      preferred_language: "en",
      profile: {
        grade_level: 7,
        current_xp: 580,
        current_level: 3,
        streak_days: 5,
        total_quizzes_completed: 5,
        school_name: "Samarth High School, Belhe"
      }
    },
    {
      id: "usr-teacher-001",
      email: "poonam@rural.edu",
      full_name: "Poonam Khandekar (Teacher)",
      role: "teacher",
      avatar_url: "avatar-teacher",
      preferred_language: "en",
      profile: {
        school_name: "Samarth High School & Polytechnic",
        district: "Pune District",
        assigned_grades: "5,6,7,8"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-[#0d0f18] text-gray-100 flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 px-4 sm:px-6 lg:px-8 border-b border-purple-900/20">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/15 via-transparent to-transparent pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Play2Learn AI • Rural 2.0</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            {t.heroTitlePrefix}{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-300 bg-clip-text text-transparent">
              {t.heroTitleHighlight}
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-gray-300 mb-8 leading-relaxed">
            {t.heroDescription}
          </p>

          {/* Quick Demo Launch Persona Buttons */}
          <div className="bg-[#151928] border border-purple-900/30 rounded-2xl p-6 max-w-3xl mx-auto mb-10 shadow-xl shadow-purple-950/30">
            <p className="text-xs font-semibold text-purple-300 uppercase tracking-wider mb-4 flex items-center justify-center gap-2">
              <span>{t.quickDemoTitle}</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {demoUsers.map((u) => (
                <button
                  key={u.id}
                  onClick={() => onSelectUser(u)}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 hover:bg-purple-900/30 border border-slate-800 hover:border-purple-600/50 transition-all text-left group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center font-bold text-white text-sm shadow-md group-hover:scale-105 transition-transform">
                    {u.full_name[0]}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-gray-200 group-hover:text-purple-300 truncate">
                      {u.full_name}
                    </div>
                    <div className="text-[11px] text-gray-400">
                      {u.role === 'teacher' 
                        ? t.teacherRoleLabel 
                        : `${t.gradeLabel} ${u.profile.grade_level} • ${u.profile.current_xp} ${t.xpLabel}`}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('register')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold text-sm shadow-lg shadow-purple-600/30 transition-all hover:scale-105 cursor-pointer"
            >
              <span>{t.createProfileBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('offline')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-gray-200 font-semibold text-sm transition-all cursor-pointer"
            >
              <WifiOff className="w-4 h-4 text-amber-400" />
              <span>{t.offlineHubBtn}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Comparison: Existing Play2Learn vs Proposed Technical System */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            {t.advancementsTitle}
          </h2>
          <p className="text-sm text-gray-400">
            {t.advancementsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Baseline Card */}
          <div className="bg-[#121626]/80 rounded-2xl p-6 border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase font-bold px-3 py-1 rounded-full bg-slate-800 text-gray-400 border border-slate-700">
                {t.baselineBadge}
              </span>
              <span className="text-xs text-gray-500">Baseline</span>
            </div>
            <ul className="space-y-3 text-xs text-gray-300">
              {t.baselinePoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-red-400 font-bold shrink-0">✕</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Improved Proposed System Card */}
          <div className="bg-gradient-to-b from-[#171a30] to-[#131628] rounded-2xl p-6 border border-purple-500/40 shadow-xl shadow-purple-950/20">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase font-bold px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
                {t.proposedBadge}
              </span>
              <span className="text-xs text-emerald-400 font-semibold">{t.proposedStatus}</span>
            </div>
            <ul className="space-y-3 text-xs text-gray-200">
              {t.proposedPoints.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>{item.bold}</strong> {item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-purple-600/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-3">
              <Brain className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white mb-1">{t.pillars.dktTitle}</h3>
            <p className="text-xs text-gray-400">
              {t.pillars.dktDesc}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-pink-600/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center mb-3">
              <Bot className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white mb-1">{t.pillars.tutorTitle}</h3>
            <p className="text-xs text-gray-400">
              {t.pillars.tutorDesc}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-indigo-600/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-3">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white mb-1">{t.pillars.langTitle}</h3>
            <p className="text-xs text-gray-400">
              {t.pillars.langDesc}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-amber-600/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3">
              <WifiOff className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white mb-1">{t.pillars.offlineTitle}</h3>
            <p className="text-xs text-gray-400">
              {t.pillars.offlineDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-purple-900/20 py-6 px-4 text-center text-xs text-gray-400">
        <p>{t.footer}</p>
      </footer>
    </div>
  );
};
