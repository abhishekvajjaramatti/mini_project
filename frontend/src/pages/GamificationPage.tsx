import React, { useState, useEffect } from 'react';
import { 
  Trophy, Award, Flame, Zap, WifiOff, Sparkles, 
  Star, ShieldCheck, CheckCircle2, Lock, Users
} from 'lucide-react';
import { api, UserSession } from '../services/api';

interface GamificationPageProps {
  user: UserSession;
  language: string;
}

export const GamificationPage: React.FC<GamificationPageProps> = ({
  user,
  language
}) => {
  const [badges, setBadges] = useState<any[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [badgeList, board] = await Promise.all([
          api.getBadges(user.id),
          api.getLeaderboard()
        ]);
        setBadges(badgeList);
        setLeaderboard(board);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [user.id]);

  const badgeIcons: Record<string, any> = {
    'Award': Award,
    'Flame': Flame,
    'Zap': Zap,
    'Trophy': Trophy,
    'WifiOff': WifiOff,
    'Sparkles': Sparkles
  };

  const currentLevel = user.profile?.current_level || 1;
  const currentXp = user.profile?.current_xp || 0;

  return (
    <div className="min-h-screen bg-[#0d0f18] text-gray-100 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-950/30 via-purple-950/30 to-[#121626] border border-amber-500/30 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold mb-2 border border-amber-500/30">
            <Trophy className="w-4 h-4" />
            <span>Gamification & Rewards Engine</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">Achievements & Honor Board</h1>
          <p className="text-xs text-gray-400 mt-1 max-w-xl">
            Earn XP points, unlock rare badges, maintain daily study streaks, and celebrate educational milestones with peers across rural schools.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-900/80 p-4 rounded-2xl border border-slate-800 shrink-0">
          <div className="text-center px-3">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Total XP</div>
            <div className="text-2xl font-black text-amber-400 mt-0.5">{currentXp}</div>
          </div>
          <div className="text-center px-3 border-l border-slate-800">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Rank Tier</div>
            <div className="text-lg font-bold text-purple-300 mt-0.5">Tier {currentLevel}</div>
          </div>
          <div className="text-center px-3 border-l border-slate-800">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Streak</div>
            <div className="text-lg font-bold text-orange-400 flex items-center justify-center gap-1 mt-0.5">
              <Flame className="w-4 h-4 fill-orange-500" />
              <span>{user.profile?.streak_days || 1}d</span>
            </div>
          </div>
        </div>
      </div>

      {/* Badges Shelf */}
      <div className="bg-[#121626] border border-slate-800 rounded-3xl p-6">
        <h2 className="text-base font-bold text-white flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-purple-400" />
          <span>Achievement Badges Shelf</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map((b) => {
            const Icon = badgeIcons[b.badge_icon] || Award;
            const isUnlocked = b.is_unlocked;

            return (
              <div
                key={b.id}
                className={`p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                  isUnlocked
                    ? 'bg-gradient-to-tr from-purple-950/40 to-slate-900 border-purple-500/50 shadow-md shadow-purple-950/30'
                    : 'bg-slate-900/40 border-slate-800/80 opacity-60'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  isUnlocked 
                    ? 'bg-gradient-to-tr from-purple-600 to-pink-500 text-white shadow-md shadow-purple-600/30' 
                    : 'bg-slate-800 text-gray-500'
                }`}>
                  {isUnlocked ? <Icon className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <h3 className={`text-xs font-bold truncate ${isUnlocked ? 'text-white' : 'text-gray-400'}`}>
                      {b.title}
                    </h3>
                    <span className="text-[10px] font-semibold text-amber-400 whitespace-nowrap">
                      +{b.xp_bonus} XP
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1 leading-snug">
                    {b.description}
                  </p>
                  <div className="mt-2 text-[10px] font-medium flex items-center gap-1">
                    {isUnlocked ? (
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Unlocked
                      </span>
                    ) : (
                      <span className="text-gray-500">Locked • Complete Requirement</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rural Peer Leaderboard */}
      <div className="bg-[#121626] border border-slate-800 rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-400" />
              <span>Rural Peer Leaderboard</span>
            </h2>
            <p className="text-xs text-gray-400">Top learners across Samarth High School and Belhe village schools</p>
          </div>
          <span className="text-xs text-purple-400 font-semibold">Weekly Ranking</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-gray-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 px-3">Rank</th>
                <th className="py-3 px-3">Student</th>
                <th className="py-3 px-3">School / Village</th>
                <th className="py-3 px-3 text-center">Level</th>
                <th className="py-3 px-3 text-center">Streak</th>
                <th className="py-3 px-3 text-right">XP Earned</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {leaderboard.map((item, idx) => {
                const isCurrentUser = item.id === user.id;
                return (
                  <tr 
                    key={item.id}
                    className={`transition-colors ${
                      isCurrentUser ? 'bg-purple-950/40 text-purple-200 font-semibold' : 'hover:bg-slate-900/40'
                    }`}
                  >
                    <td className="py-3 px-3 font-bold">
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                    </td>
                    <td className="py-3 px-3 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center font-bold text-white text-[11px]">
                        {item.full_name[0]}
                      </div>
                      <span className="font-semibold text-gray-200 truncate max-w-[150px]">
                        {item.full_name} {isCurrentUser && '(You)'}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-gray-400 truncate max-w-[180px]">
                      {item.school_name || 'Rural High School'}
                    </td>
                    <td className="py-3 px-3 text-center font-semibold text-purple-300">
                      Lvl {item.current_level}
                    </td>
                    <td className="py-3 px-3 text-center text-orange-400 font-semibold">
                      {item.streak_days}d 🔥
                    </td>
                    <td className="py-3 px-3 text-right font-black text-amber-400">
                      {item.current_xp} XP
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
