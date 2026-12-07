import React, { useState } from 'react';
import { Globe, CheckCircle2, Sparkles, BookOpen, ArrowRight } from 'lucide-react';
import { api, UserSession } from '../services/api';

interface LanguageSelectionPageProps {
  user: UserSession;
  currentLanguage: string;
  onLanguageChange: (lang: string) => void;
}

export const LanguageSelectionPage: React.FC<LanguageSelectionPageProps> = ({
  user,
  currentLanguage,
  onLanguageChange
}) => {
  const [selectedLang, setSelectedLang] = useState(currentLanguage || 'kn');
  const [isSaved, setIsSaved] = useState(false);

  const languages = [
    {
      code: 'kn',
      name: 'ಕನ್ನಡ (Kannada)',
      region: 'Karnataka & Border Districts',
      greeting: 'ನಮಸ್ಕಾರ! ನಿಮ್ಮ ಕಲಿಕೆಯ ಪ್ರಯಾಣಕ್ಕೆ ಸ್ವಾಗತ.',
      script: 'Kannada'
    },
    {
      code: 'en',
      name: 'English',
      region: 'Universal / Academic Medium',
      greeting: 'Welcome to your AI-powered gamified learning adventure!',
      script: 'Latin'
    },
    {
      code: 'hi',
      name: 'हिन्दी (Hindi)',
      region: 'North & Central India',
      greeting: 'नमस्ते! आपकी गेमिफाइड शिक्षण यात्रा में आपका स्वागत है।',
      script: 'Devanagari'
    },
    {
      code: 'ta',
      name: 'தமிழ் (Tamil)',
      region: 'Tamil Nadu & Southern Region',
      greeting: 'வணக்கம்! உங்கள் கற்றல் பயணத்திற்கு நல்வரவு.',
      script: 'Tamil'
    },
    {
      code: 'te',
      name: 'తెలుగు (Telugu)',
      region: 'Andhra Pradesh & Telangana',
      greeting: 'నమస్కారం! మీ గేమిఫైడ్ లెర్నింగ్ ప్రయాణానికి స్వాగతం.',
      script: 'Telugu'
    }
  ];

  const glossaryPreview: Record<string, Array<{ term: string; translation: string; definition: string }>> = {
    'kn': [
      { term: 'Numerator', translation: 'ಅಂಶ (Numerator)', definition: 'ಭಿನ್ನರಾಶಿಯಲ್ಲಿ ಪರಿಗಣಿಸಲಾದ ಭಾಗಗಳ ಸಂಖ್ಯೆ.' },
      { term: 'Denominator', translation: 'ಛೇದ (Denominator)', definition: 'ವಸ್ತುವನ್ನು ವಿಭಜಿಸಿದ ಒಟ್ಟು ಸಮಾನ ಭಾಗಗಳು.' },
      { term: 'Photosynthesis', translation: 'ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ (Photosynthesis)', definition: 'ಸಸ್ಯಗಳು ಬೆಳಕಿನಿಂದ ಆಹಾರ ತಯಾರಿಸುವ ಪ್ರಕ್ರಿಯೆ.' },
      { term: 'Perimeter', translation: 'ಪರಿಧಿ (Perimeter)', definition: 'ಆಕಾರದ ಸುತ್ತಲಿನ ಒಟ್ಟು ಗಡಿ ಉದ್ದ.' }
    ],
    'en': [
      { term: 'Numerator', translation: 'Numerator', definition: 'The top number representing parts considered.' },
      { term: 'Denominator', translation: 'Denominator', definition: 'The bottom number showing total equal divisions.' },
      { term: 'Photosynthesis', translation: 'Photosynthesis', definition: 'Biological process where plants synthesize food from sunlight.' },
      { term: 'Perimeter', translation: 'Perimeter', definition: 'Continuous boundary length enclosing a 2D shape.' }
    ],
    'hi': [
      { term: 'Numerator', translation: 'अंश (Numerator)', definition: 'भिन्न में लिए गए भागों की संख्या।' },
      { term: 'Denominator', translation: 'हर (Denominator)', definition: 'वस्तु के कुल बराबर भागों की संख्या।' },
      { term: 'Photosynthesis', translation: 'प्रकाश संश्लेषण (Photosynthesis)', definition: 'सूर्य के प्रकाश से पौधों द्वारा भोजन बनाने की प्रक्रिया।' },
      { term: 'Perimeter', translation: 'परिमाप (Perimeter)', definition: 'किसी बंद आकृति की कुल सीमा लंबाई।' }
    ],
    'ta': [
      { term: 'Numerator', translation: 'தொகுதி (Numerator)', definition: 'பின்னத்தில் எடுக்கப்பட்ட சம பகுதிகளின் எண்ணிக்கை.' },
      { term: 'Denominator', translation: 'பகுதி (Denominator)', definition: 'முழுமை பிரிக்கப்பட்ட மொத்த சம பாகங்கள்.' },
      { term: 'Photosynthesis', translation: 'ஒளிச்சேர்க்கை (Photosynthesis)', definition: 'தாவரங்கள் சூரிய ஒளியைப் பயன்படுத்தி உணவு தயாரித்தல்.' },
      { term: 'Perimeter', translation: 'சுற்றளவு (Perimeter)', definition: 'ஒரு வடிவத்தின் மொத்த எல்லை நீளம்.' }
    ],
    'te': [
      { term: 'Numerator', translation: 'లవం (Numerator)', definition: 'భిన్నంలో తీసుకున్న భాగాల సంఖ్య.' },
      { term: 'Denominator', translation: 'హారం (Denominator)', definition: 'మొత్తం వస్తువు విభజించబడిన సమాన భాగాలు.' },
      { term: 'Photosynthesis', translation: 'కిరణజన్య సంయోగక్రియ (Photosynthesis)', definition: 'మొక్కలు సూర్యరశ్మి ద్వారా ఆహారం తయారుచేసే ప్రక్రియ.' },
      { term: 'Perimeter', translation: 'చుట్టుకొలత (Perimeter)', definition: 'ఒక ఆకారం చుట్టూ ఉండే మొత్తం సరిహద్దు పొడవు.' }
    ]
  };

  const handleApply = async () => {
    onLanguageChange(selectedLang);
    if (user && user.id) {
      try {
        await api.updateLanguage(user.id, selectedLang);
      } catch (e) {
        // local update suffices
      }
    }
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#0d0f18] text-gray-100 py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-[#121626] border border-purple-900/40 rounded-3xl p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold mb-2 border border-purple-500/30">
          <Globe className="w-4 h-4" />
          <span>Multilingual Learning & IndicTerm Preservation</span>
        </div>
        <h1 className="text-2xl font-extrabold text-white">Select Your Native Language</h1>
        <p className="text-xs text-gray-400 mt-1 max-w-2xl">
          Learn in Kannada, Hindi, Tamil, Telugu, or English while keeping scientific and mathematical terminology aligned with standardized curricula.
        </p>
      </div>

      {/* Language Selection Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {languages.map((l) => {
          const isSelected = selectedLang === l.code;
          return (
            <div
              key={l.code}
              onClick={() => setSelectedLang(l.code)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-purple-950/50 border-purple-500 shadow-xl shadow-purple-950/30 scale-[1.02]'
                  : 'bg-[#131728] border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase font-bold text-gray-400">
                    {l.script} Script
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  )}
                </div>
                <h3 className="text-base font-bold text-white">{l.name}</h3>
                <p className="text-xs text-gray-400 mt-0.5">{l.region}</p>
                <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 text-xs text-purple-200 mt-3 italic">
                  "{l.greeting}"
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Terminology Preservation Preview */}
      <div className="bg-[#121626] border border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span>Scientific Terminology Preservation Sample ({selectedLang.toUpperCase()})</span>
            </h2>
            <p className="text-xs text-gray-400">Verified bilingual representation to prevent confusion in rural STEM education</p>
          </div>

          <button
            onClick={handleApply}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold text-xs shadow-md shadow-purple-600/30 transition-all"
          >
            <span>{isSaved ? 'Saved Preference!' : 'Apply Selected Language'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(glossaryPreview[selectedLang] || glossaryPreview['en']).map((item) => (
            <div key={item.term} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="text-xs font-bold text-white">{item.term}</div>
              <div className="text-xs font-semibold text-purple-300 mt-0.5">{item.translation}</div>
              <p className="text-[11px] text-gray-400 mt-1">{item.definition}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
