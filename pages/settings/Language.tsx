
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Globe, CheckCircle2, Languages } from 'lucide-react';
import { useTranslation, languages } from '../../services/i18n';
import { AppLanguage } from '../../types';

const LanguageSelection: React.FC = () => {
  const navigate = useNavigate();
  const { language, setLanguage, t } = useTranslation();
  const [selected, setSelected] = useState<AppLanguage>(language);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleApply = () => {
    setLanguage(selected);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      navigate(-1);
    }, 1500);
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 dark:bg-gray-900 min-h-screen pb-24">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-90 cursor-pointer">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('settings.language')}</h1>
          <p className="text-xs text-gray-500 font-medium">{t('settings.lang_desc')}</p>
        </div>
      </header>

      {showSuccess && (
        <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 p-4 rounded-2xl flex items-center gap-3 border border-emerald-100 dark:border-emerald-800 animate-in zoom-in-95 duration-300">
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-sm font-bold uppercase tracking-widest">{t('common.success')}</span>
        </div>
      )}

      <div className="space-y-3">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setSelected(lang.code as AppLanguage)}
            className={`w-full flex items-center justify-between p-5 rounded-3xl border transition-all active:scale-[0.98] ${
              selected === lang.code 
                ? 'bg-purple-50 dark:bg-purple-900/10 border-purple-600 shadow-md' 
                : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700'
            }`}
          >
            <div className="flex items-center gap-4 text-left">
              <div className={`p-2.5 rounded-xl transition-colors ${selected === lang.code ? 'bg-purple-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-400'}`}>
                <Languages className="w-5 h-5" />
              </div>
              <div>
                <p className={`font-bold text-sm ${selected === lang.code ? 'text-purple-600 dark:text-purple-400' : 'text-gray-900 dark:text-white'}`}>
                  {lang.native}
                </p>
                <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest">
                  {lang.label}
                </p>
              </div>
            </div>
            {selected === lang.code && <CheckCircle2 className="w-5 h-5 text-purple-600" />}
          </button>
        ))}
      </div>

      <div className="fixed bottom-24 left-6 right-6 max-w-md mx-auto z-40">
        <button 
          onClick={handleApply}
          className="w-full bg-purple-600 text-white py-5 rounded-2xl font-bold shadow-xl shadow-purple-100 dark:shadow-none active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <Globe className="w-5 h-5" />
          {t('common.apply')}
        </button>
      </div>
    </div>
  );
};

export default LanguageSelection;
