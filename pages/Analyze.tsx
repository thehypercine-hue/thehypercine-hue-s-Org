
import React, { useState, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X, ChevronDown, Search, Loader2, Sparkles, AlertCircle, TrendingUp, Globe, Coins, Landmark } from 'lucide-react';
import { analyzeChart } from '../services/geminiService';
import { Timeframe } from '../types';
import { useTranslation } from '../services/i18n';

interface SymbolGroup {
  label: string;
  icon: React.ReactNode;
  items: string[];
}

const MARKET_SYMBOLS: SymbolGroup[] = [
  {
    label: 'Indian Indices',
    icon: <Landmark className="w-3.5 h-3.5" />,
    items: ['NIFTY 50', 'BANKNIFTY', 'FINNIFTY', 'SENSEX', 'MIDCAP NIFTY']
  },
  {
    label: 'Indian Stocks (NSE)',
    icon: <TrendingUp className="w-3.5 h-3.5" />,
    items: ['RELIANCE', 'TCS', 'INFY', 'HDFCBANK', 'ICICIBANK', 'SBIN', 'ITC']
  },
  {
    label: 'Global Indices',
    icon: <Globe className="w-3.5 h-3.5" />,
    items: ['S&P 500', 'NASDAQ 100', 'DOW JONES', 'DAX', 'FTSE 100', 'NIKKEI 225']
  },
  {
    label: 'Forex / Commodities',
    icon: <Coins className="w-3.5 h-3.5" />,
    items: ['EURUSD', 'GBPUSD', 'USDJPY', 'XAUUSD']
  },
  {
    label: 'Crypto',
    icon: <Sparkles className="w-3.5 h-3.5" />,
    items: ['BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'BNBUSDT']
  }
];

const timeframes: Timeframe[] = ['1m', '5m', '15m', '1H', '4H', '1D'];

const Analyze: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t } = useTranslation();
  
  const [image, setImage] = useState<string | null>(null);
  const [symbol, setSymbol] = useState('NIFTY 50');
  const [timeframe, setTimeframe] = useState<Timeframe>('15m');
  const [balance, setBalance] = useState('10000');
  const [risk, setRisk] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Preprocessing...');
  
  // Searchable Dropdown State
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredSymbols = useMemo(() => {
    if (!searchQuery) return MARKET_SYMBOLS;
    return MARKET_SYMBOLS.map(group => ({
      ...group,
      items: group.items.filter(item => 
        item.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(group => group.items.length > 0);
  }, [searchQuery]);

  const handleAnalyze = async () => {
    if (!image) return;
    
    setLoading(true);
    setLoadingText('Scanning market structure...');
    
    try {
      setTimeout(() => setLoadingText('Analyzing indicators...'), 2000);
      setTimeout(() => setLoadingText('Generating trade setup...'), 5000);
      
      const result = await analyzeChart(
        image, 
        symbol, 
        timeframe, 
        risk, 
        parseFloat(balance)
      );
      
      navigate(`/results/${result.id}`, { state: { result } });
    } catch (error) {
      console.error(error);
      alert('Failed to analyze chart. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getRiskLabel = (val: number) => {
    if (val <= 2) return 'Very Conservative';
    if (val <= 7) return 'Conservative';
    if (val <= 15) return 'Moderate';
    if (val <= 30) return 'High Risk';
    return 'Very Aggressive';
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-8 space-y-6 text-center animate-in fade-in zoom-in duration-300">
        <div className="relative">
          <div className="w-24 h-24 border-4 border-purple-100 border-t-purple-600 rounded-full animate-spin"></div>
          <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-purple-600 animate-pulse" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{loadingText}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Our AI is crunching the numbers to find high-probability setups.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 dark:bg-gray-900 pb-12">
      <header>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('analyze.title')}</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">{t('analyze.subtitle')}</p>
      </header>

      {/* Image Upload Area */}
      <div 
        onClick={() => !image && fileInputRef.current?.click()}
        className={`relative aspect-video rounded-3xl border-2 border-dashed transition-all flex flex-col items-center justify-center overflow-hidden cursor-pointer ${image ? 'border-purple-600 bg-black' : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-750'}`}
      >
        {image ? (
          <>
            <img src={image} className="w-full h-full object-contain opacity-80" alt="Upload" />
            <button 
              onClick={(e) => { e.stopPropagation(); setImage(null); }}
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/40 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </>
        ) : (
          <>
            <div className="p-4 bg-white dark:bg-gray-700 rounded-2xl shadow-sm mb-3">
              <Upload className="w-8 h-8 text-purple-600" />
            </div>
            <p className="font-bold text-gray-900 dark:text-white">{t('analyze.tap')}</p>
            <p className="text-xs text-gray-400 mt-1">PNG, JPG or JPEG up to 10MB</p>
          </>
        )}
        <input 
          ref={fileInputRef}
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={handleFileSelect} 
        />
      </div>

      {/* Configuration */}
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4">
          {/* Searchable Symbol Selection */}
          <div className="space-y-2 relative">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Symbol</label>
            <div 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl px-4 py-3 font-bold flex justify-between items-center cursor-pointer shadow-sm text-gray-900 dark:text-white"
            >
              <span className="truncate">{symbol}</span>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </div>

            {isDropdownOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsDropdownOpen(false)} 
                />
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col max-h-[350px] animate-in slide-in-from-top-2 duration-200">
                  <div className="p-3 border-b dark:border-gray-700">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        type="text"
                        autoFocus
                        placeholder="Search markets..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full bg-gray-50 dark:bg-gray-700 border-none rounded-xl pl-9 pr-4 py-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-purple-600 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto p-2 no-scrollbar">
                    {filteredSymbols.length > 0 ? (
                      filteredSymbols.map((group) => (
                        <div key={group.label} className="mb-3 last:mb-0">
                          <div className="flex items-center gap-1.5 px-3 mb-1.5">
                            <span className="text-purple-600">{group.icon}</span>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{group.label}</span>
                          </div>
                          <div className="space-y-1">
                            {group.items.map((item) => (
                              <button
                                key={item}
                                onClick={() => {
                                  setSymbol(item);
                                  setIsDropdownOpen(false);
                                  setSearchQuery('');
                                }}
                                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${symbol === item ? 'bg-purple-600 text-white' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                              >
                                {item}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 text-center">
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">No markets found</p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Timeframe</label>
            <div className="grid grid-cols-6 gap-1.5">
              {timeframes.map(tf => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`py-3 text-[10px] font-black rounded-xl transition-all uppercase tracking-widest ${timeframe === tf ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
             <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Account Balance ($)</label>
             <span className="text-sm font-bold text-gray-900 dark:text-white mono">${parseFloat(balance).toLocaleString()}</span>
          </div>
          <input 
            type="number"
            value={balance}
            onChange={(e) => setBalance(e.target.value)}
            className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl px-4 py-3 font-bold mono focus:ring-2 focus:ring-purple-600 outline-none text-gray-900 dark:text-white shadow-sm"
            placeholder="e.g. 10000"
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
             <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Risk per Trade</label>
             <div className="flex flex-col items-end">
               <span className={`text-sm font-bold mono ${risk > 20 ? 'text-red-500' : 'text-purple-600'}`}>{risk}%</span>
               <span className="text-[10px] font-black text-gray-400 uppercase">{getRiskLabel(risk)}</span>
             </div>
          </div>
          <input 
            type="range"
            min="1"
            max="50"
            step="1"
            value={risk}
            onChange={(e) => setRisk(parseFloat(e.target.value))}
            className="w-full accent-purple-600 h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-[0.1em]">
            <span>1% (Safe)</span>
            <span>10% (Mod)</span>
            <span>25% (High)</span>
            <span>50% (Agg)</span>
          </div>

          {risk > 20 && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/50 p-4 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-[10px] font-black text-red-800 dark:text-red-400 uppercase tracking-widest">High Risk Warning</p>
                <p className="text-[11px] text-red-700 dark:text-red-500 font-medium leading-relaxed">
                  High risk selected. This may lead to rapid losses. Please trade carefully as this significantly increases potential drawdowns.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <button 
        disabled={!image}
        onClick={handleAnalyze}
        className={`w-full py-5 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-3 transition-all active:scale-95 ${image ? 'bg-purple-600 text-white shadow-purple-200 dark:shadow-none' : 'bg-gray-200 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed shadow-none'}`}
      >
        <Sparkles className="w-5 h-5" />
        {t('analyze.btn')}
      </button>
    </div>
  );
};

export default Analyze;
