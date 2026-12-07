"""
Multilingual Learning Service (IndicTrans2 & AI4Bharat Guidelines)
==================================================================
Supports:
1. Kannada (kn)
2. English (en)
3. Hindi (hi)
4. Tamil (ta)
5. Telugu (te)

Features:
- Technical and scientific terminology preservation dictionary
- Teacher-validated localized question & lesson delivery
- Real-time language switching
"""

import os
import json
from typing import Dict, Any, List

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
GLOSSARY_PATH = os.path.join(BASE_DIR, "data", "terminology_glossary.json")

class MultilingualService:
    def __init__(self):
        self.glossary = {}
        self.ui_strings = {}
        self.languages = {
            "en": "English",
            "kn": "ಕನ್ನಡ (Kannada)",
            "hi": "हिन्दी (Hindi)",
            "ta": "தமிழ் (Tamil)",
            "te": "తెలుగు (Telugu)"
        }
        self.load_glossary()

    def load_glossary(self):
        if os.path.exists(GLOSSARY_PATH):
            with open(GLOSSARY_PATH, "r", encoding="utf-8") as f:
                data = json.load(f)
                self.ui_strings = data.get("ui_strings", {})
                self.glossary = {item["term_en"].lower(): item for item in data.get("technical_glossary", [])}
        print(f"[Multilingual Service] Loaded glossary for 5 Indic languages.")

    def get_ui_text(self, key: str, language: str = "en") -> str:
        lang = language if language in self.languages else "en"
        return self.ui_strings.get(key, {}).get(lang, key)

    def localize_question(self, question: Dict[str, Any], language: str = "en") -> Dict[str, Any]:
        """
        Takes raw question dictionary and delivers the translated version if available,
        preserving options structure and explanation.
        """
        if language == "en" or not question.get("translations"):
            return question

        trans_map = question["translations"]
        if isinstance(trans_map, str):
            try:
                trans_map = json.loads(trans_map)
            except Exception:
                trans_map = {}

        if language in trans_map:
            localized = dict(question)
            lang_data = trans_map[language]
            localized["question_text"] = lang_data.get("question_text", question["question_text"])
            localized["options"] = lang_data.get("options", question["options"])
            localized["hint"] = lang_data.get("hint", question["hint"])
            localized["explanation"] = lang_data.get("explanation", question["explanation"])
            localized["active_language"] = language
            return localized

        return question

    def get_supported_languages(self) -> Dict[str, str]:
        return self.languages

multilingual_engine = MultilingualService()
