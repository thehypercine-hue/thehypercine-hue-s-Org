
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Settings, User, CreditCard, Bell, Trash2, Landmark, ShieldCheck, Palette, Globe, Lock } from 'lucide-react';
import { useTranslation, languages } from '../../services/i18n';
import { securityService } from '../../services/security';

const SettingsMain: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const appLockSettings = securityService.getSettings();

  useEffect(() => {
    setIsDarkMode(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('mkiq_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('mkiq_theme', 'light');
    }
  };

  const currentLangLabel = languages.find(l => l.code === language)?.label || 'English';

  const sections = [
    {
      title: t('settings.profile'),
      items: [
        { icon: <User className="w-5 h-5 text-indigo-500" />, label: 'Edit Profile', desc: 'Avatar, Name, and Email', path: '/settings/profile' },
        { icon: <Landmark className="w-5 h-5 text-emerald-500" />, label: 'Bank Details', desc: 'Rewards and payout setup', path: '/settings/bank-details' },
      ]
    },
    {
      title: 'Security',
      items: [
        { 
          icon: <Lock className="w-5 h-5 text-purple-500" />, 
          label: 'App Lock', 
          desc: 'Privacy & Security settings', 
          path: '/settings/app-lock',
          value: appLockSettings.enabled ? 'Active' : 'Off'
        },
      ]
    },
    {
      title: t('settings.trading'),
      items: [
        { icon: <Settings className="w-5 h-5 text-blue-500" />, label: 'Preferences', desc: 'Strategy, Style, and Indicators', path: '/settings/preferences' },
      ]
    },
    {
      title: t('settings.account'),
      items: [
        { icon: <CreditCard className="w-5 h-5 text-green-500" />, label: 'Subscription', desc: 'Plan status and billing cycle', path: '/settings/subscription' },
      ]
    },
    {
      title: t('settings.app'),
      items: [
        { icon: <Bell className="w-5 h-5 text-orange-500" />, label: 'Notifications', desc: 'Alerts and push settings', path: '/settings/notifications' },
        { 
          icon: <Globe className="w-5 h-5 text-purple-500" />, 
          label: t('settings.language'), 
          desc: t('settings.lang_desc'), 
          path: '/settings/language',
          value: currentLangLabel
        },
        { 
          icon: <Palette className="w-5 h-5 text-indigo-500" />, 
          label: 'Appearance', 
          desc: 'Toggle Dark / Light mode', 
          path: 'toggle',
          action: toggleTheme,
          value: isDarkMode ? 'Dark' : 'Light'
        },
      ]
    },
    {
      title: 'Danger Zone',
      items: [
        { icon: <Trash2 className="w-5 h-5 text-red-500" />, label: 'Delete Account', desc: 'Permanently remove all your data', path: '/settings/delete-account' },
      ]
    }
  ];

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 dark:bg-gray-900">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-90 cursor-pointer">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('settings.title')}</h1>
      </header>

      <div className="space-y-8 pb-12">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-3">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">{section.title}</h2>
            <div className="space-y-2">
              {section.items.map((item, i) => (
                <div 
                  key={i} 
                  onClick={() => {
                    if (item.path === 'toggle' && item.action) {
                      item.action();
                    } else if (item.path !== '#') {
                      navigate(item.path);
                    }
                  }}
                  className={`flex items-center justify-between p-5 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm transition-all active:scale-[0.98] ${item.path !== '#' ? 'cursor-pointer hover:border-purple-100 dark:hover:border-purple-900' : 'opacity-60 cursor-not-allowed'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-gray-50 dark:bg-gray-700 rounded-xl">
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-bold text-gray-700 dark:text-gray-200">{item.label}</p>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">{item.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.value && <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">{item.value}</span>}
                    <ChevronLeft className="w-4 h-4 text-gray-300 dark:text-gray-600 rotate-180" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SettingsMain;
