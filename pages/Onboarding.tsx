
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronRight, 
  Globe, 
  Landmark, 
  Sparkles, 
  TrendingUp, 
  Zap, 
  ShieldCheck, 
  CheckCircle2, 
  LineChart,
  ArrowRight
} from 'lucide-react';
import { authService } from '../services/authService';
import { ExperienceLevel } from '../types';

const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  // State for onboarding data
  const [interests, setInterests] = useState<string[]>([]);
  const [experience, setExperience] = useState<ExperienceLevel>('intermediate');
  const [balance, setBalance] = useState(10000);
  const [risk, setRisk] = useState(1);

  const toggleInterest = (interest: string) => {
    setInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest) 
        : [...prev, interest]
    );
  };

  const handleFinish = async () => {
    await authService.completeOnboarding(interests, experience, balance, risk);
    navigate('/dashboard');
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps));

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col p-8 animate-in fade-in duration-700">
      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full mb-12 flex overflow-hidden">
        <div 
          className="h-full bg-purple-600 transition-all duration-500 ease-out" 
          style={{ width: `${(step / totalSteps) * 100}%` }}
        />
      </div>

      <div className="flex-1 max-w-sm mx-auto w-full space-y-10">
        {step === 1 && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Market Interests</h2>
              <p className="text-gray-500 dark:text-gray-400 font-medium">What markets do you trade most?</p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {[
                { id: 'indian', label: 'Indian Indices', desc: 'Nifty, BankNifty, Sensex', icon: <Landmark className="w-5 h-5" /> },
                { id: 'global', label: 'Global Indices', desc: 'S&P 500, Nasdaq, DAX', icon: <Globe className="w-5 h-5" /> },
                { id: 'crypto', label: 'Crypto Assets', desc: 'Bitcoin, Ethereum, Altcoins', icon: <Sparkles className="w-5 h-5" /> }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => toggleInterest(item.id)}
                  className={`flex items-center gap-4 p-5 rounded-3xl border transition-all text-left group active:scale-[0.98] ${
                    interests.includes(item.id)
                    ? 'bg-purple-50 dark:bg-purple-900/10 border-purple-600 shadow-lg shadow-purple-100'
                    : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700'
                  }`}
                >
                  <div className={`p-3 rounded-2xl transition-colors ${interests.includes(item.id) ? 'bg-purple-600 text-white' : 'bg-gray-50 dark:bg-gray-700 text-gray-400'}`}>
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <p className={`font-bold text-sm ${interests.includes(item.id) ? 'text-purple-600 dark:text-purple-400' : 'text-gray-900 dark:text-white'}`}>{item.label}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.desc}</p>
                  </div>
                  {interests.includes(item.id) && <CheckCircle2 className="w-5 h-5 text-purple-600" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Trading Level</h2>
              <p className="text-gray-500 dark:text-gray-400 font-medium">How would you describe your skills?</p>
            </div>

            <div className="space-y-3">
              {[
                { id: 'beginner', label: 'Beginner', desc: 'New to trading charts', icon: <TrendingUp className="text-green-500" /> },
                { id: 'intermediate', label: 'Intermediate', desc: 'Knows basics of TA', icon: <Zap className="text-purple-500" /> },
                { id: 'pro', label: 'Professional', desc: 'Full-time trader / quant', icon: <ShieldCheck className="text-blue-500" /> }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setExperience(item.id as ExperienceLevel)}
                  className={`w-full flex items-center justify-between p-6 rounded-3xl border transition-all active:scale-[0.98] ${
                    experience === item.id
                    ? 'bg-purple-50 dark:bg-purple-900/10 border-purple-600 shadow-sm'
                    : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-50 dark:bg-gray-700 rounded-xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div className="text-left">
                      <p className={`font-bold text-sm ${experience === item.id ? 'text-purple-600 dark:text-purple-400' : 'text-gray-900 dark:text-white'}`}>{item.label}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.desc}</p>
                    </div>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${experience === item.id ? 'border-purple-600 bg-purple-600' : 'border-gray-200'}`}>
                    {experience === item.id && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-10 animate-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Risk Profile</h2>
              <p className="text-gray-500 dark:text-gray-400 font-medium">Set your default trading parameters.</p>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Base Balance</label>
                  <span className="text-xl font-black text-purple-600 mono">${balance.toLocaleString()}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[1000, 5000, 10000, 50000].map(val => (
                    <button 
                      key={val}
                      onClick={() => setBalance(val)}
                      className={`py-3 rounded-xl font-bold text-xs transition-all ${balance === val ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}
                    >
                      ${val.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Default Risk (%)</label>
                  <span className="text-xl font-black text-purple-600 mono">{risk}%</span>
                </div>
                <input 
                  type="range" 
                  min="0.5" 
                  max="10" 
                  step="0.5" 
                  value={risk}
                  onChange={(e) => setRisk(parseFloat(e.target.value))}
                  className="w-full accent-purple-600 h-2 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <span>Conservative (1%)</span>
                  <span>Aggressive (10%)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-10 animate-in zoom-in-95 duration-500 text-center py-6">
            <div className="flex flex-col items-center gap-6">
              <div className="w-24 h-24 bg-purple-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-purple-100 dark:shadow-none">
                <LineChart className="text-white w-12 h-12" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">You're Ready!</h2>
                <p className="text-gray-500 dark:text-gray-400 font-medium px-6">
                  Upload any chart screenshot and let MarketIQ handle the technical analysis.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 space-y-4 text-left">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-white dark:bg-gray-700 rounded-xl shadow-sm flex items-center justify-center shrink-0">
                   <CheckCircle2 className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">Profile Optimized</p>
                  <p className="text-xs text-gray-500">AI insights adjusted for your level.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-white dark:bg-gray-700 rounded-xl shadow-sm flex items-center justify-center shrink-0">
                   <CheckCircle2 className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">Markets Configured</p>
                  <p className="text-xs text-gray-500">Fast access to your preferred indices.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Navigation */}
      <div className="max-w-sm mx-auto w-full pb-10">
        {step < totalSteps ? (
          <button 
            onClick={nextStep}
            className="w-full bg-purple-600 text-white py-5 rounded-2xl font-bold shadow-xl shadow-purple-100 dark:shadow-none flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            Next Step
            <ChevronRight className="w-5 h-5" />
          </button>
        ) : (
          <button 
            onClick={handleFinish}
            className="w-full bg-gray-900 dark:bg-purple-600 text-white py-5 rounded-2xl font-bold shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            Start Analyzing
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
