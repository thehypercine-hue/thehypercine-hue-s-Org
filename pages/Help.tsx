
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MessageSquare, Book, Bot, Sparkles } from 'lucide-react';

const Help: React.FC = () => {
  const navigate = useNavigate();

  const faqs = [
    { q: "How does the AI analyze charts?", a: "MarketIQ uses advanced computer vision models to identify price action patterns, trend bias, and key indicators like EMA and RSI directly from your screenshots." },
    { q: "What markets are supported?", a: "We currently support NIFTY 50, BANKNIFTY, SENSEX, and major Crypto pairs like BTC/USDT." },
    { q: "Is this financial advice?", a: "No. All analyses are for educational purposes only. Trading involves significant risk." }
  ];

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-all active:scale-95">
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Help Center</h1>
      </header>

      <div className="space-y-4">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Frequently Asked</h2>
        {faqs.map((faq, i) => (
          <div key={i} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm hover:border-purple-100 transition-colors">
            <p className="font-bold text-gray-900 mb-2">{faq.q}</p>
            <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Support Options</h2>
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => navigate('/ai-support')}
            className="group flex flex-col items-center justify-center p-6 bg-purple-600 rounded-[2rem] text-white gap-3 shadow-lg shadow-purple-100 transition-all active:scale-95 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-2 bg-white/10 rounded-bl-xl">
              <Sparkles className="w-3 h-3" />
            </div>
            <div className="p-3 bg-white/20 rounded-2xl group-hover:scale-110 transition-transform">
              <Bot className="w-6 h-6" />
            </div>
            <div className="text-center">
              <span className="text-xs font-black uppercase tracking-widest block">AI Support</span>
              <span className="text-[10px] opacity-70 font-medium">24/7 Bot</span>
            </div>
          </button>
          
          <button className="flex flex-col items-center justify-center p-6 bg-white rounded-[2rem] border border-gray-100 text-gray-600 gap-3 shadow-sm hover:border-purple-200 transition-all active:scale-95">
            <div className="p-3 bg-gray-50 rounded-2xl">
              <Book className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-center">
              <span className="text-xs font-black uppercase tracking-widest block">User Guides</span>
              <span className="text-[10px] text-gray-400 font-medium">Documentation</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Help;
