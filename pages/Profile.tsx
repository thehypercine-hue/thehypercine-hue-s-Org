
import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User as UserIcon, Settings, CreditCard, HelpCircle, LogOut, ChevronRight, Star, Share2, CheckCircle2, Award } from 'lucide-react';
import { User } from '../types';
import Modal from '../components/Modal';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  // Mock User Data - in production, this would come from a Context or Global State
  const user: User = useMemo(() => ({
    id: 'user_123',
    name: 'Alex Thompson',
    email: 'alex.t@example.com',
    role: 'user',
    avatarUrl: undefined,
    isPremium: false,
    isEmailVerified: true,
    preferences: {
      accountBalance: 10000,
      defaultRisk: 1,
      preferredTimeframe: '15m',
      theme: 'light',
      preferredLanguage: 'en',
      appLock: {
        enabled: false,
        method: 'device',
        timer: '0'
      },
      notifications: { analysisComplete: true, dailyLimit: true, promotions: false }
    },
    referralCode: 'MKIQ-ALEX-4821',
    referralCount: 12,
    bonusAnalyses: 36,
    hasCompletedFirstAnalysis: true,
    hasSharedReferral: false
  }), []);

  const completionStats = useMemo(() => {
    let score = 0;
    if (user.avatarUrl) score += 30;
    if (user.name) score += 20;
    if (user.isEmailVerified) score += 20;
    if (user.hasCompletedFirstAnalysis) score += 20;
    if (user.hasSharedReferral) score += 10;
    return score;
  }, [user]);

  const handleSettingsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate('/settings');
  };

  const menuItems = [
    { 
      icon: <Settings className="w-5 h-5 text-gray-400" />, 
      label: 'Preferences', 
      value: 'Technical',
      path: '/settings/preferences'
    },
    { 
      icon: <CreditCard className="w-5 h-5 text-gray-400" />, 
      label: 'Subscription', 
      value: 'Free Plan',
      path: '/settings/subscription'
    },
    { 
      icon: <Share2 className="w-5 h-5 text-gray-400" />, 
      label: 'Refer & Earn', 
      value: 'Earn Bonuses',
      path: '/refer'
    },
    { 
      icon: <HelpCircle className="w-5 h-5 text-gray-400" />, 
      label: 'Help Center', 
      value: '',
      path: '/help'
    },
  ];

  const handleLogoutConfirm = () => {
    setIsLogoutModalOpen(false);
    navigate('/login');
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12 dark:bg-gray-900">
      {/* Header */}
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="relative group">
          <div className="w-24 h-24 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-sm overflow-hidden">
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <UserIcon className="w-12 h-12 text-purple-600" />
            )}
          </div>
          <button 
            onClick={handleSettingsClick}
            className="absolute bottom-0 right-0 bg-white dark:bg-gray-800 p-2 rounded-full shadow-md border border-gray-100 dark:border-gray-700 hover:bg-purple-50 dark:hover:bg-gray-700 active:scale-90 transition-all z-20 cursor-pointer flex items-center justify-center"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4 text-purple-600" />
          </button>
        </div>
        <div>
          <div className="flex items-center justify-center gap-1">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user.name}</h2>
            {user.isEmailVerified && <CheckCircle2 className="w-4 h-4 text-blue-500" />}
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{user.email}</p>
        </div>
      </div>

      {/* Profile Completion Bar */}
      <div className="bg-white dark:bg-gray-800 p-5 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Profile Completion</span>
          </div>
          <span className="text-xs font-bold text-purple-600">{completionStats}%</span>
        </div>
        <div className="w-full h-2.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-indigo-600 transition-all duration-1000" 
            style={{ width: `${completionStats}%` }}
          />
        </div>
        {completionStats < 100 && (
          <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium italic text-center">
            Complete your profile to unlock better experience
          </p>
        )}
      </div>

      {/* Pro Membership Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-[2rem] shadow-xl shadow-purple-100 dark:shadow-none relative overflow-hidden group">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
        <div className="flex justify-between items-start relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
              <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest">Upgrade to Pro</span>
            </div>
            <h3 className="text-white font-bold text-lg leading-tight">Unlock AI Pro &<br />Custom Timeframes</h3>
          </div>
          <button 
            onClick={() => navigate('/subscription')}
            className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-lg border border-white/20 hover:bg-white/30 active:scale-95 transition-all cursor-pointer"
          >
            View Plans
          </button>
        </div>
      </div>

      {/* Menu List */}
      <div className="space-y-3">
        {menuItems.map((item, idx) => (
          <div 
            key={idx} 
            onClick={() => navigate(item.path)}
            className="flex items-center justify-between p-5 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm active:scale-95 transition-all cursor-pointer hover:border-purple-100 dark:hover:border-purple-900 group"
          >
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-gray-50 dark:bg-gray-700 rounded-xl group-hover:bg-purple-50 dark:group-hover:bg-purple-900/20 transition-colors">
                {item.icon}
              </div>
              <span className="font-bold text-gray-700 dark:text-gray-300">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 dark:text-gray-500 font-bold">{item.value}</span>
              <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600" />
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={() => setIsLogoutModalOpen(true)}
        className="w-full flex items-center justify-center gap-2 py-4 text-red-500 font-bold bg-red-50 dark:bg-red-900/10 rounded-2xl active:scale-95 transition-all hover:bg-red-100 dark:hover:bg-red-900/20 shadow-sm cursor-pointer"
      >
        <LogOut className="w-5 h-5" />
        Log Out
      </button>

      <p className="text-center text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-[0.2em]">
        MarketIQ v1.0.4
      </p>

      <Modal 
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleLogoutConfirm}
        title="Logout Confirmation"
        message="Are you sure you want to log out of MarketIQ? We'll see you next trade!"
        confirmLabel="Logout"
        confirmVariant="danger"
      />
    </div>
  );
};

export default Profile;
