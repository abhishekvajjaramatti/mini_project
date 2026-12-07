import React, { useState, useEffect } from 'react';
import { 
  Users, Download, AlertTriangle, TrendingUp, CheckCircle, 
  Search, Shield, Star, Award, BookOpen, Flame
} from 'lucide-react';
import { api, UserSession } from '../services/api';

interface TeacherDashboardProps {
  user: UserSession;
  language: string;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  user,
  language
}) => {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        const data = await api.getTeacherDashboard();
        setDashboardData(data);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTeacherData();
  }, []);

  const handleDownloadCsv = () => {
    window.open('/api/teacher/export-report', '_blank');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0d0f18] flex items-center justify-center text-gray-400 text-xs">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p>Compiling class performance metrics & knowledge tracing heatmaps...</p>
        </div>
      </div>
    );
  }

  const overview = dashboardData?.cohort_overview || {
    total_students: 4,
    average_xp: 380,
    average_streak: 3.5,
    total_quizzes_completed: 12,
    class_average_score: 74.5
  };

  const weakTopics = dashboardData?.weak_topic_alerts || [];
  const topicHeatmap = dashboardData?.topic_mastery_heatmap || [];
  const roster = dashboardData?.students_roster || [];

  const filteredRoster = roster.filter((s: any) =>
    s.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.preferred_language?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0d0f18] text-gray-100 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Top Header */}
      <div className="bg-[#121626] border border-indigo-900/40 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2 border border-indigo-500/30">
            <Shield className="w-4 h-4" />
            <span>Teacher Classroom Command Center</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">Cohort Performance & Mastery Monitor</h1>
          <p className="text-xs text-gray-400 mt-1 max-w-xl">
            Monitor real-time cognitive mastery, weak topics, and quiz trajectories across rural student cohorts.
          </p>
        </div>

        <button
          onClick={handleDownloadCsv}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs shadow-md shadow-indigo-600/30 transition-all shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Download Class Report (CSV)</span>
        </button>
      </div>

      {/* Cohort Overview Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-[#131728] border border-slate-800 p-5 rounded-2xl">
          <div className="text-[11px] text-gray-400 uppercase font-semibold">Total Students</div>
          <div className="text-2xl font-black text-white mt-1">{overview.total_students}</div>
          <div className="text-[11px] text-indigo-400 mt-0.5">Enrolled in Cohort</div>
        </div>

        <div className="bg-[#131728] border border-slate-800 p-5 rounded-2xl">
          <div className="text-[11px] text-gray-400 uppercase font-semibold">Class Avg Score</div>
          <div className="text-2xl font-black text-emerald-400 mt-1">{overview.class_average_score}%</div>
          <div className="text-[11px] text-gray-400 mt-0.5">{overview.total_quizzes_completed} Quizzes Attempted</div>
        </div>

        <div className="bg-[#131728] border border-slate-800 p-5 rounded-2xl">
          <div className="text-[11px] text-gray-400 uppercase font-semibold">Average XP</div>
          <div className="text-2xl font-black text-amber-400 mt-1">{overview.average_xp}</div>
          <div className="text-[11px] text-gray-400 mt-0.5">Points Per Student</div>
        </div>

        <div className="bg-[#131728] border border-slate-800 p-5 rounded-2xl">
          <div className="text-[11px] text-gray-400 uppercase font-semibold">Avg Study Streak</div>
          <div className="text-2xl font-black text-orange-400 mt-1 flex items-center gap-1">
            <Flame className="w-5 h-5 fill-orange-500" />
            <span>{overview.average_streak}d</span>
          </div>
          <div className="text-[11px] text-gray-400 mt-0.5">Continuous Engagement</div>
        </div>
      </div>

      {/* Weak Topics Alert Box */}
      {weakTopics.length > 0 && (
        <div className="p-5 rounded-2xl bg-rose-950/30 border border-rose-800/50 space-y-3">
          <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Classroom Early Warning: High Priority Weak Topics (Avg Mastery &lt; 55%)</span>
          </div>
          <p className="text-xs text-gray-300">
            The following concepts require teacher intervention or group remedial instruction:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {weakTopics.map((w: any) => (
              <div key={w.topic} className="p-3 rounded-xl bg-slate-900/80 border border-rose-900/40">
                <div className="text-xs font-bold text-white">{w.topic}</div>
                <div className="text-[11px] text-rose-400 mt-0.5">
                  Class Avg: {Math.round((w.avg_mastery || 0) * 100)}% • {w.weak_students_count || 1} Student(s) Struggling
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Topic Mastery Heatmap */}
      <div className="bg-[#121626] border border-slate-800 rounded-3xl p-6">
        <h2 className="text-base font-bold text-white mb-4">Class Topic Mastery Heatmap</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {topicHeatmap.map((t: any) => {
            const scorePct = Math.round((t.avg_mastery || 0.5) * 100);
            const isWeak = scorePct < 55;
            const isMastered = scorePct >= 80;

            return (
              <div
                key={t.topic}
                className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2"
              >
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-white truncate max-w-[120px]">{t.topic}</span>
                  <span className={`font-bold ${isWeak ? 'text-rose-400' : isMastered ? 'text-emerald-400' : 'text-purple-400'}`}>
                    {scorePct}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${isWeak ? 'bg-rose-500' : isMastered ? 'bg-emerald-500' : 'bg-purple-500'}`}
                    style={{ width: `${scorePct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Student Roster Table */}
      <div className="bg-[#121626] border border-slate-800 rounded-3xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-white">Student Roster & Performance</h2>
            <p className="text-xs text-gray-400">Individual knowledge states and activity logs</p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by student name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-gray-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 px-3">Student Name</th>
                <th className="py-3 px-3">Grade</th>
                <th className="py-3 px-3">Lang</th>
                <th className="py-3 px-3 text-center">XP</th>
                <th className="py-3 px-3 text-center">Level</th>
                <th className="py-3 px-3 text-center">Streak</th>
                <th className="py-3 px-3 text-right">DKT Mastery</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredRoster.map((s: any) => {
                const masteryPct = Math.round((s.overall_mastery || 0.6) * 100);
                return (
                  <tr key={s.id} className="hover:bg-slate-900/40">
                    <td className="py-3 px-3 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center font-bold text-white text-[11px]">
                        {s.full_name[0]}
                      </div>
                      <span className="font-semibold text-gray-200">{s.full_name}</span>
                    </td>
                    <td className="py-3 px-3 text-gray-300">Grade {s.grade_level}</td>
                    <td className="py-3 px-3 uppercase text-[11px] text-purple-300 font-mono">
                      {s.preferred_language}
                    </td>
                    <td className="py-3 px-3 text-center font-bold text-amber-400">{s.current_xp} XP</td>
                    <td className="py-3 px-3 text-center text-purple-300 font-semibold">Lvl {s.current_level}</td>
                    <td className="py-3 px-3 text-center text-orange-400 font-semibold">{s.streak_days}d</td>
                    <td className="py-3 px-3 text-right font-bold text-emerald-400">
                      {masteryPct}%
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
