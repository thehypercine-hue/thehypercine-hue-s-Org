
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Check, Zap, Sparkles, TrendingUp } from 'lucide-react';
import { BillingCycle } from '../types';

const SubscriptionPlans: React.FC = () => {
  const navigate = useNavigate();
  const [duration, setDuration] = useState<BillingCycle>('yearly');

  const proPricing = {
    monthly: { inr: 2000, usd: 19.99, savings: 0, label: 'Monthly' },
    quarterly: { inr: 5400, usd: 53.99, savings: 10, label: 'Quarterly' },
    six_months: { inr: 9600, usd: 95.99, savings: 20, label: '6 Months' },
    yearly: { inr: 15600, usd: 155.99, savings: 35, label: 'Yearly' },
  };

  const handleUpgrade = () => {
    navigate('/payment', { 
      state: { 
        plan: 'Pro', 
        duration: proPricing[duration].label,
        billingCycle: duration,
        priceInr: proPricing[duration].inr,
        priceUsd: proPricing[duration].usd
      } 
    });
  };

  const currentDuration = proPricing[duration];

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-12 dark:bg-gray-900 min-h-screen">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 active:scale-95 transition-all cursor-pointer">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Choose Plan</h1>
          <p className="text-xs text-gray-500 font-medium">Select your trading intelligence edge</p>
        </div>
      </header>

      {/* Free Plan - Collapsed/Minimal */}
      <div className="p-5 rounded-3xl border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 flex justify-between items-center opacity-70">
        <div>
          <h3 className="font-bold text-gray-700 dark:text-gray-300">Free Starter</h3>
          <p className="text-xs text-gray-500 dark:text-gray-500">1 Analysis / day • Basic TF</p>
        </div>
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-lg">Current</span>
      </div>

      {/* Pro Duration Selector */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Select Billing Cycle</h2>
          {currentDuration.savings > 0 && (
            <span className="text-[10px] font-bold text-purple-600 bg-purple-50 dark:bg-purple-900/20 px-2 py-0.5 rounded-full animate-pulse">
              Save up to 35%
            </span>
          )}
        </div>
        <div className="grid grid-cols-4 gap-1.5 bg-gray-100 dark:bg-gray-800 p-1 rounded-2xl">
          {(Object.keys(proPricing) as BillingCycle[]).map((d) => (
            <button
              key={d}
              onClick={() => setDuration(d)}
              className={`py-2.5 text-[10px] font-bold rounded-xl transition-all ${
                duration === d 
                  ? 'bg-white dark:bg-gray-700 text-purple-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {proPricing[d].label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Pro Card */}
      <div className="relative p-6 rounded-[2.5rem] border-2 border-purple-500 bg-white dark:bg-gray-800 shadow-2xl shadow-purple-100 dark:shadow-none transform transition-all duration-300">
        {/* Best Value Badge */}
        {duration === 'yearly' && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg flex items-center gap-1.5 border border-white/20">
            <Sparkles className="w-3 h-3 fill-white" /> Best Value Plan
          </div>
        )}

        <div className="flex justify-between items-start mb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-600 fill-purple-600" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">MarketIQ Pro</h3>
            </div>
            <p className="text-xs text-gray-400 font-medium">Billed {currentDuration.label.toLowerCase()}</p>
          </div>
          {currentDuration.savings > 0 && (
            <div className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] font-black px-2 py-1 rounded-lg">
              SAVE {currentDuration.savings}%
            </div>
          )}
        </div>

        <div className="mb-8 space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-900 dark:text-white mono">₹{currentDuration.inr.toLocaleString()}</span>
            <span className="text-gray-400 font-medium">/ {currentDuration.label}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
            <TrendingUp className="w-4 h-4 text-purple-400" />
            <span>Approx. ${currentDuration.usd} USD</span>
          </div>
          {currentDuration.savings > 0 && (
            <p className="text-[10px] text-purple-600 font-bold">
              You save approx. ₹{(proPricing.monthly.inr * (duration === 'quarterly' ? 3 : duration === 'six_months' ? 6 : 12) - currentDuration.inr).toLocaleString()} today!
            </p>
          )}
        </div>

        <div className="space-y-4 mb-8">
          <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-4">Professional Features</p>
          {[
            'Unlimited AI Analyses',
            'Full Timeframe Access (1m - 1D)',
            'Advanced Market Structure Insights',
            'ATR-based SL & Multi-Targets',
            'Priority AI Server Access',
            'Export PDF Trade Reports'
          ].map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
              <div className="w-5 h-5 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-purple-600" />
              </div>
              <span className="font-medium">{feature}</span>
            </div>
          ))}
        </div>

        <button 
          onClick={handleUpgrade}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-purple-200 flex items-center justify-center gap-2 active:scale-95 transition-all group cursor-pointer"
        >
          <span>Upgrade to Pro</span>
          <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
        </button>
      </div>

      <div className="text-center space-y-2">
        <p className="text-[10px] text-gray-400 font-medium">Secure SSL checkout • Cancel anytime</p>
        <div className="flex justify-center gap-4 text-[10px] font-bold text-purple-400 uppercase tracking-widest">
          <button className="hover:underline">Terms</button>
          <button className="hover:underline">Privacy</button>
          <button className="hover:underline">Refund Policy</button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlans;
