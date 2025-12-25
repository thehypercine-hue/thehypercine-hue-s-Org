
import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDownRight, TrendingUp, History, ShieldCheck, Zap, Loader2, PlusCircle, ChevronRight, MoveRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AnalysisResult } from '../types';
import { useTranslation } from '../services/i18n';
import { databaseService } from '../services/databaseService';
import { authService } from '../services/authService';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const user = authService.getUser();

  useEffect(() => {
    // Force onboarding if not completed
    if (user && !user.hasCompletedOnboarding) {
      navigate('/onboarding', { replace: true });
      return;
    }

    const loadData = async () => {
      try {
        const data = await databaseService.getAnalysisHistory();
        setHistory(data.slice(0, 3)); // Only show latest 3 on dash
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, [user, navigate]);

  if (user && !user.hasCompletedOnboarding) return null;

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-24 dark:bg-gray-900 min-h-screen">
      {/* Welcome Section */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('dash.welcome')}, {user?.name.split(' ')[0] || 'Alex'} 👋</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">MarketIQ is ready to analyze.</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center border border-purple-200 dark:border-purple-800">
          <Zap className="w-5 h-5 text-purple-600" />
        </div>
      </div>

      {/* Stats Quick View */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-800 p-5 rounded-[1.25rem] border border-gray-100 dark:border-gray-700 shadow-sm">
          <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest font-black mb-2">{t('dash.accuracy')}</p>
          <div className="flex items-end gap-2">
            <p className="text-2xl font-black text-gray-900 dark:text-white mono">84%</p>
            <TrendingUp className="w-4 h-4 text-green-500 mb-1" />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-5 rounded-[1.25rem] border border-gray-100 dark:border-gray-700 shadow-sm">
          <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest font-black mb-2">{t('dash.risk')}</p>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            <p className="text-xl font-bold text-gray-900 dark:text-white">Low</p>
          </div>
        </div>
      </div>

      {/* Analysis History Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <History className="w-5 h-5 text-purple-600" />
            Recent History
          </h3>
          <button 
            onClick={() => navigate('/history')}
            className="text-[10px] text-purple-600 font-black uppercase tracking-widest hover:underline flex items-center gap-1 cursor-pointer"
          >
            View All <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-gray-100 dark:bg-gray-800 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : history.length > 0 ? (
          <div className="space-y-3">
            {history.map(item => (
              <div 
                key={item.id} 
                onClick={() => navigate(`/results/${item.id}`, { state: { result: item, fromHistory: true } })}
                className="bg-white dark:bg-gray-800 p-4 rounded-[14px] border border-gray-100 dark:border-gray-700 shadow-sm flex items-center justify-between group active:scale-[0.98] transition-all cursor-pointer hover:border-purple-200 dark:hover:border-purple-900 overflow-hidden"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                    item.market_bias === 'Bullish' ? 'bg-green-50 dark:bg-green-900/20' : 
                    item.market_bias === 'Bearish' ? 'bg-red-50 dark:bg-red-900/20' : 
                    'bg-amber-50 dark:bg-amber-900/20'
                  }`}>
                    {item.market_bias === 'Bullish' ? 
                      <ArrowUpRight className="w-6 h-6 text-[#22C55E]" /> : 
                      item.market_bias === 'Bearish' ? 
                      <ArrowDownRight className="w-6 h-6 text-[#EF4444]" /> :
                      <MoveRight className="w-6 h-6 text-[#FACC15]" />
                    }
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm leading-none mb-1.5">{item.symbol}</h4>
                    <div className="flex items-center gap-2">
                       <span className="text-[9px] bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-1.5 py-0.5 rounded font-black uppercase tracking-widest">{item.timeframe}</span>
                       <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">
                         {new Date(item.timestamp).toLocaleDateString([], { day: '2-digit', month: 'short' })} · {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                       </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest mb-1 ${
                    item.market_bias === 'Bullish' ? 'bg-green-100 text-[#22C55E]' : 
                    item.market_bias === 'Bearish' ? 'bg-red-100 text-[#EF4444]' : 
                    'bg-amber-100 text-[#FACC15]'
                  }`}>
                    {item.market_bias === 'Bullish' ? 'BUY' : item.market_bias === 'Bearish' ? 'SELL' : 'HOLD'}
                  </div>
                  <p className="text-[10px] text-gray-400 uppercase font-black tracking-tighter">RR {item.risk_reward}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 p-10 rounded-[2rem] border border-dashed border-gray-200 dark:border-gray-700 text-center space-y-4">
             <div className="w-16 h-16 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center mx-auto">
               <TrendingUp className="w-8 h-8 text-gray-300" />
             </div>
             <div>
               <p className="text-sm font-bold text-gray-900 dark:text-white">No analysis history yet</p>
               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Analyze a chart to see it here.</p>
             </div>
             <button 
              onClick={() => navigate('/analyze')}
              className="text-xs font-black text-purple-600 uppercase tracking-widest bg-purple-50 dark:bg-purple-900/20 px-4 py-2 rounded-xl"
             >
               Analyze First Chart
             </button>
          </div>
        )}
      </div>

      <button 
        onClick={() => navigate('/analyze')}
        className="w-full bg-purple-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-purple-100 dark:shadow-none flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer group"
      >
        <Zap className="w-5 h-5 group-hover:fill-white transition-all" />
        Analyze New Chart
      </button>
    </div>
  );
};

export default Dashboard;
