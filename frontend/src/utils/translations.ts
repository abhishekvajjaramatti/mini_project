/**
 * Comprehensive Multilingual Localization Dictionary
 * ====================================================
 * Covers: Kannada (kn), English (en), Hindi (hi), Tamil (ta), Telugu (te)
 * Preserves technical/mathematical terminology with bilingual annotations.
 */

export interface LandingTranslations {
  tagline: string;
  backButton: string;
  login: string;
  logout: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroDescription: string;
  quickDemoTitle: string;
  teacherRoleLabel: string;
  gradeLabel: string;
  xpLabel: string;
  createProfileBtn: string;
  offlineHubBtn: string;
  advancementsTitle: string;
  advancementsSubtitle: string;
  baselineBadge: string;
  baselinePoints: string[];
  proposedBadge: string;
  proposedStatus: string;
  proposedPoints: { bold: string; text: string }[];
  pillars: {
    dktTitle: string;
    dktDesc: string;
    tutorTitle: string;
    tutorDesc: string;
    langTitle: string;
    langDesc: string;
    offlineTitle: string;
    offlineDesc: string;
  };
  footer: string;
}

export const landingTranslations: Record<string, LandingTranslations> = {
  kn: {
    tagline: "ಹೊಂದಾಣಿಕೆಯ ಜ್ಞಾನ ಪತ್ತೆ ಮತ್ತು ಸೋಕ್ರಟಿಕ್ ಬೋಧಕ",
    backButton: "ಹಿಂದೆ",
    login: "ಲಾಗಿನ್",
    logout: "ಲಾಗ್‌ಔಟ್",
    heroTitlePrefix: "ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಆಧಾರಿತ ಗೇಮಿಫೈಡ್ ಕಲಿಕಾ ವೇದಿಕೆ -",
    heroTitleHighlight: "ಗ್ರಾಮೀಣ ಶಿಕ್ಷಣ",
    heroDescription: "ಡೀಪ್ ನಾಲೆಡ್ಜ್ ಟ್ರೇಸಿಂಗ್ (DKT LSTM), ಸೋಕ್ರಟಿಕ್ RAG ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಬೋಧನೆ, ತಾಂತ್ರಿಕ ಪರಿಭಾಷೆಯೊಂದಿಗೆ 5 ಭಾರತೀಯ ಭಾಷೆಗಳು ಮತ್ತು 100% ಆಫ್‌ಲೈನ್ PWA ಸಿಂಕ್ ಮೂಲಕ ಗ್ರಾಮೀಣ ಕಲಿಕಾ ಅಂತರವನ್ನು ನಿವಾರಿಸುವುದು.",
    quickDemoTitle: "🚀 ತ್ವರಿತ ಡೆಮೊ ಪ್ರವೇಶ (ಪರೀಕ್ಷಿಸಲು ಪಾಸ್‌ವರ್ಡ್ ಅಗತ್ಯವಿಲ್ಲ)",
    teacherRoleLabel: "ತರಗತಿ ಮೇಲ್ವಿಚಾರಕ (ಶಿಕ್ಷಕರು)",
    gradeLabel: "ತರಗತಿ",
    xpLabel: "XP ಅಂಕಗಳು",
    createProfileBtn: "ಹೊಸ ವಿದ್ಯಾರ್ಥಿ ಖಾತೆ ರಚಿಸಿ",
    offlineHubBtn: "ಆಫ್‌ಲೈನ್ PWA ಸಿಂಕ್ ಕೇಂದ್ರ",
    advancementsTitle: "ಮೂಲ ವ್ಯವಸ್ಥೆಗಿಂತ ಸುಧಾರಿತ ತಾಂತ್ರಿಕ ಪ್ರಗತಿಗಳು",
    advancementsSubtitle: "ಮೂಲ Play2Learn ಮಾದರಿಯನ್ನು ಈ ಪ್ರಸ್ತಾವಿತ ಸಂಶೋಧನಾ ವಾಸ್ತುಶಿಲ್ಪದೊಂದಿಗೆ ಹೋಲಿಸುವುದು",
    baselineBadge: "ಮೂಲ ವ್ಯವಸ್ಥೆ (Play2Learn)",
    baselinePoints: [
      "ಅನುಕ್ರಮ ಜ್ಞಾನ ಪತ್ತೆ ಇಲ್ಲದ ಸ್ಥಿರ ರಸಪ್ರಶ್ನೆ ಪ್ರಶ್ನೆಗಳು.",
      "ಶೈಕ್ಷಣಿಕ ಭ್ರಮೆಗಳಿಗೆ ಒಳಗಾಗುವ ಮತ್ತು ನೇರ ಉತ್ತರಗಳನ್ನು ಬಹಿರಂಗಪಡಿಸುವ ಸಾಮಾನ್ಯ ಜೆಮಿನಿ ಚಾಟ್‌ಬಾಟ್.",
      "ಕೇವಲ ಇಂಗ್ಲಿಷ್ ಭಾಷೆ; ಯಾವುದೇ ಸ್ಥಳೀಯ ತಾಂತ್ರಿಕ ಪರಿಭಾಷೆ ಸಂರಕ್ಷಣೆ ಇಲ್ಲ.",
      "ನಿರಂತರ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕದ ಅಗತ್ಯತೆ; ಗ್ರಾಮೀಣ ಪ್ರದೇಶಗಳಲ್ಲಿ ವಿಫಲವಾಗುತ್ತದೆ.",
      "ಯಂತ್ರ ಕಲಿಕೆ ಮೌಲ್ಯಮಾಪನವಿಲ್ಲದ ಮೂಲ ಅಂಕಗಳ ಗಣಕ."
    ],
    proposedBadge: "ಪ್ರಸ್ತಾವಿತ ಸಂಶೋಧನಾ ವಾಸ್ತುಶಿಲ್ಪ",
    proposedStatus: "ಸಿದ್ಧಪಡಿಸಿ ಪರೀಕ್ಷಿಸಲಾಗಿದೆ",
    proposedPoints: [
      {
        bold: "ಹೈಬ್ರಿಡ್ ML & DKT (LSTM + SAKT):",
        text: "ನೈಜ ಸಮಯದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಯ ವಿಷಯ ಗ್ರಹಿಕೆ ಅಂದಾಜು (95% Precision@3)."
      },
      {
        bold: "RAG ಸೋಕ್ರಟಿಕ್ AI ಬೋಧಕ:",
        text: "ಗ್ರಾಮೀಣ ಪಠ್ಯಕ್ರಮ, ಹಂತ-ಹಂತದ ಸುಳಿವುಗಳು ಮತ್ತು ಕೃಷಿ ಉಪಮೆಗಳೊಂದಿಗೆ ನಿಖರ ವಿವರಣೆ."
      },
      {
        bold: "೫ ಭಾರತೀಯ ಭಾಷೆಗಳು:",
        text: "ಕನ್ನಡ, ಹಿಂದಿ, ತಮಿಳು, ತೆಲುಗು ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ತಾಂತ್ರಿಕ ಪದಕೋಶ ಸಂರಕ್ಷಣೆ."
      },
      {
        bold: "೧೦೦% ಆಫ್‌ಲೈನ್ PWA:",
        text: "ಇಂಡೆಕ್ಸ್ಡ್ ಡಿಬಿ ಸ್ಥಳೀಯ ರಸಪ್ರಶ್ನೆ ಸಂಗ್ರಹ ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಸಿಂಕ್ರೊನೈಸೇಶನ್."
      },
      {
        bold: "ಶಿಕ್ಷಕರ ವಿಶ್ಲೇಷಣಾ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್:",
        text: "ವಿಷಯವಾರು ಗ್ರಹಿಕೆ ಹೀಟ್‌ಮ್ಯಾಪ್, ಕಷ್ಟದ ವಿಷಯಗಳ ಎಚ್ಚರಿಕೆ ಮತ್ತು CSV ವರದಿಗಳು."
      }
    ],
    pillars: {
      dktTitle: "ಡೀಪ್ ನಾಲೆಡ್ಜ್ ಟ್ರೇಸಿಂಗ್",
      dktDesc: "ಪೈಟಾರ್ಚ್ LSTM ಮತ್ತು ಅಟೆನ್ಷನ್ ನೆಟ್‌ವರ್ಕ್‌ಗಳ ಮೂಲಕ ಗ್ರಾಮೀಣ ಪಠ್ಯಕ್ರಮದ ಕಲಿಕಾ ಪ್ರಗತಿ ವಿಶ್ಲೇಷಣೆ.",
      tutorTitle: "ಸೋಕ್ರಟಿಕ್ RAG ಬೋಧಕ",
      tutorDesc: "ನೇರ ಉತ್ತರ ನೀಡದೆ ಹಂತ-ಹಂತದ ಸುಳಿವುಗಳು ಮತ್ತು ನೈಜ ಜೀವನದ ಉದಾಹರಣೆಗಳನ್ನು ನೀಡುವ ಮಾರ್ಗದರ್ಶಿ.",
      langTitle: "೫ ಭಾರತೀಯ ಭಾಷೆಗಳು",
      langDesc: "ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ, ತಮಿಳು ಮತ್ತು ತೆಲುಗಿನಲ್ಲಿ ಗಣಿತ ಮತ್ತು ವಿಜ್ಞಾನ ಪರಿಕಲ್ಪನೆಗಳ ಕಲಿಕೆ.",
      offlineTitle: "೧೦೦% ಆಫ್‌ಲೈನ್ PWA",
      offlineDesc: "ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದಿದ್ದರೂ ತಡೆರಹಿತ ಕಲಿಕೆ ಮತ್ತು ಮರಳಿ ಸಂಪರ್ಕ ಬಂದಾಗ ಸ್ವಯಂಚಾಲಿತ ಸಿಂಕ್."
    },
    footer: "ಗ್ರಾಮೀಣ ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಆಧಾರಿತ ಗೇಮಿಫೈಡ್ ಕಲಿಕಾ ವೇದಿಕೆ • ಗ್ರಾಮೀಣ ಶಿಕ್ಷಣ ಉಪಕ್ರಮ"
  },

  en: {
    tagline: "Adaptive Knowledge Tracing & Socratic Tutor",
    backButton: "Back",
    login: "Login",
    logout: "Logout",
    heroTitlePrefix: "AI-Powered Gamified Learning Platform for",
    heroTitleHighlight: "Rural Education",
    heroDescription: "Bridging rural learning gaps through Deep Knowledge Tracing (DKT LSTM), Socratic RAG AI Tutoring, 5 Indic Languages with technical terminology preservation, and 100% Offline-First PWA Synchronization.",
    quickDemoTitle: "🚀 Quick Demo Access (No password required to test)",
    teacherRoleLabel: "Classroom Monitor (Teacher)",
    gradeLabel: "Grade",
    xpLabel: "XP",
    createProfileBtn: "Create New Student Profile",
    offlineHubBtn: "Offline PWA Sync Hub",
    advancementsTitle: "Technological Advancements Over Baseline System",
    advancementsSubtitle: "Comparing the original Play2Learn prototype with this proposed research architecture",
    baselineBadge: "Baseline System (Play2Learn)",
    baselinePoints: [
      "Static quiz questions without sequential knowledge tracing.",
      "Raw Gemini chatbot prone to academic hallucination and direct answer revelation.",
      "Monolingual English only; no technical term preservation.",
      "Requires constant internet connectivity; fails in remote rural hamlets.",
      "Basic XP counter without validated machine learning performance evaluations."
    ],
    proposedBadge: "Proposed Research Architecture",
    proposedStatus: "Engineered & Tested",
    proposedPoints: [
      {
        bold: "Hybrid ML & DKT (LSTM + SAKT):",
        text: "Real-time student mastery estimation with 95% Precision@3."
      },
      {
        bold: "RAG Socratic AI Tutor:",
        text: "Grounded on rural curriculum chunks with step-by-step hints and farming analogies."
      },
      {
        bold: "5 Indic Languages:",
        text: "Kannada, Hindi, Tamil, Telugu, and English with bilingual glossary preservation."
      },
      {
        bold: "100% Offline PWA:",
        text: "IndexedDB local quiz caching + conflict-free batch synchronization."
      },
      {
        bold: "Teacher Analytics Suite:",
        text: "Topic mastery heatmaps, weak-topic alerting, and downloadable CSV reports."
      }
    ],
    pillars: {
      dktTitle: "Deep Knowledge Tracing",
      dktDesc: "PyTorch LSTM & Attention networks modeling latent cognitive mastery across 14 rural curriculum topics.",
      tutorTitle: "RAG Socratic AI Tutor",
      tutorDesc: "Retrieval-Augmented Generation offering step-by-step guidance and farming analogies without hallucination.",
      langTitle: "5 Indic Languages",
      langDesc: "Supports Kannada, English, Hindi, Tamil, and Telugu while preserving scientific and mathematical terminology.",
      offlineTitle: "Offline-First PWA",
      offlineDesc: "Service Worker & IndexedDB engine enabling uninterrupted learning and auto-sync when connectivity returns.",
    },
    footer: "AI-Powered Gamified Learning Platform for Rural Education • Rural Education Initiative"
  },

  hi: {
    tagline: "अनुकूली ज्ञान अनुरेખण और सुकराती शिक्षक",
    backButton: "पीछे",
    login: "लॉग इन",
    logout: "लॉग आउट",
    heroTitlePrefix: "ग्रामीण शिक्षा के लिए एआई-संचालित गेमिफाइड शिक्षण मंच -",
    heroTitleHighlight: "ग्रामीण शिक्षा",
    heroDescription: "डीप नॉलेज ट्रेसिंग (DKT LSTM), सुकराती RAG AI ट्यूटरिंग, तकनीकी शब्दावली संरक्षण के साथ 5 भारतीय भाषाओं और 100% ऑफलाइन PWA सिंक्रोनाइज़ेशन के माध्यम से ग्रामीण शिक्षा की खाई को पाटना।",
    quickDemoTitle: "🚀 त्वरित डेमो पहुंच (परीक्षण के लिए किसी पासवर्ड की आवश्यकता नहीं)",
    teacherRoleLabel: "कक्षा मॉनिटर (शिक्षक)",
    gradeLabel: "कक्षा",
    xpLabel: "XP अंक",
    createProfileBtn: "नया छात्र प्रोफाइल बनाएं",
    offlineHubBtn: "ऑफलाइन PWA सिंक हब",
    advancementsTitle: "मूल प्रणाली पर उन्नत तकनीकी प्रगति",
    advancementsSubtitle: "मूल Play2Learn प्रोटोटाइप की इस प्रस्तावित शोध वास्तुकला से तुलना",
    baselineBadge: "मूल प्रणाली (Play2Learn)",
    baselinePoints: [
      "अनुक्रमिक ज्ञान अनुरेખण के बिना स्थिर प्रश्नोत्तरी प्रश्न।",
      "अकादमिक भ्रम और सीधे उत्तर प्रकट करने वाला कच्चा जेमिनी चैटबॉट।",
      "केवल एकभाषी अंग्रेजी; कोई स्थानीय तकनीकी शब्दावली संरक्षण नहीं।",
      "लगातार इंटरनेट कनेक्टिविटी की आवश्यकता; दूरदराज के गांवों में विफल।",
      "सत्यापित मशीन लर्निंग मूल्यांकन के बिना बुनियादी स्कोर काउंटर।"
    ],
    proposedBadge: "प्रस्तावित अनुसंधान वास्तुकला",
    proposedStatus: "निर्मित और परीक्षित",
    proposedPoints: [
      {
        bold: "हाइब्रिड ML और DKT (LSTM + SAKT):",
        text: "95% Precision@3 के साथ रीयल-टाइम छात्र दक्षता अनुमान।"
      },
      {
        bold: "RAG सुकराती AI शिक्षक:",
        text: "ग्रामीण पाठ्यक्रम, चरण-दर-चरण संकेत और कृषि उपमाओं के साथ सटीक मार्गदर्शन।"
      },
      {
        bold: "५ भारतीय भाषाएं:",
        text: "कन्नड़, हिंदी, तमिल, तेलुगु और अंग्रेजी में तकनीकी शब्दावली संरक्षण।"
      },
      {
        bold: "१००% ऑफलाइन PWA:",
        text: "IndexedDB स्थानीय प्रश्नोत्तरी कैशिंग और स्वचालित सिंक।"
      },
      {
        bold: "शिक्षक एनालिटिक्स सूट:",
        text: "विषय दक्षता हीटमैप, कमजोर विषय अलर्ट और डाउनलोड करने योग्य रिपोर्ट।"
      }
    ],
    pillars: {
      dktTitle: "डीप नॉलेज ट्रेसिंग",
      dktDesc: "PyTorch LSTM और अटेंशन नेटवर्क के माध्यम से छात्र संज्ञानात्मक दक्षता का सटीक मॉडलिंग।",
      tutorTitle: "सुकराती RAG एआई शिक्षक",
      tutorDesc: "सीधे उत्तर देने के बजाय चरण-दर-चरण संकेत और व्यावहारिक उदाहरण प्रदान करने वाला ट्यूटर।",
      langTitle: "५ भारतीय भाषाएं",
      langDesc: "कन्नड़, अंग्रेजी, हिंदी, तमिल और तेलुगु में गणित और विज्ञान की तकनीकी अवधारणाएं।",
      offlineTitle: "१००% ऑफलाइन PWA",
      offlineDesc: "बिना इंटरनेट के भी निर्बाध अध्ययन और कनेक्टिविटी लौटने पर स्वतः डेटा सिंक्रनाइज़ेशन।"
    },
    footer: "ग्रामीण शिक्षा के लिए एआई-संचालित गेमिफाइड शिक्षण मंच • ग्रामीण शिक्षा पहल"
  },

  ta: {
    tagline: "தகவமைப்பு அறிவு கண்காணிப்பு & சாக்ரடீஸ் ஆசிரியர்",
    backButton: "பின்செல்",
    login: "உள்நுழைக",
    logout: "வெளியேறு",
    heroTitlePrefix: "கிராமப்புற கல்விக்கான AI இயங்கும் விளையாட்டு வழி கற்றல் தளம் -",
    heroTitleHighlight: "கிராமப்புற கல்வி",
    heroDescription: "ஆழமான அறிவு கண்டறிதல் (DKT LSTM), சாக்ரடீஸ் RAG AI கற்பித்தல், அறிவியல் சொற்களஞ்சியத்துடன் கூடிய 5 இந்திய மொழிகள் மற்றும் 100% ஆஃப்லைன் PWA மூலம் கிராமப்புற கல்வி இடைவெளியை நீக்குதல்.",
    quickDemoTitle: "🚀 விரைவு டெமோ அணுகல் (கடவுச்சொல் தேவையில்லை)",
    teacherRoleLabel: "வகுப்பறை கண்காணிப்பாளர் (ஆசிரியர்)",
    gradeLabel: "வகுப்பு",
    xpLabel: "XP புள்ளிகள்",
    createProfileBtn: "புதிய மாணவர் சுயவிவரத்தை உருவாக்கவும்",
    offlineHubBtn: "ஆஃப்லைன் PWA ஒத்திசைவு மையம்",
    advancementsTitle: "அடிப்படை அமைப்பை விட தொழில்நுட்ப முன்னேற்றங்கள்",
    advancementsSubtitle: "அசல் Play2Learn மாதிரியை இந்த முன்மொழியப்பட்ட தொழில்நுட்பத்துடன் ஒப்பிடுதல்",
    baselineBadge: "அடிப்படை அமைப்பு (Play2Learn)",
    baselinePoints: [
      "தொடர் அறிவு கண்காணிப்பு இல்லாத நிலையான வினாடி வினாக்கள்.",
      "தவறான தகவல்கள் மற்றும் நேரடி விடைகளை வெளிப்படுத்தும் பொதுவான ஜெமினி சாட்பாட்.",
      "ஆங்கில மொழி மட்டுமே; அறிவியல் மற்றும் தொழில்நுட்பச் சொற்கள் பாதுகாப்பு இல்லை.",
      "தொடர்ச்சியான இணையம் தேவை; தொலைதூர கிராமப்புறங்களில் இயங்காது.",
      "சரிபார்க்கப்பட்ட இயந்திர கற்றல் மதிப்பீடு இல்லாத அடிப்படை புள்ளி கவுண்டர்."
    ],
    proposedBadge: "முன்மொழியப்பட்ட ஆராய்ச்சி அமைப்பு",
    proposedStatus: "உருவாக்கப்பட்டு சோதிக்கப்பட்டது",
    proposedPoints: [
      {
        bold: "ஹைப்ரிட் ML & DKT (LSTM + SAKT):",
        text: "நிகழ்நேர மாணவர் பாட தேர்ச்சி கணிப்பு (95% Precision@3)."
      },
      {
        bold: "RAG சாக்ரடீஸ் AI ஆசிரியர்:",
        text: "கிராமப்புற பாடத்திட்டம், படிப்படியான குறிப்புகள் மற்றும் விவசாய உதாரணங்களுடன் வழிகாட்டுதல்."
      },
      {
        bold: "5 இந்திய மொழிகள்:",
        text: "கன்னடம், இந்தி, தமிழ், தெலுங்கு மற்றும் ஆங்கிலத்தில் இருமொழி கலைச்சொல் பாதுகாப்பு."
      },
      {
        bold: "100% ஆஃப்லைன் PWA:",
        text: "IndexedDB உள்ளூர் வினாடி வினா சேமிப்பு மற்றும் முரண்பாடற்ற ஒத்திசைவு."
      },
      {
        bold: "ஆசிரியர் பகுப்பாய்வு பலகை:",
        text: "பாட தேர்ச்சி வெப்ப வரைபடங்கள், பலவீன எச்சரிக்கைகள் மற்றும் பதிவிறக்க அறிக்கைகள்."
      }
    ],
    pillars: {
      dktTitle: "ஆழமான அறிவு கண்காணிப்பு",
      dktDesc: "PyTorch LSTM மற்றும் கவன நெட்வொர்க்குகள் மூலம் மாணவர் புரிதலை துல்லியமாக அளவிடுதல்.",
      tutorTitle: "சாக்ரடீஸ் RAG AI ஆசிரியர்",
      tutorDesc: "நேரடி விடையை கூறாமல், சிந்தனையைத் தூண்டும் குறிப்புகளையும் உதாரணங்களையும் வழங்கும் வழிகாட்டி.",
      langTitle: "5 இந்திய மொழிகள்",
      langDesc: "கன்னடம், ஆங்கிலம், இந்தி, தமிழ் மற்றும் தெலுங்கில் கணிதம் மற்றும் அறிவியல் கற்றல்.",
      offlineTitle: "100% ஆஃப்லைன் PWA",
      offlineDesc: "இணையம் இல்லாதபோதும் தடையற்ற கற்றல் மற்றும் இணைப்பு திரும்பும்போது தானியங்கி ஒத்திசைவு."
    },
    footer: "கிராமப்புற கல்விக்கான AI இயங்கும் விளையாட்டு வழி கற்றல் தளம் • கிராமப்புற கல்வி முன்முயற்சி"
  },

  te: {
    tagline: "అడాప్టివ్ నాలెడ్జ్ ట్రేసింగ్ & సోక్రటిక్ ట్యూటర్",
    backButton: "వెనుకకు",
    login: "లాగిన్",
    logout: "లాగ్ అవుట్",
    heroTitlePrefix: "గ్రామీణ విద్య కోసం AI-ఆధారిత గేమిఫైడ్ లెర్నింగ్ ప్లాట్‌ఫారమ్ -",
    heroTitleHighlight: "గ్రామీణ విద్య",
    heroDescription: "డీప్ నాలెడ్జ్ ట్రేసింగ్ (DKT LSTM), సోక్రటిక్ RAG AI ట్యూటరింగ్, సాంకేతిక పదజాలంతో 5 భారతీయ భాషలు మరియు 100% ఆఫ్‌లైన్ PWA సింక్ ద్వారా గ్రామీణ విద్యార్థుల సాధికారత.",
    quickDemoTitle: "🚀 శీఘ్ర డెమో యాక్సెస్ (పాస్‌వర్డ్ అవసరం లేదు)",
    teacherRoleLabel: "తరగతి మానిటర్ (ఉపాధ్యాయుడు)",
    gradeLabel: "గ్రేడ్",
    xpLabel: "XP పాయింట్లు",
    createProfileBtn: "కొత్త విద్యార్థి ప్రొఫైల్‌ను సృష్టించండి",
    offlineHubBtn: "ఆఫ్‌లైన్ PWA సింక్ హబ్",
    advancementsTitle: "బేస్‌లైన్ సిస్టమ్‌పై సాంకేతిక పురోగతులు",
    advancementsSubtitle: "అసలు Play2Learn నమూనాతో ఈ ప్రతిపాదిత పరిశోధన నిర్మాణాన్ని పోల్చడం",
    baselineBadge: "బేస్‌లైన్ సిస్టమ్ (Play2Learn)",
    baselinePoints: [
      "వరుస నాలెడ్జ్ ట్రేసింగ్ లేని స్థిరమైన క్విజ్ ప్రశ్నలు.",
      "ప్రత్యక్ష సమాధానాలను వెల్లడించే సాధారణ జెమిని చాట్‌బాట్.",
      "కేవలం ఇంగ్లీష్ భాష మాత్రమే; ఎలాంటి స్థానిక సాంకేతిక పదజాలం లేదు.",
      "నిరంతర ఇంటర్నెట్ కనెక్షన్ అవసరం; మారుమూల గ్రామాల్లో విఫలమవుతుంది.",
      "మెషిన్ లెర్నింగ్ మూల్యాంకనం లేని ప్రాథమిక పాయింట్ల కౌంటర్."
    ],
    proposedBadge: "ప్రతిపాదిత పరిశోధన ఆర్కిటెక్చర్",
    proposedStatus: "రూపొందించబడింది & పరీక్షించబడింది",
    proposedPoints: [
      {
        bold: "హైబ్రిడ్ ML & DKT (LSTM + SAKT):",
        text: "రియల్ టైమ్ విద్యార్థి నైపుణ్య అంచనా (95% Precision@3)."
      },
      {
        bold: "RAG సోక్రటిక్ AI ట్యూటర్:",
        text: "గ్రామీణ పాఠ్యాంశాలు, దశల వారీ ఆధారాలు మరియు వ్యవసాయ ఉపమానాలతో ఖచ్చితమైన మార్గదర్శకత్వం."
      },
      {
        bold: "5 భారతీయ భాషలు:",
        text: "కన్నడ, హిందీ, తమిళం, తెలుగు మరియు ఆంగ్లంలో సాంకేతిక పదజాల పరిరక్షణ."
      },
      {
        bold: "100% ఆఫ్‌లైన్ PWA:",
        text: "IndexedDB స్థానిక క్విజ్ నిల్వ మరియు ఆటోమేటిక్ సింక్రొనైజేషన్."
      },
      {
        bold: "ఉపాధ్యాయుల విశ్లేషణ డాష్‌బోర్డ్:",
        text: "విషయాల వారీ నైపుణ్య హీట్‌మ్యాప్, బలహీన అంశాల హెచ్చరికలు మరియు CSV నివేదికలు."
      }
    ],
    pillars: {
      dktTitle: "డీప్ నాలెಡ್జ్ ట్రేసింగ్",
      dktDesc: "PyTorch LSTM మరియు అటెన్షన్ నెట్‌వర్క్‌ల ద్వారా విద్యార్థి అవగాహన స్థాయిలను అంచనా వేయడం.",
      tutorTitle: "సోక్రటిక్ RAG AI ట్యూటర్",
      tutorDesc: "ప్రత్యక్ష సమాధానాలు ఇవ్వకుండా దశలవారీ ఆధారాలు మరియు వ్యవసాయ సారూప్యతలతో మార్గదర్శకత్వం.",
      langTitle: "5 భారతీయ భాషలు",
      langDesc: "కన్నడ, ఇంగ్లీష్, హిందీ, తమిళం మరియు తెలుగులో గణితం మరియు సైన్స్ భావనల అభ్యాసం.",
      offlineTitle: "100% ఆఫ్‌లైన్ PWA",
      offlineDesc: "ఇంటర్నెట్ లేకపోయినా నిరంతర అభ్యాసం మరియు నెట్‌వర్క్ రాగానే ఆటోమేటిక్ సింక్."
    },
    footer: "గ్రామీణ విద్య కోసం AI-ఆధారిత గేమిఫైడ్ లెర్నింగ్ ప్లాట్‌ఫారమ్ • గ్రామీణ విద్య చొరవ"
  }
};
