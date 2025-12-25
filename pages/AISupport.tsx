
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Send, Bot, User, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'model';
  content: string;
}

const QUICK_QUESTIONS = [
  "How many analyses can I run?",
  "What is included in Pro?",
  "How do subscriptions work?",
  "How to upload a chart?"
];

const AISupport: React.FC = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      content: "Hi there! I'm MarketIQ Support AI. How can I help you understand our features or manage your account today?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim() || isLoading) return;

    // Fix: Explicitly type the new messages array to avoid widening 'role' to string
    const newMessages: Message[] = [...messages, { role: 'user', content: messageText }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      // Fix: Use direct process.env.API_KEY as per guidelines
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are MarketIQ Support AI. 
          You help users understand app features, pricing, subscriptions, and usage.
          You do NOT give trading advice, stock tips, or buy/sell signals.
          You respond clearly and politely in a professional yet friendly tone.
          If user asks for financial advice or "what should I buy?", remind them that MarketIQ analysis is for educational purposes only and they should consult a professional advisor.
          Pricing info: Free (1 analysis/day), Pro ($19.99/mo or ₹2000/mo, with quarterly/six-month/yearly discounts). 
          Pro features: Unlimited analyses, all timeframes, pro AI insights, priority support.`,
        },
      });

      // Send the whole history for context
      const response = await chat.sendMessage({ 
        message: messageText 
      });

      const reply = response.text || "I'm sorry, I couldn't process that. Please try again.";
      setMessages(prev => [...prev, { role: 'model', content: reply }]);
    } catch (error) {
      console.error('AI Support Error:', error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        content: "I'm having trouble connecting right now. Please check your connection and try again." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-gray-50 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-100">
              <Bot className="text-white w-6 h-6" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900">AI Support</h2>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">24/7 Online</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar"
      >
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-gray-900' : 'bg-purple-600'}`}>
                {msg.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                ? 'bg-gray-900 text-white rounded-tr-none' 
                : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'
              }`}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-in fade-in duration-300">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-purple-600 animate-spin" />
                <span className="text-xs text-gray-400 font-medium">AI is thinking...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="bg-white border-t p-4 space-y-4">
        {messages.length === 1 && (
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 px-1">
            {QUICK_QUESTIONS.map((q, i) => (
              <button 
                key={i}
                onClick={() => handleSend(q)}
                className="whitespace-nowrap bg-purple-50 text-purple-600 px-4 py-2 rounded-full text-xs font-bold border border-purple-100 hover:bg-purple-100 transition-colors active:scale-95"
              >
                {q}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your question..."
            className="flex-1 bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 text-sm focus:ring-2 focus:ring-purple-600 outline-none transition-all"
          />
          <button 
            disabled={!input.trim() || isLoading}
            onClick={() => handleSend()}
            className={`p-3.5 rounded-2xl transition-all active:scale-90 ${
              input.trim() && !isLoading 
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-100' 
              : 'bg-gray-100 text-gray-300'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <div className="flex items-center justify-center gap-1.5 text-[9px] text-gray-400 font-bold uppercase tracking-widest text-center">
          <AlertCircle className="w-3 h-3" />
          Educational Support Only • No Trading Advice
        </div>
      </div>
    </div>
  );
};

export default AISupport;
