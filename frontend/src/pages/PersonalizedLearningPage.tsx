import React, { useState, useEffect } from 'react';
import { 
  Brain, Sparkles, ArrowRight, RefreshCw, CheckCircle, 
  AlertCircle, ShieldAlert, BookOpen, Flame
} from 'lucide-react';
import { api, UserSession } from '../services/api';

interface PersonalizedLearningPageProps {
  user: UserSession;
  onNavigate: (page: string, params?: any) => void;
  language: string;
}

export const PersonalizedLearningPage: React.FC<PersonalizedLearningPageProps> = ({
  user,
  onNavigate,
  language
}) => {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const fetchRecommendations = async () => {
    setIsLoading(true);
    try {
      const recs = await api.getRecommendations(user.id);
      setRecommendations(recs);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, [user.id]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const recs = await api.getRecommendations(user.id);
      setRecommendations(recs);
    } catch (e) {
      console.error(e);
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0f18] text-gray-100 py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-purple-950/40 via-[#151928] to-[#121626] border border-purple-900/40 p-6 rounded-3xl">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold mb-2 border border-pink-500/30">
            <Brain className="w-3.5 h-3.5" />
            <span>Hybrid DKT & BKT Adaptive Engine</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            Personalized Learning Path
          </h1>
          <p className="text-xs text-gray-400 mt-1 max-w-xl">
            Our Deep Knowledge Tracing network analyzes every quiz response you submit to identify knowledge gaps and recommend optimal curriculum materials.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-purple-300 font-semibold text-xs transition-all shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Refresh Path</span>
        </button>
      </div>

      {/* Recommendations Cards */}
      {isLoading ? (
        <div className="py-16 text-center text-xs text-gray-400 space-y-3">
          <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p>Analyzing recent interactions with Deep Knowledge Tracing...</p>
        </div>
      ) : recommendations.length === 0 ? (
        <div className="bg-[#121626] border border-slate-800 rounded-3xl p-8 text-center space-y-4">
          <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
          <h3 className="text-base font-bold text-white">All Active Recommendations Completed!</h3>
          <p className="text-xs text-gray-400">Great job! Attempt a quiz to generate new personalized learning quests.</p>
          <button
            onClick={() => onNavigate('subjects')}
            className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-semibold text-xs"
          >
            Explore Subjects
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {recommendations.map((rec, idx) => {
            const isRemedial = rec.recommendation_type === 'remedial' || rec.recommended_difficulty === 'beginner';
            const isAdvanced = rec.recommendation_type === 'mastery_challenge' || rec.recommended_difficulty === 'advanced';

            return (
              <div
                key={rec.id || idx}
                className={`bg-[#131728] rounded-2xl p-5 border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  isRemedial 
                    ? 'border-red-900/50 hover:border-red-600/60 shadow-lg shadow-red-950/20' 
                    : isAdvanced
                    ? 'border-amber-900/50 hover:border-amber-600/60 shadow-lg shadow-amber-950/20'
                    : 'border-purple-900/40 hover:border-purple-600/50 shadow-lg shadow-purple-950/20'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-sm ${
                    isRemedial 
                      ? 'bg-gradient-to-tr from-rose-600 to-red-500' 
                      : isAdvanced
                      ? 'bg-gradient-to-tr from-amber-500 to-yellow-500'
                      : 'bg-gradient-to-tr from-purple-600 to-indigo-500'
                  }`}>
                    {idx + 1}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-900 text-gray-300 border border-slate-800">
                        {rec.topic}
                      </span>
                      <span className={`text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full ${
                        isRemedial
                          ? 'bg-rose-950/60 text-rose-300 border border-rose-800/40'
                          : isAdvanced
                          ? 'bg-amber-950/60 text-amber-300 border border-amber-800/40'
                          : 'bg-purple-950/60 text-purple-300 border border-purple-800/40'
                      }`}>
                        {rec.recommendation_type.replace('_', ' ')} • {rec.recommended_difficulty}
                      </span>
                      <span className="text-[10px] text-gray-500">
                        Priority Rank #{rec.priority_score || idx + 1}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-white mt-1">{rec.title}</h3>
                    <p className="text-xs text-gray-300 mt-1 max-w-2xl leading-relaxed">
                      {rec.reason}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 md:self-center">
                  <button
                    onClick={() => onNavigate('quiz', {
                      subject_id: rec.subject_id,
                      topic: rec.topic,
                      difficulty_level: rec.recommended_difficulty
                    })}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs shadow-md shadow-purple-600/30 transition-all"
                  >
                    <span>Start Practice</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
