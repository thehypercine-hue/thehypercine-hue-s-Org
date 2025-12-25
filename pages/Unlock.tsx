
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, Fingerprint, ShieldAlert, Loader2, LineChart } from 'lucide-react';
import { securityService } from '../services/security';

const Unlock: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [status, setStatus] = useState<'idle' | 'authenticating' | 'failed'>('idle');
  const settings = securityService.getSettings();
  const from = location.state?.from || '/dashboard';

  const handleUnlock = async () => {
    setStatus('authenticating');
    const success = await securityService.authenticate();
    if (success) {
      navigate(from, { replace: true });
    } else {
      setStatus('failed');
    }
  };

  useEffect(() => {
    // Auto-trigger on mount
    handleUnlock();
  }, []);

  return (
    <div className="fixed inset-0 z-[1000] bg-white dark:bg-gray-900 flex flex-col items-center justify-center p-8 space-y-12 animate-in fade-in duration-500">
      {/* Brand Header */}
      <div className="flex flex-col items-center gap-3">
        <div className="w-16 h-16 bg-purple-600 rounded-[1.5rem] flex items-center justify-center shadow-xl shadow-purple-200 dark:shadow-none animate-bounce">
          <LineChart className="text-white w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">MarketIQ</h1>
      </div>

      {/* Main Lock UI */}
      <div className="flex flex-col items-center space-y-6 text-center">
        <div className="w-24 h-24 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center border border-gray-100 dark:border-gray-700 relative">
          {status === 'authenticating' ? (
            <Loader2 className="w-10 h-10 text-purple-600 animate-spin" />
          ) : (
            <Lock className={`w-10 h-10 ${status === 'failed' ? 'text-red-500' : 'text-gray-400'}`} />
          )}
          {status === 'failed' && (
            <div className="absolute -top-1 -right-1 bg-red-500 rounded-full p-1 border-2 border-white dark:border-gray-900">
              <ShieldAlert className="w-3 h-3 text-white" />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Unlock to Continue</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium px-4 leading-relaxed">
            MarketIQ is protected. Please verify your identity to access your trading data.
          </p>
        </div>
      </div>

      {/* Action Area */}
      <div className="w-full max-w-xs space-y-4">
        {status === 'failed' ? (
          <button
            onClick={handleUnlock}
            className="w-full bg-red-600 text-white py-5 rounded-3xl font-bold shadow-xl shadow-red-100 dark:shadow-none active:scale-95 transition-all"
          >
            Authentication Failed. Try Again
          </button>
        ) : (
          <button
            onClick={handleUnlock}
            className="w-full bg-purple-600 text-white py-5 rounded-3xl font-bold shadow-xl shadow-purple-100 dark:shadow-none active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            {settings.method === 'device' ? <Lock className="w-5 h-5" /> : <Fingerprint className="w-5 h-5" />}
            Unlock MarketIQ
          </button>
        )}
        
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-center">
          Device Authentication Required
        </p>
      </div>

      {/* Footer Info */}
      <div className="absolute bottom-12 flex items-center gap-2 text-gray-300 dark:text-gray-600">
        <ShieldAlert className="w-4 h-4" />
        <span className="text-[10px] font-black uppercase tracking-widest">Secured by Device Vault</span>
      </div>
    </div>
  );
};

export default Unlock;
