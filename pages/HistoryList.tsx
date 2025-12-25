
import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Search, 
  Trash2, 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  Loader2, 
  X,
  PlusCircle,
  Calendar,
  ChevronRight,
  ShieldAlert,
  MoveRight,
  Filter,
  ArrowUpDown
} from 'lucide-react';
import { databaseService } from '../services/databaseService';
import { AnalysisResult, Timeframe } from '../types';

const HistoryList: React.FC = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [tfFilter, setTfFilter] = useState<Timeframe | 'all'>('all');
  const [marketFilter, setMarketFilter] = useState<'all' | 'crypto' | 'indices' | 'stocks'>('all');
  const [sortOrder, setSortOrder] = useState<'latest' | 'oldest'>('latest');

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setIsLoading(true);
    try {
      const data = await databaseService.getAnalysisHistory();
      setHistory(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (window.confirm("Permanently delete this analysis?")) {
      await databaseService.deleteAnalysis(id);
      setHistory(prev => prev.filter(item => item.id !== id));
    }
  };

  const filteredHistory = useMemo(() => {
    let result = history.filter(item => {
      const matchesSearch = item.symbol.toLowerCase().includes(search.toLowerCase());
      const matchesTF = tfFilter === 'all' || item.timeframe === tfFilter;
      
      let matchesMarket = true;
      if (marketFilter === 'crypto') matchesMarket = item.symbol.includes('USDT') || item.symbol.includes('BTC');
      if (marketFilter === 'indices') matchesMarket = ['NIFTY', 'BANKNIFTY', 'SENSEX'].some(m => item.symbol.includes(m));
      if (marketFilter === 'stocks') matchesMarket = !item.symbol.includes('USDT') && !['NIFTY', 'BANKNIFTY', 'SENSEX'].some(m => item.symbol.includes(m));

      return matchesSearch && matchesTF && matchesMarket;
    });

    return result.sort((a, b) => {
      return sortOrder === 'latest' ? b.timestamp - a.timestamp : a.timestamp - b.timestamp;
    });
  }, [history, search, tfFilter, marketFilter, sortOrder]);

  const timeframes: (Timeframe | 'all')[] = ['all', '5m', '15m', '1H', '1D'];
  const markets = [
    { id: 'all', label: 'All Markets' },
    { id: 'crypto', label: 'Crypto' },
    { id: 'indices', label: 'Indices' },
    { id: 'stocks', label: 'Stocks' }
  ];

  return (
    <div className="p-6 space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 dark:bg-gray-900 min-h-screen pb-24">
      <header className="flex items-center justify-between sticky top-0 z-30 bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-md py-2 -mx-6 px-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/dashboard')} 
            className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-90"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Recent Analysis</h1>
          </div>
        </div>
        <button 
          onClick={() => setSortOrder(prev => prev === 'latest' ? 'oldest' : 'latest')}
          className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm text-purple-600"
        >
          <ArrowUpDown className="w-4 h-4" />
        </button>
      </header>

      {/* Search & Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search symbol (e.g. BTC)..."
            className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl pl-11 pr-5 py-4 font-bold text-sm focus:ring-2 focus:ring-purple-600 outline-none shadow-sm text-gray-900 dark:text-white"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2">
              <X className="w-4 h-4 text-gray-300" />
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {markets.map(m => (
            <button
              key={m.id}
              onClick={() => setMarketFilter(m.id as any)}
              className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                marketFilter === m.id 
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-100' 
                : 'bg-white dark:bg-gray-800 text-gray-500 border border-gray-100 dark:border-gray-700'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {timeframes.map(tf => (
            <button
              key={tf}
              onClick={() => setTfFilter(tf)}
              className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                tfFilter === tf 
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-100' 
                : 'bg-white dark:bg-gray-800 text-gray-500 border border-gray-100 dark:border-gray-700'
              }`}
            >
              {tf === 'all' ? 'All TF' : tf}
            </button>
          ))}
        </div>
      </div>

      {/* History List */}
      <div className="space-y-3">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-10 h-10 text-purple-600 animate-spin" />
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center px-8">Syncing analysis history...</p>
          </div>
        ) : filteredHistory.length > 0 ? (
          <div className="space-y-3">
            {filteredHistory.map((item) => (
              <div 
                key={item.id}
                onClick={() => navigate(`/results/${item.id}`, { state: { result: item, fromHistory: true } })}
                className="bg-white dark:bg-gray-800 p-4 rounded-[14px] border border-gray-100 dark:border-gray-700 shadow-sm flex items-center justify-between group active:scale-[0.98] transition-all cursor-pointer hover:border-purple-200 dark:hover:border-purple-900"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                    item.market_bias === 'Bullish' ? 'bg-green-50' : 
                    item.market_bias === 'Bearish' ? 'bg-red-50' : 
                    'bg-amber-50'
                  }`}>
                    {item.market_bias === 'Bullish' ? 
                      <ArrowUpRight className="w-5 h-5 text-[#22C55E]" /> : 
                      item.market_bias === 'Bearish' ? 
                      <ArrowDownRight className="w-5 h-5 text-[#EF4444]" /> :
                      <MoveRight className="w-5 h-5 text-[#FACC15]" />
                    }
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm">{item.symbol}</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                       <span className="text-[9px] bg-gray-50 dark:bg-gray-700 text-gray-400 px-1.5 py-0.5 rounded font-black uppercase tracking-widest">{item.timeframe}</span>
                       <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">
                         {new Date(item.timestamp).toLocaleDateString([], { day: '2-digit', month: 'short' })} · {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                       </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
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
                  <button 
                    onClick={(e) => handleDelete(e, item.id)}
                    className="p-2.5 bg-red-50 dark:bg-red-900/20 rounded-xl text-red-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 p-12 rounded-[2rem] border border-gray-100 dark:border-gray-700 text-center space-y-4">
             <PlusCircle className="w-12 h-12 text-gray-300 mx-auto" />
             <div className="space-y-2">
               <h3 className="text-lg font-bold text-gray-900 dark:text-white">No history yet</h3>
               <p className="text-xs text-gray-500 font-medium px-4 leading-relaxed">
                 Start by analyzing a chart screenshot to see your history here.
               </p>
             </div>
             <button 
              onClick={() => navigate('/analyze')}
              className="px-8 py-4 bg-purple-600 text-white font-bold rounded-2xl text-xs uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-purple-100"
             >
               Analyze New Chart
             </button>
          </div>
        )}
      </div>

      <div className="bg-purple-50 dark:bg-purple-900/10 p-5 rounded-3xl border border-purple-100 dark:border-purple-900/20 flex items-start gap-4">
        <ShieldAlert className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
        <p className="text-[10px] text-purple-700 dark:text-purple-400 leading-relaxed font-bold uppercase tracking-wider">
          Analysis data is stored locally. If you switch devices, ensure you are signed in to sync cloud history.
        </p>
      </div>
    </div>
  );
};

export default HistoryList;
