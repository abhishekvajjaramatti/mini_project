import React, { useState } from 'react';
import { Sparkles, User, Globe, School, MapPin, Lock, ArrowRight } from 'lucide-react';
import { api, UserSession } from '../services/api';

interface StudentRegistrationPageProps {
  onRegisterSuccess: (user: UserSession) => void;
  onNavigateToLogin: () => void;
  activeLanguage: string;
}

export const StudentRegistrationPage: React.FC<StudentRegistrationPageProps> = ({
  onRegisterSuccess,
  onNavigateToLogin,
  activeLanguage
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gradeLevel, setGradeLevel] = useState(6);
  const [preferredLanguage, setPreferredLanguage] = useState(activeLanguage || 'kn');
  const [schoolName, setSchoolName] = useState('Govt Model High School');
  const [villageDistrict, setVillageDistrict] = useState('Belhe, Pune');
  const [selectedAvatar, setSelectedAvatar] = useState('avatar-1');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const avatars = [
    { id: 'avatar-1', label: 'Scholar Shreya', bg: 'from-purple-500 to-indigo-500' },
    { id: 'avatar-2', label: 'Explorer Omkar', bg: 'from-blue-500 to-cyan-500' },
    { id: 'avatar-3', label: 'Scientist Sakshi', bg: 'from-pink-500 to-rose-500' },
    { id: 'avatar-4', label: 'Champion Rahul', bg: 'from-emerald-500 to-teal-500' },
    { id: 'avatar-5', label: 'Artist Ananya', bg: 'from-amber-500 to-orange-500' },
    { id: 'avatar-6', label: 'Mentor Kiran', bg: 'from-violet-500 to-fuchsia-500' },
  ];

  const handleGoToLogin = () => {
    if (email) {
      sessionStorage.setItem('ruraledu_prefill_email', email.trim());
    }
    onNavigateToLogin();
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      const res = await api.register({
        email,
        password,
        full_name: fullName,
        role: 'student',
        preferred_language: preferredLanguage,
        grade_level: gradeLevel,
        school_name: schoolName,
        village_district: villageDistrict,
        avatar_url: selectedAvatar
      });

      onRegisterSuccess(res.user);
    } catch (err: any) {
      setErrorMsg(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0f18] py-10 px-4 flex items-center justify-center">
      <div className="max-w-xl w-full bg-[#131728] border border-purple-900/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-950/40">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 mx-auto flex items-center justify-center text-white mb-3 shadow-lg shadow-purple-600/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Join Play2Learn Rural</h2>
          <p className="text-xs text-gray-400 mt-1">Start your gamified adaptive learning adventure today</p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-950/50 border border-red-700/60 text-red-200 text-xs flex items-start justify-between gap-2">
            <div>
              <span>{errorMsg}</span>
              {errorMsg.toLowerCase().includes('already exists') && (
                <div className="mt-1.5">
                  <button
                    type="button"
                    onClick={handleGoToLogin}
                    className="text-purple-300 hover:text-white font-bold underline cursor-pointer"
                  >
                    Click here to Log In with this email →
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          {/* Avatar Selector */}
          <div>
            <label className="block text-xs font-semibold text-purple-300 uppercase tracking-wider mb-2">
              Choose Your Learning Avatar
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {avatars.map((av) => (
                <button
                  type="button"
                  key={av.id}
                  onClick={() => setSelectedAvatar(av.id)}
                  className={`flex flex-col items-center p-2 rounded-xl border transition-all ${selectedAvatar === av.id
                      ? 'border-purple-500 bg-purple-950/60 shadow-md shadow-purple-600/30 scale-105'
                      : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                    }`}
                >
                  <div className={`w-9 h-9 rounded-full bg-gradient-to-tr ${av.bg} flex items-center justify-center text-white font-bold text-xs`}>
                    {av.label[0]}
                  </div>
                  <span className="text-[10px] text-gray-300 mt-1 truncate max-w-[50px]">{av.label.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Full Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Student Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Shreya Tambade"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Email / Student ID</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="shreya@rural.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
          </div>

          {/* Grade Level & Language */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Grade Level</label>
              <select
                value={gradeLevel}
                onChange={(e) => setGradeLevel(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
              >
                {[4, 5, 6, 7, 8, 9, 10].map((g) => (
                  <option key={g} value={g} className="bg-slate-900">Grade {g}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Preferred Language</label>
              <div className="relative">
                <Globe className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="kn">ಕನ್ನಡ (Kannada)</option>
                  <option value="en">English</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                  <option value="ta">தமிழ் (Tamil)</option>
                  <option value="te">తెలుగు (Telugu)</option>
                </select>
              </div>
            </div>
          </div>

          {/* School & Village */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">School Name</label>
              <div className="relative">
                <School className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Village / District</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={villageDistrict}
                  onChange={(e) => setVillageDistrict(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2 mt-2"
          >
            <span>{isLoading ? 'Creating Profile...' : 'Complete Registration & Start Learning'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-gray-400">
          Already registered?{' '}
          <button
            onClick={handleGoToLogin}
            className="text-purple-400 hover:text-purple-300 font-semibold underline ml-1 cursor-pointer"
          >
            Login here
          </button>
        </div>
      </div>
    </div>
  );
};
