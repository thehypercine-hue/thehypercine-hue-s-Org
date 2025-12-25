
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Calculator, ShieldCheck, PieChart, RefreshCcw, AlertCircle } from 'lucide-react';

const PositionCalculator: React.FC = () => {
  const { state } = useLocation();
  const prefill = state?.result;

  const [balance, setBalance] = useState(prefill ? '10000' : '1000');
  const [riskPercent, setRiskPercent] = useState(1);
  const [entryPrice, setEntryPrice] = useState(prefill?.entry_zone[0].toString() || '');
  const [stopLoss, setStopLoss] = useState(prefill?.stoploss.toString() || '');
  
  const [riskAmount, setRiskAmount] = useState(0);
  const [positionSize, setPositionSize] = useState(0);

  useEffect(() => {
    const b = parseFloat(balance) || 0;
    const r = (b * riskPercent) / 100;
    setRiskAmount(r);

    const ep = parseFloat(entryPrice) || 0;
    const sl = parseFloat(stopLoss) || 0;
    
    if (ep !== 0 && sl !== 0 && ep !== sl) {
      const p = r / Math.abs(ep - sl);
      setPositionSize(p);
    } else {
      setPositionSize(0);
    }
  }, [balance, riskPercent, entryPrice, stopLoss]);

  const getRiskLabel = (val: number) => {
    if (val <= 1) return 'Very Conservative';
    if (val <= 5) return 'Conservative';
    if (val <= 10) return 'Moderate';
    if (val <= 25) return 'High Risk';
    return 'Very Aggressive';
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 dark:bg-gray-900 pb-20">
      <header>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Trade Calculator</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Calculate position size and manage your risk exposure.</p>
      </header>

      {/* Inputs */}
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-1">Account Balance ($)</label>
          <input 
            type="number" 
            value={balance}
            onChange={(e) => setBalance(e.target.value)}
            className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl px-5 py-4 font-bold mono focus:ring-2 focus:ring-purple-600 outline-none text-gray-900 dark:text-white shadow-sm"
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center px-1">
             <div className="flex flex-col">
               <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Risk Amount (%)</label>
               <span className="text-[10px] font-black text-gray-400 uppercase">{getRiskLabel(riskPercent)}</span>
             </div>
             <span className={`text-sm font-bold mono ${riskPercent > 20 ? 'text-red-500' : 'text-purple-600'}`}>{riskPercent}%</span>
          </div>
          <input 
            type="range"
            min="1"
            max="50"
            step="1"
            value={riskPercent}
            onChange={(e) => setRiskPercent(parseFloat(e.target.value))}
            className="w-full accent-purple-600 h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-[0.1em]">
            <span>1% (Safe)</span>
            <span>10% (Mod)</span>
            <span>50% (Agg)</span>
          </div>

          {riskPercent > 20 && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/50 p-4 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-[10px] font-black text-red-800 dark:text-red-400 uppercase tracking-widest">High Risk Warning</p>
                <p className="text-[11px] text-red-700 dark:text-red-500 font-medium leading-relaxed">
                  High risk selected. This may lead to rapid losses.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-1">Entry Price</label>
            <input 
              type="number" 
              value={entryPrice}
              onChange={(e) => setEntryPrice(e.target.value)}
              className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl px-5 py-4 font-bold mono focus:ring-2 focus:ring-purple-600 outline-none text-gray-900 dark:text-white shadow-sm"
              placeholder="0.00"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-1">Stop Loss</label>
            <input 
              type="number" 
              value={stopLoss}
              onChange={(e) => setStopLoss(e.target.value)}
              className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl px-5 py-4 font-bold mono focus:ring-2 focus:ring-purple-600 outline-none text-red-600 shadow-sm"
              placeholder="0.00"
            />
          </div>
        </div>
      </div>

      {/* Output Cards */}
      <div className="space-y-4">
        <div className="bg-purple-600 p-6 rounded-3xl shadow-lg shadow-purple-100 dark:shadow-none flex justify-between items-center text-white">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1">Position Size</p>
            <p className="text-2xl font-bold mono">{positionSize.toFixed(4)}</p>
          </div>
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">
            <PieChart className="w-8 h-8" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div className="bg-white dark:bg-gray-800 p-5 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
              <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">Risk Amount</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white mono">${riskAmount.toFixed(2)}</p>
           </div>
           <div className="bg-white dark:bg-gray-800 p-5 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
              <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">Risk per Unit</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white mono">
                {entryPrice && stopLoss ? Math.abs(parseFloat(entryPrice) - parseFloat(stopLoss)).toFixed(2) : '0.00'}
              </p>
           </div>
        </div>
      </div>

      <button 
        onClick={() => {
          setEntryPrice('');
          setStopLoss('');
          setRiskPercent(1);
        }}
        className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 py-4 rounded-2xl font-bold text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2 active:scale-95 transition-all"
      >
        <RefreshCcw className="w-4 h-4" />
        Reset Calculator
      </button>
    </div>
  );
};

export default PositionCalculator;
