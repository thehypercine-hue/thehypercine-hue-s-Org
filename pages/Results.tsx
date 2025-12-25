
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Share2, Copy, ChevronLeft, Target, Shield, Info, ArrowRight, Zap, BookOpen, TrendingUp, AlertCircle, CheckCircle2, Trash2, RefreshCcw } from 'lucide-react';
import { AnalysisResult } from '../types';
import { databaseService } from '../services/databaseService';

const Results: React.FC = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { analysisId } = useParams();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  const result: AnalysisResult | null = state?.result || null;

  useEffect(() => {
    if (result && !state?.fromHistory) {
      databaseService.saveAnalysis(result);
    }
  }, [result, state?.fromHistory]);

  const formatAnalysisText = () => {
    if (!result) return '';
    const signal = result.market_bias === 'Bullish' ? 'Strong Buy 🟢' : result.market_bias === 'Bearish' ? 'Strong Sell 🔴' : 'Wait/Neutral 🟡';
    
    return `🚀 MarketIQ – AI Trading Intelligence\n\n` +
           `📈 Symbol: ${result.symbol} (${result.timeframe})\n` +
           `🎯 Bias: ${result.market_bias} (${signal})\n\n` +
           `✅ Entry Zone: ${result.entry_zone[0].toLocaleString()}\n` +
           `🛑 Stop Loss: ${result.stoploss.toLocaleString()}\n` +
           `🎯 Target 1: ${result.targets.t1.toLocaleString()}\n` +
           `🎯 Target 2: ${result.targets.t2.toLocaleString()}\n` +
           `🎯 Target 3: ${result.targets.t3.toLocaleString()}\n\n` +
           `📊 AI Accuracy: ${result.accuracy || '84'}%\n` +
           `⚠️ Risk Score: ${result.risk_score || 'Low'}\n` +
           `⚖️ RR Ratio: ${result.risk_reward}\n\n` +
           `📝 Note: ${result.notes}\n\n` +
           `Generated via MarketIQ AI`;
  };

  const handleCopy = async () => {
    try {
      const text = formatAnalysisText();
      await navigator.clipboard.writeText(text);
      triggerToast('Analysis copied to clipboard!');
    } catch (err) {
      console.error('Copy failed', err);
      triggerToast('Failed to copy analysis.');
    }
  };

  const handleShare = async () => {
    const shareText = formatAnalysisText();
    const shareData = {
      title: `MarketIQ: ${result?.symbol} Analysis`,
      text: shareText,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          handleCopy(); // Fallback to copy if share fails
        }
      }
    } else {
      handleCopy();
      triggerToast('Share not supported. Content copied instead.');
    }
  };

  const handleDelete = async () => {
    if (!result) return;
    if (window.confirm("Permanently delete this analysis record?")) {
      await databaseService.deleteAnalysis(result.id);
      navigate('/dashboard');
    }
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  if (!result) {
    return (
      <div className="p-8 text-center space-y-4 dark:bg-gray-900 min-h-screen flex flex-col justify-center">
        <p className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-[10px]">Analysis not found.</p>
        <button onClick={() => navigate('/dashboard')} className="text-purple-600 font-black uppercase tracking-widest text-xs hover:underline cursor-pointer">Back to Dashboard</button>
      </div>
    );
  }

  const isBullish = result.market_bias === 'Bullish';

  return (
    <div className="pb-8 animate-in fade-in slide-in-from-right-4 duration-500 dark:bg-gray-900 min-h-screen relative">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-gray-900 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-2 animate-in slide-in-from-top-4 duration-300">
          <CheckCircle2 className="w-4 h-4 text-green-400" />
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Visual Header */}
      <div className="relative aspect-video bg-black overflow-hidden border-b dark:border-gray-800 shadow-lg">
        {result.imageUrl && (
          <img src={result.imageUrl} className="w-full h-full object-contain opacity-90" alt="Analyzed Chart" />
        )}
        <div className="absolute top-4 left-4 flex gap-2">
           <button 
             onClick={() => navigate(-1)}
             className="bg-black/40 backdrop-blur-md p-2 rounded-full text-white hover:bg-black/60 cursor-pointer transition-all active:scale-90"
           >
             <ChevronLeft className="w-5 h-5" />
           </button>
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
           <button 
             onClick={handleShare}
             className="bg-black/40 backdrop-blur-md p-2 rounded-full text-white hover:bg-black/60 cursor-pointer active:scale-90 transition-transform"
             title="Share Analysis"
           >
             <Share2 className="w-5 h-5" />
           </button>
           <button 
             onClick={handleCopy}
             className="bg-black/40 backdrop-blur-md p-2 rounded-full text-white hover:bg-black/60 cursor-pointer active:scale-90 transition-transform"
             title="Copy Analysis"
           >
             <Copy className="w-5 h-5" />
           </button>
           <button 
             onClick={handleDelete}
             className="bg-red-600/60 backdrop-blur-md p-2 rounded-full text-white hover:bg-red-700/80 cursor-pointer active:scale-90 transition-transform"
             title="Delete Analysis"
           >
             <Trash2 className="w-5 h-5" />
           </button>
        </div>
        <div className="absolute bottom-4 left-4">
           <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
              <p className="text-[10px] font-black text-white uppercase tracking-[0.2em]">{result.symbol} · {result.timeframe}</p>
           </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Market Bias & Setup Header */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-[1.75rem] border border-gray-100 dark:border-gray-700 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">Market Sentiment</p>
              <h2 className={`text-2xl font-black ${isBullish ? 'text-[#22C55E]' : result.market_bias === 'Bearish' ? 'text-[#EF4444]' : 'text-[#FACC15]'}`}>
                {result.market_bias}
              </h2>
            </div>
            <div className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest ${isBullish ? 'bg-green-50 text-[#22C55E]' : result.market_bias === 'Bearish' ? 'bg-red-50 text-[#EF4444]' : 'bg-amber-50 text-[#FACC15]'}`}>
              {isBullish ? 'BUY SIGNAL' : result.market_bias === 'Bearish' ? 'SELL SIGNAL' : 'NEUTRAL / WAIT'}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-2xl border border-gray-100/50 dark:border-gray-600">
                <div className="flex items-center gap-2 mb-1">
                   <TrendingUp className="w-3.5 h-3.5 text-purple-600" />
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">AI Accuracy</p>
                </div>
                <p className="text-xl font-black text-gray-900 dark:text-white mono">{result.accuracy || '84'}%</p>
             </div>
             <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-2xl border border-gray-100/50 dark:border-gray-600">
                <div className="flex items-center gap-2 mb-1">
                   <AlertCircle className="w-3.5 h-3.5 text-orange-500" />
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Risk Score</p>
                </div>
                <p className={`text-xl font-black mono ${result.risk_score === 'Low' ? 'text-green-600' : result.risk_score === 'High' ? 'text-red-600' : 'text-orange-500'}`}>
                  {result.risk_score || 'Low'}
                </p>
             </div>
          </div>

          {/* Trade Setup Box */}
          <div className="space-y-4 pt-4 border-t border-gray-50 dark:border-gray-700">
             <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Trade Levels</h3>
                <span className="text-[10px] font-bold text-purple-600 uppercase tracking-widest">RR {result.risk_reward}</span>
             </div>
             
             <div className="space-y-3">
                <div className="bg-gray-50 dark:bg-gray-900/40 p-4 rounded-2xl flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-400 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-purple-500" /> Entry Zone</span>
                  <span className="font-bold text-gray-900 dark:text-white mono">{result.entry_zone[0].toLocaleString()}</span>
                </div>
                
                <div className="bg-red-50/50 dark:bg-red-900/10 p-4 rounded-2xl flex justify-between items-center border border-red-50 dark:border-red-900/20">
                  <span className="text-xs font-bold text-[#EF4444] flex items-center gap-2"><Shield className="w-4 h-4" /> Stop Loss</span>
                  <span className="font-bold text-[#EF4444] mono">{result.stoploss.toLocaleString()}</span>
                </div>

                <div className="grid grid-cols-1 gap-2">
                   {[
                     { label: 'Target 1 (T1)', val: result.targets.t1 },
                     { label: 'Target 2 (T2)', val: result.targets.t2 },
                     { label: 'Target 3 (T3)', val: result.targets.t3 },
                   ].map((t, i) => (
                    <div key={i} className="bg-green-50/50 dark:bg-green-900/10 p-4 rounded-2xl flex justify-between items-center border border-green-50 dark:border-green-900/20">
                      <span className="text-xs font-bold text-[#22C55E] flex items-center gap-2"><Target className="w-4 h-4" /> {t.label}</span>
                      <span className="font-bold text-[#22C55E] mono">{t.val.toLocaleString()}</span>
                    </div>
                   ))}
                </div>
             </div>
          </div>
        </div>

        {/* Position Sizing */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-700 p-6 rounded-3xl shadow-lg shadow-purple-100 dark:shadow-none flex items-center justify-between text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
            <TrendingUp className="w-24 h-24" />
          </div>
          <div className="relative z-10">
            <p className="text-[10px] font-black opacity-70 uppercase tracking-widest mb-1">Recommended Size</p>
            <p className="text-2xl font-black mono">{result.position_size}</p>
          </div>
          <Zap className="w-8 h-8 fill-white/20 text-white relative z-10" />
        </div>

        {/* AI Insight Box */}
        <div className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Info className="w-5 h-5 text-purple-600" />
              AI Technical Insights
            </h3>
            <button 
              onClick={() => navigate('/guide')}
              className="text-[10px] font-black text-purple-600 dark:text-purple-400 uppercase tracking-widest flex items-center gap-1 hover:underline cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" /> Guide
            </button>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-sm leading-relaxed text-gray-600 dark:text-gray-300 text-sm italic relative overflow-hidden">
             <div className="absolute top-0 right-0 p-3 opacity-[0.03]">
                <TrendingUp className="w-16 h-16" />
             </div>
            "{result.notes}"
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
           <button 
            onClick={() => navigate('/analyze')}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-sm cursor-pointer"
          >
            <RefreshCcw className="w-4 h-4" />
            Re-Analyze
          </button>
          <button 
            onClick={() => navigate('/calculator', { state: { result } })}
            className="bg-gray-900 dark:bg-purple-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-xl shadow-gray-200 dark:shadow-none cursor-pointer"
          >
            Calculator
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
