import React, { useState } from 'react';
import { 
  Bot, Send, Sparkles, HelpCircle, BookOpen, 
  Globe, User, ArrowRight, Lightbulb, MessageSquare
} from 'lucide-react';
import { api, UserSession } from '../services/api';

interface AITutorChatPageProps {
  user: UserSession;
  language: string;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'tutor';
  text: string;
  analogy?: string;
  modelUsed?: string;
  topic?: string;
  timestamp: string;
}

export const AITutorChatPage: React.FC<AITutorChatPageProps> = ({
  user,
  language: initialLanguage
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'tutor',
      text: "Namaste! I am your AI Socratic Tutor. Ask me any doubt in Mathematics, English, General Science, or Life Skills. I explain concepts step-by-step using familiar rural village examples!",
      analogy: "Like an elder village teacher sitting under the banyan tree guiding you patiently.",
      modelUsed: "rural-rag-socratic-local",
      topic: "Introduction",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [activeLang, setActiveLang] = useState<string>(initialLanguage || 'en');
  const [hintOnly, setHintOnly] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const samplePrompts = [
    { title: "Fractions Analogy", text: "Explain fractions using a chapati or watermelon divided among friends" },
    { title: "Plant Photosynthesis", text: "How do green leaves make food from sunlight and air?" },
    { title: "Perimeter Calculation", text: "How to measure wire needed for a rectangular fence around a field?" },
    { title: "Electric Conductors", text: "Why are copper wires covered in rubber or plastic?" }
  ];

  const handleSend = async (queryText?: string) => {
    const q = queryText || inputText;
    if (!q.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInputText('');
    setIsLoading(true);

    try {
      const res = await api.tutorChat(q, user.id, activeLang, hintOnly);
      const tutorMsg: ChatMessage = {
        id: `tut-${Date.now()}`,
        sender: 'tutor',
        text: res.response,
        analogy: res.rural_analogy,
        modelUsed: res.model_used,
        topic: res.source_topic,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, tutorMsg]);
    } catch (e) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'tutor',
        text: "I am having trouble accessing the curriculum knowledge base. Please check your network connection.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0f18] text-gray-100 py-6 px-4 sm:px-6 max-w-4xl mx-auto flex flex-col space-y-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#121626] border border-purple-900/30 p-4 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-cyan-500/20">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold text-white">AI Socratic Tutor</h1>
              <span className="text-[10px] px-2 py-0.2 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-medium">
                RAG Grounded
              </span>
            </div>
            <p className="text-[11px] text-gray-400">Step-by-step doubt resolution with rural analogies</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Mode toggle */}
          <button
            onClick={() => setHintOnly(!hintOnly)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              hintOnly 
                ? 'bg-amber-950/60 text-amber-300 border-amber-600/50' 
                : 'bg-slate-900 text-gray-300 border-slate-700'
            }`}
          >
            <Lightbulb className={`w-3.5 h-3.5 ${hintOnly ? 'text-amber-400' : 'text-gray-400'}`} />
            <span>{hintOnly ? 'Socratic Hint Mode' : 'Full Explanation'}</span>
          </button>

          {/* Language Selector */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-purple-300">
            <Globe className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={activeLang}
              onChange={(e) => setActiveLang(e.target.value)}
              className="bg-transparent text-xs font-medium text-purple-200 outline-none cursor-pointer"
            >
              <option value="en" className="bg-slate-900">English</option>
              <option value="kn" className="bg-slate-900">ಕನ್ನಡ (Kannada)</option>
              <option value="hi" className="bg-slate-900">हिन्दी (Hindi)</option>
              <option value="ta" className="bg-slate-900">தமிழ் (Tamil)</option>
              <option value="te" className="bg-slate-900">తెలుగు (Telugu)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Suggested Prompt Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        <span className="text-[11px] text-gray-400 whitespace-nowrap flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-pink-400" /> Try asking:
        </span>
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p.text)}
            className="text-[11px] whitespace-nowrap px-3 py-1 rounded-xl bg-slate-900/80 hover:bg-purple-900/30 border border-slate-800 hover:border-purple-600/50 text-purple-200 transition-all"
          >
            {p.title}
          </button>
        ))}
      </div>

      {/* Chat Messages Log */}
      <div className="flex-1 bg-[#121626] border border-slate-800 rounded-3xl p-4 sm:p-6 overflow-y-auto min-h-[380px] max-h-[500px] space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'tutor' && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shrink-0 mt-1 shadow-md shadow-cyan-500/20">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2 ${
                m.sender === 'user'
                  ? 'bg-purple-600 text-white rounded-tr-none'
                  : 'bg-slate-900/90 border border-slate-800 text-gray-200 rounded-tl-none'
              }`}
            >
              <div className="whitespace-pre-wrap">{m.text}</div>

              {m.analogy && (
                <div className="p-2.5 rounded-xl bg-purple-950/40 border border-purple-800/40 text-[11px] text-purple-300">
                  <span className="font-bold">🌾 Rural Connection:</span> {m.analogy}
                </div>
              )}

              <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1 border-t border-slate-800/60">
                <span>{m.topic ? `Topic: ${m.topic}` : ''}</span>
                <span>{m.timestamp}</span>
              </div>
            </div>

            {m.sender === 'user' && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white shrink-0 mt-1 font-bold text-xs">
                {user.full_name ? user.full_name[0] : 'U'}
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 items-center text-xs text-gray-400">
            <div className="w-8 h-8 rounded-full bg-cyan-600/30 flex items-center justify-center">
              <Bot className="w-4 h-4 text-cyan-400 animate-pulse" />
            </div>
            <div className="flex items-center gap-1 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]" />
              <span className="ml-2">Retrieving curriculum excerpt & synthesizing answer...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="flex items-center gap-2 bg-[#121626] border border-slate-800 p-2 rounded-2xl">
        <input
          type="text"
          placeholder={`Ask a question in ${activeLang.toUpperCase()} (e.g. How does photosynthesis work?)...`}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 bg-transparent px-3 py-2 text-xs text-white placeholder-gray-500 outline-none"
        />
        <button
          onClick={() => handleSend()}
          disabled={!inputText.trim() || isLoading}
          className="p-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-40 text-white transition-all shadow-md shadow-purple-600/30"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
