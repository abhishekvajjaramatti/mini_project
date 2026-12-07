import React, { useState } from 'react';
import { Sparkles, Lock, Mail, ArrowRight, UserCheck, Shield } from 'lucide-react';
import { api, UserSession } from '../services/api';

interface LoginPageProps {
  onLoginSuccess: (user: UserSession) => void;
  onNavigateToRegister: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onNavigateToRegister
}) => {
  const [activeTab, setActiveTab] = useState<'student' | 'teacher'>('student');
  const [email, setEmail] = useState(() => {
    return sessionStorage.getItem('ruraledu_prefill_email') || 'shreya@rural.edu';
  });
  const [password, setPassword] = useState('RuralLearn2026!');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleQuickFill = (role: 'student' | 'teacher') => {
    setActiveTab(role);
    if (role === 'student') {
      setEmail('shreya@rural.edu');
      setPassword('RuralLearn2026!');
    } else {
      setEmail('poonam@rural.edu');
      setPassword('RuralLearn2026!');
    }
    setErrorMsg('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      const res = await api.login(email, password);
      onLoginSuccess(res.user);
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid credentials. Try quick-fill demo buttons below.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0f18] py-12 px-4 flex items-center justify-center">
      <div className="max-w-md w-full bg-[#131728] border border-purple-900/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-950/40">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 mx-auto flex items-center justify-center text-white mb-3 shadow-lg shadow-purple-600/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
          <p className="text-xs text-gray-400 mt-1">Sign in to resume your learning quest</p>
        </div>

        {/* Role Toggle Tabs */}
        <div className="flex bg-slate-900 p-1 rounded-xl mb-6 border border-slate-800">
          <button
            type="button"
            onClick={() => handleQuickFill('student')}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${activeTab === 'student'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-gray-400 hover:text-white'
              }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Student Portal</span>
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('teacher')}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${activeTab === 'teacher'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-gray-400 hover:text-white'
              }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Teacher Portal</span>
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-950/40 border border-red-800/60 text-red-300 text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2 mt-2"
          >
            <span>{isLoading ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Demo Fill Helpers */}
        <div className="mt-6 pt-5 border-t border-slate-800">
          <p className="text-[11px] text-gray-400 text-center mb-3">Or click for 1-second demo login:</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickFill('student')}
              className="py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/60 text-[11px] text-purple-300 font-medium text-center"
            >
              👩‍🎓 Student: Shreya
            </button>
            <button
              onClick={() => handleQuickFill('teacher')}
              className="py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/60 text-[11px] text-indigo-300 font-medium text-center"
            >
              👩‍🏫 Teacher: Poonam
            </button>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-400">
          New student in rural school?{' '}
          <button
            onClick={onNavigateToRegister}
            className="text-purple-400 hover:text-purple-300 font-semibold underline ml-1"
          >
            Register free profile
          </button>
        </div>
      </div>
    </div>
  );
};
