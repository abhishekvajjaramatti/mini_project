import React from 'react';
import { 
  Flame, Trophy, Heart, Coins, ArrowRight, Sparkles, 
  BookOpen, Calculator, FlaskConical, HeartHandshake, 
  Brain, Bot, Compass, CheckCircle2, Star, ShieldAlert
} from 'lucide-react';
import { UserSession } from '../services/api';

interface StudentDashboardProps {
  user: UserSession;
  onNavigate: (page: string, params?: any) => void;
  language: string;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  user,
  onNavigate,
  language
}) => {
  const profile = user.profile || {
    grade_level: 6,
    current_xp: 320,
    current_level: 2,
    streak_days: 4,
    total_quizzes_completed: 3,
    school_name: "Samarth High School, Belhe"
  };

  const currentLevel = profile.current_level || 1;
  const currentXp = profile.current_xp || 0;
  // Level threshold calculation
  const nextLevelXp = Math.round(Math.pow(currentLevel, 1.5) * 120);
  const xpInCurrentLevel = currentXp % 150;
  const xpProgressPct = Math.min(100, Math.round((xpInCurrentLevel / 150) * 100));

  const worlds = [
    {
      id: 'sub-math',
      title: 'Treasure Island',
      subject: 'Mathematics',
      description: 'Fractions, Decimals, Ratios, and Village Land Geometry',
      icon: Calculator,
      color: 'from-amber-500 to-orange-600',
      borderColor: 'hover:border-amber-500/50',
      progress: 45,
      activeTopic: 'Fractions'
    },
    {
      id: 'sub-eng',
      title: 'Word Kingdom',
      subject: 'English & Communication',
      description: 'Grammar, Story Comprehension, and Daily Conversations',
      icon: BookOpen,
      color: 'from-purple-500 to-indigo-600',
      borderColor: 'hover:border-purple-500/50',
      progress: 68,
      activeTopic: 'Parts of Speech'
    },
    {
      id: 'sub-sci',
      title: 'Nature Lab',
      subject: 'General Science',
      description: 'Photosynthesis, Rain Cycle, and Farm Electrical Circuits',
      icon: FlaskConical,
      color: 'from-emerald-500 to-teal-600',
      borderColor: 'hover:border-emerald-500/50',
      progress: 52,
      activeTopic: 'Photosynthesis'
    },
    {
      id: 'sub-life',
      title: 'Life Skills Arena',
      subject: 'Life Skills & Values',
      description: 'Honesty, Time Management, Teamwork, and Community Trust',
      icon: HeartHandshake,
      color: 'from-pink-500 to-rose-600',
      borderColor: 'hover:border-pink-500/50',
      progress: 85,
      activeTopic: 'Honesty & Values'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0d0f18] text-gray-100 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Top Welcome & Game Status Bar */}
      <div className="bg-gradient-to-r from-[#171a30] via-[#151928] to-[#121626] border border-purple-900/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          {/* Welcome User info */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-purple-600/30 border-2 border-purple-400">
              {user.full_name ? user.full_name[0] : 'S'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                  Welcome back, {user.full_name.split(' ')[0]}!
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold border border-purple-500/30">
                  Grade {profile.grade_level || 6}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {profile.school_name || 'Samarth High School, Belhe'} • Ready to continue your learning quest?
              </p>
            </div>
          </div>

          {/* Gamification Counters Ribbon (Matches Play2Learn Reference Paper) */}
          <div className="grid grid-cols-4 gap-3 bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
            {/* Level */}
            <div className="text-center px-2">
              <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Level</div>
              <div className="text-lg font-bold text-purple-400 flex items-center justify-center gap-1 mt-0.5">
                <Star className="w-4 h-4 fill-purple-400 text-purple-400" />
                <span>{currentLevel}</span>
              </div>
            </div>

            {/* XP */}
            <div className="text-center px-2 border-l border-slate-800">
              <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">XP</div>
              <div className="text-lg font-bold text-amber-400 flex items-center justify-center gap-1 mt-0.5">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>{currentXp}</span>
              </div>
            </div>

            {/* Hearts / Energy */}
            <div className="text-center px-2 border-l border-slate-800">
              <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Energy</div>
              <div className="text-lg font-bold text-rose-400 flex items-center justify-center gap-1 mt-0.5">
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                <span>5/5</span>
              </div>
            </div>

            {/* Streak */}
            <div className="text-center px-2 border-l border-slate-800">
              <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Streak</div>
              <div className="text-lg font-bold text-orange-400 flex items-center justify-center gap-1 mt-0.5">
                <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
                <span>{profile.streak_days || 1}d</span>
              </div>
            </div>
          </div>
        </div>

        {/* Level Progression Progress Bar */}
        <div className="mt-6 pt-5 border-t border-purple-900/30">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-purple-300 font-semibold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-pink-400" /> Level {currentLevel} Adventurer
            </span>
            <span className="text-gray-400">
              {xpInCurrentLevel} / 150 XP to Level {currentLevel + 1}
            </span>
          </div>
          <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-purple-900/40">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 rounded-full transition-all duration-700 shadow-md shadow-purple-500/50"
              style={{ width: `${xpProgressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Adaptive DKT AI Recommendation Banner */}
      <div className="bg-gradient-to-r from-pink-950/40 via-purple-950/40 to-indigo-950/40 border border-pink-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0 border border-pink-500/30">
            <Brain className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold text-pink-400 tracking-wider">
                DKT Adaptive Recommendation
              </span>
              <span className="text-[10px] px-2 py-0.2 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 font-medium">
                Weak Concept Detected
              </span>
            </div>
            <h3 className="text-sm font-bold text-white mt-0.5">
              Foundational Focus: Fractions (Parts of a Whole)
            </h3>
            <p className="text-xs text-gray-300">
              Your latent knowledge tracing estimate is 45%. Reviewing basic numerator and denominator exercises will boost your mastery.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('quiz', { subject_id: 'sub-math', topic: 'Fractions', difficulty_level: 'beginner' })}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-semibold text-xs shadow-md shadow-pink-600/30 transition-all shrink-0"
        >
          <span>Practice Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Daily Goals Section */}
      <div className="bg-[#121626] border border-slate-800 rounded-2xl p-5">
        <h2 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Daily Goals</span>
          <span className="text-xs text-gray-400 font-normal">• Resets in 6 hours</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-300">Complete 2 Quizzes</span>
              <span className="text-purple-400 font-semibold">1 / 2</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500 rounded-full" style={{ width: '50%' }} />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-300">Earn 50 XP</span>
              <span className="text-amber-400 font-semibold">35 / 50</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: '70%' }} />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-300">Ask AI Tutor 1 Question</span>
              <span className="text-cyan-400 font-semibold">0 / 1</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-500 rounded-full" style={{ width: '0%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Choose Your World (Grid of 4 Core Curriculum Worlds) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-purple-400" />
              <span>Choose Your Learning World</span>
            </h2>
            <p className="text-xs text-gray-400">Explore subjects adapted to rural school curriculum</p>
          </div>
          <button
            onClick={() => onNavigate('subjects')}
            className="text-xs text-purple-400 hover:text-purple-300 font-semibold"
          >
            View All Subjects →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {worlds.map((w) => {
            const Icon = w.icon;
            return (
              <div
                key={w.id}
                onClick={() => onNavigate('quiz', { subject_id: w.id, topic: w.activeTopic, difficulty_level: 'beginner' })}
                className={`bg-[#141829] rounded-2xl p-5 border border-slate-800 ${w.borderColor} transition-all cursor-pointer group hover:-translate-y-1 shadow-lg shadow-purple-950/20 flex flex-col justify-between`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${w.color} flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                    {w.subject}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1 group-hover:text-purple-300 transition-colors">
                    {w.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-2 line-clamp-2">
                    {w.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800">
                  <div className="flex justify-between text-[11px] mb-1.5">
                    <span className="text-gray-400">Topic: {w.activeTopic}</span>
                    <span className="text-purple-400 font-semibold">{w.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${w.color} rounded-full`} 
                      style={{ width: `${w.progress}%` }} 
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
