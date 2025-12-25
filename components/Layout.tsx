
import React, { useState, useEffect, useMemo } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Home, 
  LineChart, 
  Calculator, 
  User, 
  Menu, 
  X, 
  Settings, 
  CreditCard, 
  Share2, 
  HelpCircle, 
  LogOut, 
  BookOpen,
  ShieldAlert,
  Globe
} from 'lucide-react';
import Modal from './Modal';
import { UserRole } from '../types';
import { useTranslation } from '../services/i18n';
import { authService } from '../services/authService';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const user = authService.getUser();
  const userRole: UserRole = user?.role || 'user'; 

  // Basic theme application logic
  useEffect(() => {
    const savedTheme = localStorage.getItem('mkiq_theme') || 'light';
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuNavigation = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const handleLogoutConfirm = () => {
    authService.logout();
    setIsLogoutModalOpen(false);
    setIsMenuOpen(false);
    navigate('/auth');
  };

  const menuItems = useMemo(() => {
    const items = [
      { label: 'Settings', icon: <Settings className="w-5 h-5" />, path: '/settings' },
      { label: 'Language', icon: <Globe className="w-5 h-5" />, path: '/settings/language' },
      { label: 'Subscription', icon: <CreditCard className="w-5 h-5" />, path: '/subscription' },
      { label: 'Refer & Earn', icon: <Share2 className="w-5 h-5" />, path: '/refer' },
      { label: 'AI Guide', icon: <BookOpen className="w-5 h-5" />, path: '/guide' },
      { label: 'Help Center', icon: <HelpCircle className="w-5 h-5" />, path: '/help' },
    ];

    if (userRole === 'admin') {
      items.push({ label: 'Payout Dashboard', icon: <ShieldAlert className="w-5 h-5 text-purple-600" />, path: '/admin/payouts' });
    }

    return items;
  }, [userRole]);

  return (
    <div className="flex flex-col min-h-screen pb-20 bg-gray-50 dark:bg-gray-900 max-w-md mx-auto relative shadow-xl overflow-hidden border-x border-gray-200 dark:border-gray-800">
      {/* Top Header */}
      <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 px-6 py-4 flex justify-between items-center sticky top-0 z-[60]">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center shadow-sm">
            <LineChart className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">MarketIQ</span>
        </div>
        <button 
          onClick={toggleMenu}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors active:scale-90 cursor-pointer relative z-[70]"
          aria-label="Open Menu"
        >
          <Menu className="w-6 h-6 text-gray-600 dark:text-gray-300" />
        </button>
      </header>

      {/* Slide-in Menu Overlay */}
      {isMenuOpen && (
        <div className="absolute inset-0 z-[100] animate-in fade-in duration-200">
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-[80%] bg-white dark:bg-gray-800 shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col z-[110]">
            <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center">
              <span className="font-bold text-gray-900 dark:text-white">Menu</span>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full cursor-pointer">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>
            
            <div className="flex-1 p-6 space-y-2 overflow-y-auto no-scrollbar text-left">
              <div className="pb-4 border-b border-gray-100 dark:border-gray-700 mb-4">
                 <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Signed in as</p>
                 <p className="font-bold text-gray-900 dark:text-white truncate">{user?.name || 'User'}</p>
              </div>

              {menuItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleMenuNavigation(item.path)}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-purple-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all font-semibold cursor-pointer text-left group"
                >
                  <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-xl group-hover:bg-purple-100 transition-colors">
                    {item.icon}
                  </div>
                  {item.label}
                </button>
              ))}
            </div>

            <div className="p-6 border-t dark:border-gray-700">
              <button 
                onClick={() => setIsLogoutModalOpen(true)}
                className="w-full flex items-center gap-4 p-4 rounded-2xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 font-bold transition-all cursor-pointer text-left"
              >
                <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-xl">
                  <LogOut className="w-5 h-5" />
                </div>
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar relative z-10">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white dark:bg-gray-800 border-t dark:border-gray-700 fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50 flex justify-around items-center py-3 px-2">
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-purple-600' : 'text-gray-400 dark:text-gray-500'}`}
        >
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium uppercase tracking-wider">{t('nav.home')}</span>
        </NavLink>
        <NavLink 
          to="/analyze" 
          className={({ isActive }) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-purple-600' : 'text-gray-400 dark:text-gray-500'}`}
        >
          <div className="bg-purple-600 text-white p-2 rounded-xl -mt-8 shadow-lg shadow-purple-200 active:scale-90 transition-transform">
            <LineChart className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-medium uppercase tracking-wider mt-1">{t('nav.analyze')}</span>
        </NavLink>
        <NavLink 
          to="/calculator" 
          className={({ isActive }) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-purple-600' : 'text-gray-400 dark:text-gray-500'}`}
        >
          <Calculator className="w-6 h-6" />
          <span className="text-[10px] font-medium uppercase tracking-wider">{t('nav.calc')}</span>
        </NavLink>
        <NavLink 
          to="/profile" 
          className={({ isActive }) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-purple-600' : 'text-gray-400 dark:text-gray-500'}`}
        >
          <User className="w-6 h-6" />
          <span className="text-[10px] font-medium uppercase tracking-wider">{t('nav.profile')}</span>
        </NavLink>
      </nav>

      <Modal 
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleLogoutConfirm}
        title="Logout Confirmation"
        message="Are you sure you want to sign out of MarketIQ? Your active sessions will be closed."
        confirmLabel="Logout"
        confirmVariant="danger"
      />
    </div>
  );
};

export default Layout;
