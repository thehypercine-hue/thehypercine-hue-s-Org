
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Lock, 
  Smartphone, 
  Fingerprint, 
  UserSquare2, 
  ShieldCheck, 
  Timer, 
  Unlock as UnlockIcon,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { securityService } from '../../services/security';
import { AppLockSettings, UnlockMethod, AutoLockTimer } from '../../types';

const AppLockPage: React.FC = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<AppLockSettings>(securityService.getSettings());
  const [saveStatus, setSaveStatus] = useState(false);

  const toggleAppLock = () => {
    const newSettings = { ...settings, enabled: !settings.enabled };
    setSettings(newSettings);
    securityService.saveSettings(newSettings);
    triggerSuccess();
  };

  const updateMethod = (method: UnlockMethod) => {
    const newSettings = { ...settings, method };
    setSettings(newSettings);
    securityService.saveSettings(newSettings);
    triggerSuccess();
  };

  const updateTimer = (timer: AutoLockTimer) => {
    const newSettings = { ...settings, timer };
    setSettings(newSettings);
    securityService.saveSettings(newSettings);
    triggerSuccess();
  };

  const triggerSuccess = () => {
    setSaveStatus(true);
    setTimeout(() => setSaveStatus(false), 2000);
  };

  const lockNow = () => {
    securityService.lock();
    navigate('/unlock');
  };

  const timerOptions: { label: string; value: AutoLockTimer }[] = [
    { label: 'Immediate', value: '0' },
    { label: '30s', value: '30' },
    { label: '1m', value: '60' },
    { label: '5m', value: '300' },
  ];

  const methods: { label: string; value: UnlockMethod; icon: React.ReactNode }[] = [
    { label: 'Device PIN', value: 'device', icon: <Smartphone className="w-5 h-5" /> },
    { label: 'Fingerprint', value: 'fingerprint', icon: <Fingerprint className="w-5 h-5" /> },
    { label: 'Face ID', value: 'faceid', icon: <UserSquare2 className="w-5 h-5" /> },
  ];

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 dark:bg-gray-900 min-h-screen pb-24">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-90 cursor-pointer">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">App Lock</h1>
          <p className="text-xs text-gray-500 font-medium">Extra layer of security for your trades</p>
        </div>
      </header>

      {saveStatus && (
        <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 p-4 rounded-2xl flex items-center gap-3 border border-emerald-100 dark:border-emerald-800 animate-in zoom-in-95 duration-300">
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-xs font-bold uppercase tracking-widest">Preferences Updated</span>
        </div>
      )}

      {/* Master Toggle */}
      <div 
        onClick={toggleAppLock}
        className={`p-6 rounded-[2rem] border transition-all cursor-pointer flex items-center justify-between ${settings.enabled ? 'bg-purple-600 border-purple-600 shadow-xl shadow-purple-100' : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700'}`}
      >
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-2xl ${settings.enabled ? 'bg-white/20' : 'bg-gray-100 dark:bg-gray-700'}`}>
            <Lock className={`w-6 h-6 ${settings.enabled ? 'text-white' : 'text-gray-400'}`} />
          </div>
          <div>
            <h3 className={`font-bold ${settings.enabled ? 'text-white' : 'text-gray-900 dark:text-white'}`}>App Lock</h3>
            <p className={`text-[10px] font-bold uppercase tracking-widest ${settings.enabled ? 'text-purple-100' : 'text-gray-400'}`}>
              {settings.enabled ? 'Protection Active' : 'Currently Disabled'}
            </p>
          </div>
        </div>
        <div className={`w-14 h-8 rounded-full relative transition-colors ${settings.enabled ? 'bg-white/30' : 'bg-gray-200 dark:bg-gray-700'}`}>
           <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-sm transition-all ${settings.enabled ? 'right-1' : 'left-1'}`} />
        </div>
      </div>

      {settings.enabled && (
        <div className="space-y-8 animate-in slide-in-from-top-4 duration-500">
          {/* Unlock Method */}
          <div className="space-y-4">
            <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1">Unlock Method</h2>
            <div className="grid grid-cols-1 gap-3">
              {methods.map((m) => (
                <button
                  key={m.value}
                  onClick={() => updateMethod(m.value)}
                  className={`flex items-center justify-between p-5 rounded-3xl border transition-all active:scale-[0.98] ${
                    settings.method === m.value 
                      ? 'bg-purple-50 dark:bg-purple-900/10 border-purple-600 shadow-sm' 
                      : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl transition-colors ${settings.method === m.value ? 'bg-purple-600 text-white' : 'bg-gray-50 dark:bg-gray-700 text-gray-400'}`}>
                      {m.icon}
                    </div>
                    <span className={`font-bold text-sm ${settings.method === m.value ? 'text-purple-600 dark:text-purple-400' : 'text-gray-900 dark:text-white'}`}>
                      {m.label}
                    </span>
                  </div>
                  {settings.method === m.value && <CheckCircle2 className="w-5 h-5 text-purple-600" />}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium px-4 leading-relaxed italic">
              Uses your device's built-in security vault. MarketIQ does not store or access your biometric data.
            </p>
          </div>

          {/* Timer Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Auto-lock after</h2>
              <Timer className="w-3.5 h-3.5 text-gray-400" />
            </div>
            <div className="grid grid-cols-4 gap-2 bg-gray-100 dark:bg-gray-800 p-1.5 rounded-2xl">
              {timerOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => updateTimer(opt.value)}
                  className={`py-3 text-[10px] font-bold rounded-xl transition-all ${
                    settings.timer === opt.value 
                      ? 'bg-white dark:bg-gray-700 text-purple-600 shadow-sm' 
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Lock Now Button */}
          <button 
            onClick={lockNow}
            className="w-full flex items-center justify-center gap-2 py-5 bg-white dark:bg-gray-800 border border-purple-100 dark:border-purple-900/50 rounded-3xl text-purple-600 dark:text-purple-400 font-bold active:scale-95 transition-all shadow-sm"
          >
            <UnlockIcon className="w-5 h-5" />
            Lock Application Now
          </button>
        </div>
      )}

      {/* Info Card */}
      <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 flex items-start gap-4">
        <div className="p-3 bg-white dark:bg-gray-800 rounded-2xl shadow-sm">
          <ShieldCheck className="w-6 h-6 text-purple-600" />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-gray-900 dark:text-white text-sm">Privacy Commitment</h4>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            App Lock ensures your account, subscription, and trade history stay private even if your device is shared or lost.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppLockPage;
