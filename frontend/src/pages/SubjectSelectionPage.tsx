import React, { useState, useEffect } from 'react';
import { 
  Calculator, BookOpen, FlaskConical, HeartHandshake, 
  Play, BookText, ArrowRight, Star, CheckCircle, Brain
} from 'lucide-react';
import { api, UserSession } from '../services/api';

interface SubjectSelectionPageProps {
  user: UserSession;
  onNavigate: (page: string, params?: any) => void;
  language: string;
}

export const SubjectSelectionPage: React.FC<SubjectSelectionPageProps> = ({
  user,
  onNavigate,
  language
}) => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string>('sub-math');
  const [lessons, setLessons] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const subjs = await api.getSubjects();
        setSubjects(subjs);
        const lss = await api.getLessons(selectedSubject);
        setLessons(lss);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [selectedSubject]);

  const subjectIcons: Record<string, any> = {
    'sub-math': Calculator,
    'sub-eng': BookOpen,
    'sub-sci': FlaskConical,
    'sub-life': HeartHandshake
  };

  return (
    <div className="min-h-screen bg-[#0d0f18] text-gray-100 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
          <span>Curriculum Subjects</span>
          <span className="text-xs uppercase font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
            Grades 4 - 10
          </span>
        </h1>
        <p className="text-xs text-gray-400 mt-1">
          Select a subject to explore verified curriculum lessons and interactive adaptive quizzes.
        </p>
      </div>

      {/* Subject Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {subjects.map((sub) => {
          const Icon = subjectIcons[sub.id] || BookOpen;
          const isSelected = selectedSubject === sub.id;
          return (
            <button
              key={sub.id}
              onClick={() => setSelectedSubject(sub.id)}
              className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'bg-purple-950/60 border-purple-500 shadow-lg shadow-purple-600/20 scale-[1.02]'
                  : 'bg-[#121626] border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${
                isSelected ? 'bg-gradient-to-tr from-purple-600 to-pink-500' : 'bg-slate-800'
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                  {sub.name}
                </div>
                <div className="text-[10px] text-gray-400">
                  {sub.lessons_count || 3} Lessons Available
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Subject Lessons & Quizzes List */}
      <div className="bg-[#121626] border border-slate-800 rounded-3xl p-6">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-base font-bold text-white">Topics & Guided Lessons</h2>
            <p className="text-xs text-gray-400">Master each topic step-by-step through practice</p>
          </div>
          <button
            onClick={() => onNavigate('quiz', { subject_id: selectedSubject, difficulty_level: 'beginner' })}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-purple-600/30 transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>Start Practice Quiz</span>
          </button>
        </div>

        {isLoading ? (
          <div className="py-12 text-center text-xs text-gray-400">Loading lessons...</div>
        ) : lessons.length === 0 ? (
          <div className="py-12 text-center text-xs text-gray-400">No lessons found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lessons.map((lesson) => (
              <div 
                key={lesson.id}
                className="bg-slate-900/60 border border-slate-800/80 hover:border-purple-600/40 rounded-2xl p-5 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-800 text-purple-300 border border-slate-700">
                      {lesson.topic}
                    </span>
                    <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                      lesson.difficulty_level === 'beginner' 
                        ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/50' 
                        : lesson.difficulty_level === 'intermediate'
                        ? 'bg-amber-950/60 text-amber-300 border border-amber-800/50'
                        : 'bg-rose-950/60 text-rose-300 border border-rose-800/50'
                    }`}>
                      {lesson.difficulty_level}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white mb-2">{lesson.title}</h3>
                  <p className="text-xs text-gray-300 line-clamp-3 mb-3 leading-relaxed">
                    {lesson.content}
                  </p>

                  {lesson.summary && (
                    <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-900/30 text-[11px] text-purple-200 mb-3">
                      <span className="font-semibold">🌾 Rural Analogy:</span> {lesson.summary}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-800/60">
                  <div className="flex items-center gap-1 text-[11px] text-gray-400">
                    <Brain className="w-3.5 h-3.5 text-pink-400" />
                    <span>DKT Adaptive</span>
                  </div>
                  <button
                    onClick={() => onNavigate('quiz', {
                      subject_id: selectedSubject,
                      topic: lesson.topic,
                      difficulty_level: lesson.difficulty_level
                    })}
                    className="flex items-center gap-1 text-xs font-semibold text-purple-400 hover:text-purple-300"
                  >
                    <span>Attempt Quiz</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
