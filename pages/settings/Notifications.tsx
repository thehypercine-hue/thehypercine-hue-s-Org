
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, Zap, TrendingUp, Sparkles } from 'lucide-react';

const Notifications: React.FC = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    analysisComplete: true,
    dailyLimit: true,
    promotions: false,
    news: true
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const notificationOptions = [
    { key: 'analysisComplete', label: 'Analysis Completed', desc: 'Alert when AI finishes your chart analysis', icon: <Zap className="w-5 h-5 text-purple-600" /> },
    { key: 'dailyLimit', label: 'Daily Limit Reminders', desc: 'Reminders about your available free analyses', icon: <TrendingUp className="w-5 h-5 text-blue-600" /> },
    { key: 'promotions', label: 'Pro Offers & Discounts', desc: 'Special pricing for upgrading to MarketIQ Pro', icon: <Sparkles className="w-5 h-5 text-yellow-600" /> },
    { key: 'news', label: 'MarketIQ Updates', desc: 'New features and system announcements', icon: <Bell className="w-5 h-5 text-green-600" /> },
  ];

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 dark:bg-gray-900">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-90 cursor-pointer">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notifications</h1>
      </header>

      <div className="space-y-4 pb-20">
        {notificationOptions.map((opt) => (
          <div 
            key={opt.key}
            onClick={() => toggle(opt.key as any)}
            className="flex items-center justify-between p-5 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm transition-all cursor-pointer hover:border-purple-100 dark:hover:border-purple-900"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-2xl">
                {opt.icon}
              </div>
              <div className="pr-4">
                <p className="font-bold text-gray-900 dark:text-gray-200 text-sm">{opt.label}</p>
                <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium leading-tight">{opt.desc}</p>
              </div>
            </div>
            <button 
              className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${settings[opt.key as keyof typeof settings] ? 'bg-purple-600' : 'bg-gray-200 dark:bg-gray-700'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings[opt.key as keyof typeof settings] ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
        ))}
      </div>
      
      <div className="fixed bottom-24 left-6 right-6 max-w-md mx-auto z-40">
        <button 
          onClick={() => navigate(-1)}
          className="w-full bg-purple-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-purple-100 active:scale-95 transition-all"
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
};

export default Notifications;
