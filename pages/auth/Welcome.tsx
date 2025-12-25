
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';

const Welcome: React.FC = () => {
  const navigate = useNavigate();

  // Using a professional fintech-styled placeholder image for the logo
  const logoUrl = "https://images.unsplash.com/photo-1611974714024-42f360938f37?auto=format&fit=crop&q=80&w=300&h=300";

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col p-8 animate-in fade-in duration-1000 ease-out">
      <div className="flex-1 flex flex-col items-center justify-center space-y-10 max-w-sm mx-auto w-full">
        
        {/* 1. App Logo (Image) */}
        <div className="flex flex-col items-center gap-4 animate-in slide-in-from-top-8 duration-1000">
          <img 
            src={logoUrl} 
            alt="MarketIQ – AI Trading Intelligence logo"
            className="h-24 md:h-32 w-auto object-contain rounded-3xl shadow-2xl shadow-purple-200 dark:shadow-none transition-transform hover:scale-105 duration-500"
          />
          
          {/* 2. App Name */}
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">MarketIQ</h1>
            
            {/* 3. Tagline */}
            <p className="text-gray-500 dark:text-gray-400 font-medium px-4">
              AI Trading Intelligence for Smarter Decisions
            </p>
          </div>
        </div>

        {/* 4. Feature Highlights */}
        <div className="w-full grid grid-cols-1 gap-3 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          {[
            { icon: <Sparkles className="w-4 h-4 text-purple-600" />, label: 'AI Pattern Recognition' },
            { icon: <TrendingUp className="w-4 h-4 text-green-600" />, label: 'Risk-Reward Analysis' },
            { icon: <ShieldCheck className="w-4 h-4 text-blue-600" />, label: 'Safe & Secure Data' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 transition-colors hover:bg-gray-100 dark:hover:bg-gray-750">
              <div className="bg-white dark:bg-gray-700 p-2 rounded-xl shadow-sm">{item.icon}</div>
              <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-4 max-w-sm mx-auto w-full pb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
        
        {/* 5. Primary Button: Sign In */}
        <button 
          onClick={() => navigate('/login')}
          className="w-full bg-purple-600 text-white py-5 rounded-2xl font-bold shadow-xl shadow-purple-100 dark:shadow-none flex items-center justify-center gap-2 active:scale-95 transition-all hover:bg-purple-700"
        >
          Sign In
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* 6. Secondary Button: Create Account */}
        <button 
          onClick={() => navigate('/register')}
          className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 py-5 rounded-2xl font-bold active:scale-95 transition-all hover:bg-gray-50 dark:hover:bg-gray-750"
        >
          Create Account
        </button>
        
        {/* 7. Footer Text */}
        <p className="text-center text-[10px] text-gray-400 font-medium px-6 leading-relaxed">
          By continuing, you agree to our <span className="underline cursor-pointer hover:text-gray-600">Terms of Service</span> and <span className="underline cursor-pointer hover:text-gray-600">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};

export default Welcome;
