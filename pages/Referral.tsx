
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Copy, 
  Share2, 
  Gift, 
  Users, 
  Award, 
  CheckCircle2, 
  Trophy,
  Zap,
  ArrowRight
} from 'lucide-react';

const ReferralPage: React.FC = () => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  
  // Mock data - In production, this comes from the User context/Supabase
  const userStats = {
    referralCode: 'MKIQ-ALEX-4821',
    referralCount: 12,
    bonusAnalyses: 36,
    proDaysEarned: 0,
    isPremium: false
  };

  const referralLink = `https://marketiq.app?ref=${userStats.referralCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(userStats.referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const shareData = {
      title: 'MarketIQ - AI Trading Intelligence',
      text: `🚀 MarketIQ – AI Trading Intelligence\nGet AI-powered chart analysis & risk management.\nJoin using my referral and get bonus access 👇\n${referralLink}`,
      url: referralLink
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        handleCopy();
        alert('Referral link copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-12">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 active:scale-95 transition-all">
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Refer & Earn</h1>
          <p className="text-xs text-gray-500 font-medium">Invite friends, unlock bonuses</p>
        </div>
      </header>

      {/* Rewards Overview */}
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 p-6 rounded-[2.5rem] shadow-xl shadow-purple-100 text-white relative overflow-hidden group">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-300 fill-yellow-300" />
            <span className="text-[10px] font-black uppercase tracking-widest">Rewards Dashboard</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-purple-100 text-[10px] font-bold uppercase tracking-wider mb-1">Total Referrals</p>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-200" />
                <span className="text-2xl font-bold mono">{userStats.referralCount}</span>
              </div>
            </div>
            <div>
              <p className="text-purple-100 text-[10px] font-bold uppercase tracking-wider mb-1">Bonus Earned</p>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                <span className="text-2xl font-bold mono">{userStats.bonusAnalyses}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex justify-between items-center">
            <p className="text-xs text-purple-100">
              {userStats.isPremium ? '+7 Days Pro / friend' : '+3 Analyses / friend'}
            </p>
            <div className="flex items-center gap-1 text-[10px] font-bold bg-white/20 px-2 py-1 rounded-lg">
              <CheckCircle2 className="w-3 h-3 text-green-300" /> Status: Verified
            </div>
          </div>
        </div>
      </div>

      {/* Referral Link Card */}
      <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-2">
            <Gift className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="font-bold text-gray-900">Share your link</h3>
          <p className="text-xs text-gray-500">Your friend gets 1 bonus analysis upon signup.</p>
        </div>

        <div className="bg-gray-50 p-4 rounded-2xl flex items-center justify-between group">
          <div className="overflow-hidden">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Your Referral Code</p>
            <p className="text-sm font-bold text-gray-900 mono truncate">{userStats.referralCode}</p>
          </div>
          <button 
            onClick={handleCopy}
            className={`p-3 rounded-xl transition-all active:scale-90 ${copied ? 'bg-green-500 text-white' : 'bg-white shadow-sm border border-gray-100 text-purple-600'}`}
          >
            {copied ? <CheckCircle2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>

        <button 
          onClick={handleShare}
          className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold shadow-xl shadow-gray-200 flex items-center justify-center gap-2 active:scale-95 transition-all group"
        >
          <Share2 className="w-5 h-5" />
          Invite Friends
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Reward Tiers */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">How it works</h3>
        <div className="space-y-3">
          {[
            { 
              step: '1', 
              title: 'Share link', 
              desc: 'Invite friends to MarketIQ via your link or code.',
              icon: <Share2 className="w-4 h-4" /> 
            },
            { 
              step: '2', 
              title: 'They signup', 
              desc: 'Your friend creates a free account.',
              icon: <Users className="w-4 h-4" /> 
            },
            { 
              step: '3', 
              title: 'Both get rewards', 
              desc: 'You get +3 analyses, they get +1.',
              icon: <Award className="w-4 h-4" /> 
            }
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="w-8 h-8 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs">
                {item.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">{item.title}</p>
                <p className="text-[11px] text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-[10px] text-gray-400 px-6 font-medium">
        Rewards are credited instantly after verification. 
        MarketIQ reserves the right to revoke rewards in case of fraudulent activity.
      </p>
    </div>
  );
};

export default ReferralPage;
