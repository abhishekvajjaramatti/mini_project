import React, { useState, useEffect } from 'react';
import { 
  Trophy, Sparkles, Clock, HelpCircle, CheckCircle2, 
  XCircle, ArrowRight, RotateCcw, Globe, Flame, WifiOff, Award
} from 'lucide-react';
import { api, UserSession } from '../services/api';

interface InteractiveQuizPageProps {
  user: UserSession;
  quizParams?: {
    subject_id?: string;
    topic?: string;
    difficulty_level?: string;
  };
  language: string;
  onNavigate: (page: string, params?: any) => void;
}

export const InteractiveQuizPage: React.FC<InteractiveQuizPageProps> = ({
  user,
  quizParams,
  language: initialLanguage,
  onNavigate
}) => {
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [responses, setResponses] = useState<any[]>([]);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(30);
  const [isQuizFinished, setIsQuizFinished] = useState<boolean>(false);
  const [quizResult, setQuizResult] = useState<any>(null);
  const [activeLang, setActiveLang] = useState<string>(initialLanguage || 'en');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const subjectId = quizParams?.subject_id || 'sub-math';
  const topic = quizParams?.topic;
  const difficulty = quizParams?.difficulty_level || 'beginner';

  // Load questions
  useEffect(() => {
    const fetchQuestions = async () => {
      setIsLoading(true);
      try {
        const qList = await api.getQuestions(subjectId, topic, difficulty, activeLang, 5);
        setQuestions(qList);
        setCurrentIndex(0);
        setSelectedOption(null);
        setIsSubmitted(false);
        setResponses([]);
        setIsQuizFinished(false);
        setTimer(30);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchQuestions();
  }, [subjectId, topic, difficulty, activeLang]);

  // Timer countdown
  useEffect(() => {
    if (isQuizFinished || isSubmitted || questions.length === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          // Auto submit when timer runs out
          handleSubmitAnswer(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timer, isSubmitted, isQuizFinished, currentIndex, questions]);

  const currentQ = questions[currentIndex];

  const handleSubmitAnswer = (optIndex: number | null) => {
    if (isSubmitted || !currentQ) return;

    const isCorrect = optIndex !== null && optIndex === currentQ.correct_option_index;
    const responseItem = {
      question_id: currentQ.id,
      topic: currentQ.topic,
      selected_option: optIndex ?? -1,
      is_correct: isCorrect,
      response_time_seconds: Math.max(1, 30 - timer)
    };

    const newResponses = [...responses, responseItem];
    setResponses(newResponses);
    setIsSubmitted(true);
  };

  const handleNextQuestion = async () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
      setShowHint(false);
      setTimer(30);
    } else {
      // Quiz complete: calculate score and submit to backend
      const correctCount = responses.filter((r) => r.is_correct).length;
      const clientUuid = `quiz-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

      try {
        const result = await api.submitQuiz({
          student_id: user.id,
          subject_id: subjectId,
          topic: topic || currentQ?.topic || 'General',
          difficulty_level: difficulty,
          total_questions: questions.length,
          correct_answers: correctCount,
          time_taken_seconds: 60,
          responses: responses,
          client_uuid: clientUuid
        });
        setQuizResult(result);
      } catch (err) {
        console.error(err);
      }
      setIsQuizFinished(true);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0d0f18] flex items-center justify-center text-gray-400 text-sm">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p>Preparing adaptive questions in {activeLang.toUpperCase()}...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-[#0d0f18] py-16 px-4 text-center max-w-md mx-auto space-y-4">
        <HelpCircle className="w-12 h-12 text-purple-400 mx-auto" />
        <h2 className="text-lg font-bold text-white">No questions available for this filter</h2>
        <p className="text-xs text-gray-400">Try selecting another subject or difficulty level.</p>
        <button
          onClick={() => onNavigate('subjects')}
          className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold"
        >
          Back to Subjects
        </button>
      </div>
    );
  }

  // Quiz Finished Results Screen
  if (isQuizFinished) {
    const correctCount = responses.filter((r) => r.is_correct).length;
    const scorePct = Math.round((correctCount / Math.max(1, questions.length)) * 100);
    const xpEarned = quizResult?.xp_earned || (50 + correctCount * 15);

    return (
      <div className="min-h-screen bg-[#0d0f18] py-12 px-4 flex items-center justify-center">
        <div className="max-w-lg w-full bg-[#131728] border border-purple-900/40 rounded-3xl p-6 sm:p-8 text-center shadow-2xl shadow-purple-950/40 space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-400 mx-auto flex items-center justify-center text-white shadow-lg shadow-amber-500/30">
            <Trophy className="w-8 h-8 fill-white" />
          </div>

          <div>
            <h2 className="text-2xl font-black text-white">Quiz Completed!</h2>
            <p className="text-xs text-gray-400 mt-1">
              Deep Knowledge Tracing model updated your mastery profile
            </p>
          </div>

          {/* Score & XP Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="text-[11px] text-gray-400 uppercase font-semibold">Final Score</div>
              <div className="text-2xl font-extrabold text-white mt-1">
                {scorePct}%
              </div>
              <div className="text-[11px] text-emerald-400 mt-0.5">
                {correctCount} / {questions.length} Correct
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="text-[11px] text-gray-400 uppercase font-semibold">XP Rewarded</div>
              <div className="text-2xl font-extrabold text-amber-400 mt-1 flex items-center justify-center gap-1">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>+{xpEarned}</span>
              </div>
              <div className="text-[11px] text-purple-300 mt-0.5">
                Level {quizResult?.current_level || user.profile?.current_level || 1}
              </div>
            </div>
          </div>

          {/* Newly Unlocked Badges Alert */}
          {quizResult?.newly_unlocked_badges && quizResult.newly_unlocked_badges.length > 0 && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/60 to-pink-950/60 border border-purple-500/50 text-left">
              <div className="flex items-center gap-2 text-xs font-bold text-pink-300 uppercase mb-2">
                <Award className="w-4 h-4" />
                <span>New Badge Unlocked!</span>
              </div>
              {quizResult.newly_unlocked_badges.map((b: any) => (
                <div key={b.code} className="text-xs font-semibold text-white">
                  🏆 {b.title} (+{b.xp_bonus} Bonus XP)
                </div>
              ))}
            </div>
          )}

          {/* DKT Latent State Feedback */}
          <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-900/30 text-xs text-gray-300 text-left">
            <span className="font-semibold text-purple-300">🤖 DKT Knowledge Update:</span> Your topic mastery vector for{' '}
            <strong>{topic || currentQ?.topic}</strong> has been recalculated. Recommended learning exercises have been updated.
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => onNavigate('personalized')}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2"
            >
              <span>View Adaptive Recommendations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="py-3 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-gray-300 font-semibold text-xs transition-all"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Active Quiz View
  return (
    <div className="min-h-screen bg-[#0d0f18] text-gray-100 py-8 px-4 sm:px-6 max-w-3xl mx-auto space-y-6">
      {/* Top Header: Topic, Timer, Language Toggle */}
      <div className="flex items-center justify-between gap-4 bg-[#121626] border border-slate-800 p-4 rounded-2xl">
        <div>
          <span className="text-[10px] uppercase font-bold text-purple-400 tracking-wider">
            {currentQ.topic} • {currentQ.difficulty_level}
          </span>
          <div className="text-xs font-bold text-white mt-0.5">
            Question {currentIndex + 1} of {questions.length}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Multilingual Switcher on the Fly */}
          <div className="flex items-center gap-1 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-purple-300">
            <Globe className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={activeLang}
              onChange={(e) => setActiveLang(e.target.value)}
              className="bg-transparent text-xs outline-none cursor-pointer text-purple-200"
            >
              <option value="en" className="bg-slate-900">English</option>
              <option value="kn" className="bg-slate-900">ಕನ್ನಡ (KN)</option>
              <option value="hi" className="bg-slate-900">हिन्दी (HI)</option>
              <option value="ta" className="bg-slate-900">தமிழ் (TA)</option>
              <option value="te" className="bg-slate-900">తెలుగు (TE)</option>
            </select>
          </div>

          {/* Countdown Timer */}
          <div className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${
            timer <= 10 
              ? 'bg-red-950/50 text-red-400 border-red-800/60 animate-pulse' 
              : 'bg-slate-900 text-purple-300 border-slate-700'
          }`}>
            <Clock className="w-3.5 h-3.5" />
            <span>{timer}s</span>
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-[#131728] border border-purple-900/30 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <h2 className="text-base sm:text-lg font-bold text-white leading-relaxed">
          {currentQ.question_text}
        </h2>

        {/* 4 Options */}
        <div className="space-y-3">
          {currentQ.options && currentQ.options.map((opt: string, idx: number) => {
            let optionStyles = 'border-slate-800 bg-slate-900/60 hover:border-purple-600/50 text-gray-200';

            if (isSubmitted) {
              if (idx === currentQ.correct_option_index) {
                optionStyles = 'border-emerald-500 bg-emerald-950/40 text-emerald-200 font-bold';
              } else if (idx === selectedOption) {
                optionStyles = 'border-rose-500 bg-rose-950/40 text-rose-200';
              } else {
                optionStyles = 'border-slate-800/40 bg-slate-900/20 text-gray-500 opacity-60';
              }
            } else if (selectedOption === idx) {
              optionStyles = 'border-purple-500 bg-purple-950/50 text-white font-bold shadow-md shadow-purple-600/20';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isSubmitted}
                onClick={() => setSelectedOption(idx)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between text-xs sm:text-sm ${optionStyles}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-slate-800/80 flex items-center justify-center font-bold text-xs text-purple-300">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </div>

                {isSubmitted && idx === currentQ.correct_option_index && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                )}
                {isSubmitted && idx === selectedOption && idx !== currentQ.correct_option_index && (
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Socratic Hint Box */}
        {showHint && currentQ.hint && (
          <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-800/40 text-amber-200 text-xs space-y-1">
            <div className="font-bold flex items-center gap-1.5 text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Socratic Hint:</span>
            </div>
            <p>{currentQ.hint}</p>
          </div>
        )}

        {/* Detailed Explanation upon Submission */}
        {isSubmitted && currentQ.explanation && (
          <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-800/40 text-purple-200 text-xs space-y-1">
            <div className="font-bold text-purple-300">Explanation & Concept:</div>
            <p>{currentQ.explanation}</p>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          {!showHint && !isSubmitted && currentQ.hint && (
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300 font-semibold"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Need a Hint?</span>
            </button>
          )}

          {!isSubmitted ? (
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={() => handleSubmitAnswer(selectedOption)}
              className="ml-auto px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:hover:bg-purple-600 text-white font-semibold text-xs transition-all shadow-md shadow-purple-600/30"
            >
              Submit Answer
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextQuestion}
              className="ml-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold text-xs transition-all flex items-center gap-2 shadow-md shadow-purple-600/30"
            >
              <span>{currentIndex + 1 < questions.length ? 'Next Question' : 'Finish Quiz'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
