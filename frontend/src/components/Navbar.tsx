import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Sparkles, Trophy, Bot, Flame, Wifi, WifiOff, 
  RefreshCw, Globe, User, LogOut, LayoutDashboard, Brain, 
  Award, LineChart, Users, ArrowLeft
} from 'lucide-react';
import { UserSession } from '../services/api';
import { getPendingOfflineAttempts, syncPendingAttempts } from '../services/offlineStorage';
import { landingTranslations } from '../utils/translations';

interface NavbarProps {
  user: UserSession | null;
  activePage: string;
  setActivePage: (page: string) => void;
  language: string;
  setLanguage: (lang: string) => void;
  onLogout: () => void;
  onBack?: () => void;
  canGoBack?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  activePage,
  setActivePage,
  language,
  setLanguage,
  onLogout,
  onBack,
  canGoBack = false
}) => {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [pendingCount, setPendingCount] = useState<number>(0);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  const t = landingTranslations[language] || landingTranslations['en'];

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const checkPending = async () => {
      try {
        const pending = await getPendingOfflineAttempts();
        setPendingCount(pending.length);
      } catch (e) {
        // ignore
      }
    };

    checkPending();
    const interval = setInterval(checkPending, 5000);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(interval);
    };
  }, []);

  const handleSyncNow = async () => {
    if (!user || pendingCount === 0 || isSyncing) return;
    setIsSyncing(true);
    try {
      const res = await syncPendingAttempts(user.id);
      alert(`🎉 Successfully synced ${res.synced} offline attempt(s)! Awarded ${res.xp} XP.`);
      setPendingCount(0);
    } catch (e) {
      alert('Could not sync at this time. Check your network connection.');
    } finally {
      setIsSyncing(false);
    }
  };

  const languages = [
    { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी (Hindi)' },
    { code: 'ta', label: 'தமிழ் (Tamil)' },
    { code: 'te', label: 'తెలుగు (Telugu)' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#121626]/95 backdrop-blur-md border-b border-purple-900/30 px-3 sm:px-4 lg:px-6 py-3">
      <div className="w-full flex items-center justify-between gap-2 lg:gap-4">
        {/* Left Section: Back Button + Brand */}
        <div className="flex items-center gap-3 shrink-0">
          {canGoBack && onBack && (
            <button
              onClick={onBack}
              title={t.backButton || 'Go back to previous page'}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-950/70 hover:bg-purple-900/90 border border-purple-500/50 text-purple-200 hover:text-white text-xs font-semibold shadow-md shadow-purple-950/50 transition-all cursor-pointer group active:scale-95 shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-purple-300 group-hover:-translate-x-1 transition-transform" />
              <span>{t.backButton || 'Back'}</span>
            </button>
          )}

          {/* Brand */}
          <div 
            onClick={() => setActivePage(user ? 'dashboard' : 'landing')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-purple-600/30 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-300 bg-clip-text text-transparent">
                  Play2Learn AI
                </span>
                <span className="text-[10px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Rural 2.0
                </span>
              </div>
              <p className="text-[11px] text-gray-400 hidden sm:block">{t.tagline}</p>
            </div>
          </div>
        </div>

        {/* Center Navigation Links (if logged in) */}
        {user && (
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1 rounded-2xl border border-slate-800 overflow-x-auto min-w-0">
            <button
              onClick={() => setActivePage('dashboard')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                activePage === 'dashboard' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-gray-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </button>
            <button
              onClick={() => setActivePage('subjects')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                activePage === 'subjects' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-gray-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Subjects
            </button>
            <button
              onClick={() => setActivePage('personalized')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                activePage === 'personalized' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-gray-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Brain className="w-4 h-4 text-pink-400" />
              Adaptive
            </button>
            <button
              onClick={() => setActivePage('tutor')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                activePage === 'tutor' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-gray-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Bot className="w-4 h-4 text-cyan-400" />
              AI Tutor
            </button>
            <button
              onClick={() => setActivePage('gamification')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                activePage === 'gamification' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-gray-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Trophy className="w-4 h-4 text-amber-400" />
              Rewards
            </button>
            <button
              onClick={() => setActivePage('progress')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                activePage === 'progress' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-gray-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <LineChart className="w-4 h-4 text-emerald-400" />
              Mastery
            </button>
            <button
              onClick={() => setActivePage('teacher')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                activePage === 'teacher' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-gray-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Users className="w-4 h-4 text-indigo-400" />
              Teacher
            </button>
          </nav>
        )}

        {/* Right Status Controls */}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          {/* Language Selector */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700/60 rounded-xl px-2.5 py-1.5 text-xs text-gray-300">
            <Globe className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent text-xs font-medium text-purple-200 outline-none cursor-pointer"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code} className="bg-slate-900 text-gray-200">
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          {/* Online/Offline Status Pill */}
          <div 
            onClick={() => setActivePage('offline')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium cursor-pointer border transition-colors ${
              isOnline 
                ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/50 hover:bg-emerald-900/40' 
                : 'bg-amber-950/40 text-amber-400 border-amber-800/50 hover:bg-amber-900/40'
            }`}
          >
            {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isOnline ? 'Online' : 'Offline'}</span>
            {pendingCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full bg-amber-500 text-black text-[10px] font-bold animate-pulse">
                {pendingCount}
              </span>
            )}
          </div>

          {/* Quick Sync Button if pending items */}
          {pendingCount > 0 && isOnline && (
            <button
              onClick={handleSyncNow}
              disabled={isSyncing}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium transition-all shadow-md shadow-purple-600/30"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span className="hidden md:inline">Sync ({pendingCount})</span>
            </button>
          )}

          {/* User Profile / Logout or Login buttons */}
          {user ? (
            <div className="flex items-center gap-2 pl-1 border-l border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white border border-purple-400">
                  {user.full_name ? user.full_name[0] : 'S'}
                </div>
                <div className="hidden xl:block text-left">
                  <div className="text-xs font-semibold text-gray-200">{user.full_name}</div>
                  <div className="text-[10px] text-purple-400 flex items-center gap-1">
                    <Flame className="w-3 h-3 text-amber-500" />
                    <span>Level {user.profile?.current_level || 1} • {user.profile?.current_xp || 0} XP</span>
                  </div>
                </div>
              </div>
              <button
                onClick={onLogout}
                title={t.logout || "Logout"}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-950/60 hover:bg-red-900/80 border border-red-500/40 text-red-200 hover:text-white text-xs font-semibold shadow-md shadow-red-950/40 transition-all cursor-pointer shrink-0 active:scale-95"
              >
                <LogOut className="w-4 h-4 text-red-300" />
                <span>{t.logout || "Logout"}</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActivePage('login')}
                className="px-3 py-1.5 rounded-xl text-xs font-medium text-gray-200 hover:bg-slate-800/80 transition-colors cursor-pointer"
              >
                {t.login || "Login"}
              </button>
              <button
                onClick={() => setActivePage('register')}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-md shadow-purple-600/30 transition-all cursor-pointer"
              >
                Join Free
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
