
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, BookOpen, Bot, Search, Sparkles, Zap, Shield, TrendingUp } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const Guide: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);

  const concepts = [
    { name: 'Market Bias', icon: <TrendingUp className="w-4 h-4 text-blue-500" />, desc: 'Understanding Bullish vs Bearish' },
    { name: 'Risk Reward', icon: <Zap className="w-4 h-4 text-purple-500" />, desc: 'Balancing potential gain vs loss' },
    { name: 'Stop Loss', icon: <Shield className="w-4 h-4 text-red-500" />, desc: 'Protecting your capital' },
    { name: 'Entry Zone', icon: <Sparkles className="w-4 h-4 text-green-500" />, desc: 'When to enter a high-prob trade' },
  ];

  const askAI = async (term: string) => {
    setLoading(true);
    setExplanation(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Explain the trading term "${term}" in the context of professional technical analysis. Keep it concise, educational, and suitable for a mobile trading app user. Do not give financial advice.`,
        config: {
          systemInstruction: 'You are a professional trading educator for MarketIQ. Explain concepts clearly and practically.'
        }
      });
      setExplanation(response.text || "I couldn't generate an explanation. Please try another term.");
    } catch (error) {
      setExplanation("Sorry, I encountered an error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 dark:bg-gray-900 pb-12">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-90 cursor-pointer">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">AI Trading Guide</h1>
          <p className="text-xs text-gray-500 font-medium">Learn concepts powered by Gemini</p>
        </div>
      </header>

      {/* Search AI */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && askAI(search)}
            placeholder="Ask AI about a term (e.g. RSI)..."
            className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl pl-12 pr-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none shadow-sm"
          />
          <button 
            onClick={() => askAI(search)}
            disabled={!search.trim() || loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-purple-600 rounded-xl text-white active:scale-90 transition-all disabled:opacity-50"
          >
            <Bot className="w-5 h-5" />
          </button>
        </div>

        {loading && (
          <div className="bg-purple-50 dark:bg-purple-900/10 p-6 rounded-3xl border border-purple-100 dark:border-purple-900/20 flex flex-col items-center gap-3 animate-pulse">
            <Bot className="w-8 h-8 text-purple-600 animate-bounce" />
            <p className="text-xs font-bold text-purple-600 uppercase tracking-widest">AI is explaining...</p>
          </div>
        )}

        {explanation && !loading && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center gap-2 mb-3">
              <Bot className="w-5 h-5 text-purple-600" />
              <span className="text-xs font-black text-purple-600 uppercase tracking-widest">AI Explanation</span>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed italic">
              "{explanation}"
            </p>
            <div className="mt-4 pt-4 border-t dark:border-gray-700 flex justify-end">
              <button onClick={() => setExplanation(null)} className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Close</button>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Concepts */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Quick Concepts</h3>
        <div className="grid grid-cols-2 gap-3">
          {concepts.map((c, i) => (
            <button 
              key={i}
              onClick={() => askAI(c.name)}
              className="flex flex-col items-start p-5 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm hover:border-purple-100 dark:hover:border-purple-900 transition-all active:scale-[0.98] text-left"
            >
              <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-xl mb-3">
                {c.icon}
              </div>
              <p className="font-bold text-gray-900 dark:text-gray-100 text-sm mb-1">{c.name}</p>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium leading-tight">{c.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-[2rem] border border-gray-100 dark:border-gray-700 flex items-start gap-4">
        <div className="p-3 bg-white dark:bg-gray-800 rounded-2xl shadow-sm">
          <BookOpen className="w-6 h-6 text-purple-600" />
        </div>
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white text-sm">Learning Portal</h4>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            New to trading? Our AI Guide helps you understand complex chart patterns and risk management strategies.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Guide;
