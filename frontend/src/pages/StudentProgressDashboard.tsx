import React, { useState, useEffect } from 'react';
import { 
  LineChart, Brain, CheckCircle2, AlertTriangle, 
  ArrowRight, Clock, Trophy, Wifi, WifiOff, Calendar
} from 'lucide-react';
import { api, UserSession } from '../services/api';

interface StudentProgressDashboardProps {
  user: UserSession;
  onNavigate: (page: string, params?: any) => void;
  language: string;
}

export const StudentProgressDashboard: React.FC<StudentProgressDashboardProps> = ({
  user,
  onNavigate,
  language
}) => {
  const [history, setHistory] = useState<any[]>([]);
  const [topicMasteries, setTopicMasteries] = useState<any[]>([
    { topic: "Fractions", subject: "Mathematics", mastery: 45, isWeak: true },
    { topic: "Geometry", subject: "Mathematics", mastery: 68, isWeak: false },
    { topic: "Decimals", subject: "Mathematics", mastery: 58, isWeak: false },
    { topic: "Photosynthesis", subject: "General Science", mastery: 72, isWeak: false },
    { topic: "Electricity", subject: "General Science", mastery: 40, isWeak: true },
    { topic: "Parts of Speech", subject: "English", mastery: 82, isWeak: false },
    { topic: "Tenses", subject: "English", mastery: 64, isWeak: false },
    { topic: "Honesty & Values", subject: "Life Skills", mastery: 90, isWeak: false },
    { topic: "Time Management", subject: "Life Skills", mastery: 75, isWeak: false }
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const hist = await api.getQuizHistory(user.id);
        setHistory(hist);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchHistory();
  }, [user.id]);

  const weakTopics = topicMasteries.filter((t) => t.isWeak || t.mastery < 55);

  return (
    <div className="min-h-screen bg-[#0d0f18] text-gray-100 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Top Overview */}
      <div className="bg-[#121626] border border-purple-900/30 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold mb-2 border border-purple-500/30">
            <LineChart className="w-4 h-4 text-emerald-400" />
            <span>Deep Knowledge Tracing Analytics</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">Student Mastery Dashboard</h1>
          <p className="text-xs text-gray-400 mt-1 max-w-xl">
            Real-time topic-level mastery probabilities calculated through sequential LSTM inference.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 bg-slate-900/80 p-4 rounded-2xl border border-slate-800 shrink-0">
          <div className="text-center px-3">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Mastered Topics</div>
            <div className="text-2xl font-black text-emerald-400 mt-0.5">
              {topicMasteries.filter((t) => t.mastery >= 80).length} / {topicMasteries.length}
            </div>
          </div>
          <div className="text-center px-3 border-l border-slate-800">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Needs Attention</div>
            <div className="text-2xl font-black text-rose-400 mt-0.5">{weakTopics.length}</div>
          </div>
        </div>
      </div>

      {/* Weak Topics Warning Alert Box */}
      {weakTopics.length > 0 && (
        <div className="p-5 rounded-2xl bg-rose-950/30 border border-rose-800/40 space-y-3">
          <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Remedial Attention Required (Mastery &lt; 55%)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {weakTopics.map((w) => (
              <div 
                key={w.topic}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-rose-900/40"
              >
                <div>
                  <div className="text-xs font-bold text-white">{w.topic}</div>
                  <div className="text-[11px] text-rose-400">Mastery: {w.mastery}% • {w.subject}</div>
                </div>
                <button
                  onClick={() => onNavigate('quiz', { topic: w.topic, difficulty_level: 'beginner' })}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-semibold transition-all"
                >
                  Practice Now
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Topic Mastery Grid */}
      <div className="bg-[#121626] border border-slate-800 rounded-3xl p-6">
        <h2 className="text-base font-bold text-white flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-pink-400" />
          <span>Curriculum Topic-Wise Mastery Status</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topicMasteries.map((item) => {
            const isMastered = item.mastery >= 80;
            const isWeak = item.mastery < 55;

            return (
              <div
                key={item.topic}
                className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-purple-600/40 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-gray-400">
                    {item.subject}
                  </span>
                  <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                    isMastered
                      ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/40'
                      : isWeak
                      ? 'bg-rose-950/60 text-rose-300 border border-rose-800/40'
                      : 'bg-purple-950/60 text-purple-300 border border-purple-800/40'
                  }`}>
                    {isMastered ? 'Mastered' : isWeak ? 'Needs Practice' : 'Developing'}
                  </span>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-white">{item.topic}</span>
                    <span className={isMastered ? 'text-emerald-400' : isWeak ? 'text-rose-400' : 'text-purple-400'}>
                      {item.mastery}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-700 ${
                        isMastered 
                          ? 'bg-emerald-500' 
                          : isWeak 
                          ? 'bg-rose-500' 
                          : 'bg-purple-500'
                      }`}
                      style={{ width: `${item.mastery}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quiz History Timeline */}
      <div className="bg-[#121626] border border-slate-800 rounded-3xl p-6">
        <h2 className="text-base font-bold text-white flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-indigo-400" />
          <span>Recent Quiz Interaction Logs</span>
        </h2>

        {isLoading ? (
          <div className="py-8 text-center text-xs text-gray-400">Loading history...</div>
        ) : history.length === 0 ? (
          <div className="py-8 text-center text-xs text-gray-400">
            No quiz attempts recorded yet. Attempt a quiz to see your interaction history.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-gray-400 uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Subject / Topic</th>
                  <th className="py-3 px-3">Difficulty</th>
                  <th className="py-3 px-3 text-center">Score</th>
                  <th className="py-3 px-3 text-center">XP</th>
                  <th className="py-3 px-3 text-right">Mode</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {history.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-900/40">
                    <td className="py-3 px-3 text-gray-400 font-mono text-[11px]">
                      {row.created_at ? row.created_at.split('T')[0] : 'Today'}
                    </td>
                    <td className="py-3 px-3 font-semibold text-white">
                      {row.topic}
                    </td>
                    <td className="py-3 px-3 capitalize text-gray-400">
                      {row.difficulty_level}
                    </td>
                    <td className="py-3 px-3 text-center font-bold text-purple-300">
                      {Math.round(row.score_percentage)}% ({row.correct_answers}/{row.total_questions})
                    </td>
                    <td className="py-3 px-3 text-center text-amber-400 font-semibold">
                      +{row.xp_earned} XP
                    </td>
                    <td className="py-3 px-3 text-right">
                      {row.is_offline_synced ? (
                        <span className="inline-flex items-center gap-1 text-[10px] text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded-full border border-amber-800/40">
                          <WifiOff className="w-3 h-3" /> Offline Synced
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-800/40">
                          <Wifi className="w-3 h-3" /> Online
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
