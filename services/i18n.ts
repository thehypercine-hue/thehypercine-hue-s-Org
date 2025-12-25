
import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppLanguage } from '../types';

export const languages = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
];

export const translations: Record<AppLanguage, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.analyze': 'Analyze',
    'nav.calc': 'Calc',
    'nav.profile': 'Profile',
    'dash.welcome': 'Hello',
    'dash.ready': 'Ready to find your next winning trade?',
    'dash.accuracy': 'Accuracy',
    'dash.risk': 'Risk Score',
    'dash.history': 'Recent History',
    'dash.analyze_btn': 'Analyze New Chart',
    'analyze.title': 'AI Analysis',
    'analyze.subtitle': 'Upload a screenshot of your chart to get started.',
    'analyze.tap': 'Tap to upload chart',
    'analyze.btn': 'Analyze Chart',
    'settings.title': 'Settings',
    'settings.language': 'Language',
    'settings.lang_desc': 'Choose your preferred language',
    'settings.profile': 'Profile Information',
    'settings.trading': 'Trading Experience',
    'settings.account': 'Account & Billing',
    'settings.app': 'Application',
    'profile.title': 'Profile',
    'profile.completion': 'Profile Completion',
    'profile.upgrade': 'Upgrade to Pro',
    'common.save': 'Save Changes',
    'common.cancel': 'Cancel',
    'common.apply': 'Apply Language',
    'common.success': 'Updated successfully'
  },
  hi: {
    'nav.home': 'होम',
    'nav.analyze': 'विश्लेषण',
    'nav.calc': 'कैलक',
    'nav.profile': 'प्रोफाइल',
    'dash.welcome': 'नमस्ते',
    'dash.ready': 'क्या आप अपना अगला जीतने वाला ट्रेड खोजने के लिए तैयार हैं?',
    'dash.accuracy': 'शुद्धता',
    'dash.risk': 'जोखिम स्कोर',
    'dash.history': 'हाल का इतिहास',
    'dash.analyze_btn': 'नया चार्ट विश्लेषण करें',
    'analyze.title': 'AI विश्लेषण',
    'analyze.subtitle': 'शुरू करने के लिए अपने चार्ट का स्क्रीनशॉट अपलोड करें।',
    'analyze.tap': 'चार्ट अपलोड करने के लिए टैప్ करें',
    'analyze.btn': 'चार्ट का विश्लेषण करें',
    'settings.title': 'सेटिंग्स',
    'settings.language': 'भाषा',
    'settings.lang_desc': 'अपनी पसंदीदा भाषा चुनें',
    'settings.profile': 'प्रोफ़ाइल जानकारी',
    'settings.trading': 'ट्रेडिंग अनुभव',
    'settings.account': 'खाता और बिलिंग',
    'settings.app': 'एप्लीकेशन',
    'profile.title': 'प्रोफाइल',
    'profile.completion': 'प्रोफ़ाइल पूर्णता',
    'profile.upgrade': 'प्रो में अपग्रेड करें',
    'common.save': 'परिवर्तन सहेजें',
    'common.cancel': 'रद्द करें',
    'common.apply': 'भाषा लागू करें',
    'common.success': 'सफलतापूर्वक अपडेट किया गया'
  },
  kn: {
    'nav.home': 'ಮುಖಪುಟ',
    'nav.analyze': 'ವಿಶ್ಲೇಷಣೆ',
    'nav.calc': 'ಲೆಕ್ಕಾಚಾರ',
    'nav.profile': 'ಪ್ರೊಫೈಲ್',
    'dash.welcome': 'ನಮಸ್ಕಾರ',
    'dash.ready': 'ನಿಮ್ಮ ಮುಂದಿನ ಗೆಲುವಿನ ವ್ಯಾಪಾರವನ್ನು ಹುಡುಕಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
    'dash.accuracy': 'ನಿಖರತೆ',
    'dash.risk': 'ಅಪಾಯದ ಅಂಕ',
    'dash.history': 'ಇತ್ತೀಚಿನ ಇತಿಹಾಸ',
    'dash.analyze_btn': 'ಹೊಸ ಚಾರ್ಟ್ ವಿಶ್ಲೇಷಿಸಿ',
    'analyze.title': 'AI ವಿಶ್ಲೇಷಣೆ',
    'analyze.subtitle': 'ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ಚಾರ್ಟ್‌ನ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    'analyze.tap': 'ಚಾರ್ಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ',
    'analyze.btn': 'ಚಾರ್ಟ್ ವಿಶ್ಲೇಷಿಸಿ',
    'settings.title': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    'settings.language': 'ಭಾಷೆ',
    'settings.lang_desc': 'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    'settings.profile': 'ಪ್ರೊಫೈಲ್ ಮಾಹಿತಿ',
    'settings.trading': 'ವ್ಯಾಪಾರ ಅನುಭವ',
    'settings.account': 'ಖಾತೆ ಮತ್ತು ಬಿಲ್ಲಿಂಗ್',
    'settings.app': 'ಅಪ್ಲಿಕೇಶನ್',
    'profile.title': 'ಪ್ರೊಫೈಲ್',
    'profile.completion': 'ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸುವಿಕೆ',
    'profile.upgrade': 'ಪ್ರೊಗೆ ಅಪ್‌ಗ್ರೇಡ್ ಮಾಡಿ',
    'common.save': 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
    'common.cancel': 'ರದ್ದುಮಾಡಿ',
    'common.apply': 'ಭಾಷೆಯನ್ನು ಅನ್ವയಿಸಿ',
    'common.success': 'ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ'
  },
  ta: {
    'nav.home': 'முகப்பு',
    'nav.analyze': 'பகுப்பாய்வு',
    'nav.calc': 'கணக்கீடு',
    'nav.profile': 'சுயவிவரம்',
    'dash.welcome': 'வணக்கம்',
    'dash.ready': 'உங்கள் அடுத்த வெற்றிகரமான வர்த்தகத்தைக் கண்டறியத் தயாரா?',
    'dash.accuracy': 'துல்லியம்',
    'dash.risk': 'அபாய மதிப்பெண்',
    'dash.history': 'சமீபத்திய வரலாறு',
    'dash.analyze_btn': 'புதிய விளக்கப்படத்தை பகுப்பாய்வு செய்',
    'analyze.title': 'AI பகுப்பாய்வு',
    'analyze.subtitle': 'தொடங்குவதற்கு உங்கள் விளக்கப்படத்தின் ஸ்கிரீன்ஷாட்டைப் பதிவேற்றவும்.',
    'analyze.tap': 'விளக்கப்படத்தைப் பதிவேற்ற தட்டவும்',
    'analyze.btn': 'விளக்கப்படத்தை பகுப்பாய்வு செய்',
    'settings.title': 'அமைப்புகள்',
    'settings.language': 'மொழி',
    'settings.lang_desc': 'உங்களுக்கு விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்',
    'settings.profile': 'சுயவிவரத் தகவல்',
    'settings.trading': 'வர்த்தக அனுபவம்',
    'settings.account': 'கணக்கு மற்றும் பில்லிங்',
    'settings.app': 'விண்ணப்பம்',
    'profile.title': 'சுயவிவரம்',
    'profile.completion': 'சுயவிவர நிறைவு',
    'profile.upgrade': 'புரோவுக்கு மேம்படுத்தவும்',
    'common.save': 'மாற்றங்களைச் சேமிக்கவும்',
    'common.cancel': 'ரத்துசெய்',
    'common.apply': 'மொழியைப் பயன்படுத்து',
    'common.success': 'வெற்றிகரமாக புதுப்பிக்கப்பட்டது'
  },
  te: {
    'nav.home': 'హోమ్',
    'nav.analyze': 'విశ్లేషణ',
    'nav.calc': 'క్యాల్క్',
    'nav.profile': 'ప్రొఫైల్',
    'dash.welcome': 'నమస్కారం',
    'dash.ready': 'మీ తదుపరి గెలుపు ట్రేడ్‌ను కనుగొనడానికి సిద్ధంగా ఉన్నారా?',
    'dash.accuracy': 'ఖచ్చితత్వం',
    'dash.risk': 'రిస్క్ స్కోర్',
    'dash.history': 'ఇటీవలి చరిత్ర',
    'dash.analyze_btn': 'కొత్త చార్టును విశ్లేషించండి',
    'analyze.title': 'AI విశ్లేషణ',
    'analyze.subtitle': 'ప్రారంభించడానికి మీ చార్ట్ స్క్రీన్‌షాట్‌ను అప్‌లోడ్ చేయండి.',
    'analyze.tap': 'చార్టును అప్‌లోడ్ చేయడానికి ట్యాప్ చేయండి',
    'analyze.btn': 'చార్టును విశ్లేషించండి',
    'settings.title': 'సెట్టింగ్స్',
    'settings.language': 'భాష',
    'settings.lang_desc': 'మీకు ఇష్టమైన భాషను ఎంచుకోండి',
    'settings.profile': 'ప్రొఫైల్ సమాచారం',
    'settings.trading': 'ట్రేడింగ్ అనుభవం',
    'settings.account': 'ఖాతా మరియు బిల్లింగ్',
    'settings.app': 'అప్లికేషన్',
    'profile.title': 'ప్రొఫైల్',
    'profile.completion': 'ప్రొఫైల్ పూర్తి చేయడం',
    'profile.upgrade': 'ప్రో కి అప్‌గ్రేడ్ అవ్వండి',
    'common.save': 'మార్పులను సేవ్ చేయండి',
    'common.cancel': 'రద్దు చేయి',
    'common.apply': 'భాషను వర్తింపజేయండి',
    'common.success': 'విజయవంతంగా అప్‌డేట్ చేయబడింది'
  },
  ml: {
    'nav.home': 'ഹോം',
    'nav.analyze': 'വിശകലനം',
    'nav.calc': 'കാൽക്കുലേറ്റർ',
    'nav.profile': 'പ്രൊഫൈൽ',
    'dash.welcome': 'നമസ്കാരം',
    'dash.ready': 'നിങ്ങളുടെ അടുത്ത വിജയകരമായ ട്രേഡ് കണ്ടെത്താൻ തയ്യാറാണോ?',
    'dash.accuracy': 'കൃത്യത',
    'dash.risk': 'റിസ്ക് സ്കോർ',
    'dash.history': 'സമീപകാല ചരിത്രം',
    'dash.analyze_btn': 'പുതിയ ചാർട്ട് വിശകലനം ചെയ്യുക',
    'analyze.title': 'AI വിശകലനം',
    'analyze.subtitle': 'ആരംഭിക്കുന്നതിന് നിങ്ങളുടെ ചാർട്ടിന്റെ സ്ക്രീൻഷോട്ട് അപ്‌ലോഡ് ചെയ്യുക.',
    'analyze.tap': 'ചാർട്ട് അപ്‌ലോഡ് ചെയ്യാൻ ടാപ്പ് ചെയ്യുക',
    'analyze.btn': 'ചാർട്ട് വിശകലനം ചെയ്യുക',
    'settings.title': 'ക്രമീകരണങ്ങൾ',
    'settings.language': 'ഭാഷ',
    'settings.lang_desc': 'നിങ്ങളുടെ ഇഷ്ടപ്പെട്ട ഭാഷ തിരഞ്ഞെടുക്കുക',
    'settings.profile': 'പ്രൊഫൈൽ വിവരങ്ങൾ',
    'settings.trading': 'ട്രേഡിംഗ് അനുഭവം',
    'settings.account': 'അക്കൗണ്ടും ബില്ലിംഗും',
    'settings.app': 'അപ്ലിക്കേഷൻ',
    'profile.title': 'പ്രൊഫൈൽ',
    'profile.completion': 'പ്രൊഫൈൽ പൂർത്തീകരണം',
    'profile.upgrade': 'പ്രോയിലേക്ക് അപ്‌ഗ്രേഡ് ചെയ്യുക',
    'common.save': 'മാറ്റങ്ങൾ സംരക്ഷിക്കുക',
    'common.cancel': 'റദ്ദാക്കുക',
    'common.apply': 'ഭാഷ പ്രയോഗിക്കുക',
    'common.success': 'വിജയകരമായി പുതുക്കി'
  }
};

interface LanguageContextType {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Fix: Use React.createElement instead of JSX to fix compilation errors in a pure TypeScript (.ts) file.
export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    return (localStorage.getItem('mkiq_language') as AppLanguage) || 'en';
  });

  const setLanguage = (lang: AppLanguage) => {
    setLanguageState(lang);
    localStorage.setItem('mkiq_language', lang);
    
    // Sync to mock user preferences
    const userStr = localStorage.getItem('mkiq_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      if (user.preferences) {
        user.preferences.preferredLanguage = lang;
        localStorage.setItem('mkiq_user', JSON.stringify(user));
      }
    }
  };

  const t = (key: string) => {
    return translations[language][key] || translations['en'][key] || key;
  };

  // Fix: Replaced JSX syntax with React.createElement to prevent syntax errors in .ts file.
  return React.createElement(
    LanguageContext.Provider,
    { value: { language, setLanguage, t } },
    children
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};
