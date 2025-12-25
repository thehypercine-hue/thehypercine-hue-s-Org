
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Analyze from './pages/Analyze';
import Results from './pages/Results';
import Calculator from './pages/Calculator';
import Profile from './pages/Profile';
import Help from './pages/Help';
import SubscriptionPlans from './pages/SubscriptionPlans';
import Preferences from './pages/settings/Preferences';
import SubscriptionStatus from './pages/settings/SubscriptionStatus';
import Payment from './pages/Payment';
import AISupport from './pages/AISupport';
import ReferralPage from './pages/Referral';
import SettingsMain from './pages/settings/SettingsMain';
import EditProfile from './pages/settings/EditProfile';
import Notifications from './pages/settings/Notifications';
import DeleteAccount from './pages/settings/DeleteAccount';
import Guide from './pages/Guide';
import BankDetailsPage from './pages/settings/BankDetails';
import PayoutDashboard from './pages/admin/PayoutDashboard';
import LanguageSelection from './pages/settings/Language';
import AppLockPage from './pages/settings/AppLock';
import Unlock from './pages/Unlock';
import HistoryList from './pages/HistoryList';
import Welcome from './pages/auth/Welcome';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import Onboarding from './pages/Onboarding';
import { LanguageProvider } from './services/i18n';
import AppLockGate from './components/AppLockGate';
import AuthGuard from './components/AuthGuard';

const App: React.FC = () => {
  useEffect(() => {
    // Capture referral code from URL
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref) {
      console.log('Referral detected:', ref);
      localStorage.setItem('mkiq_pending_ref', ref);
    }
  }, []);

  return (
    <LanguageProvider>
      <Router>
        <AppLockGate>
          <Routes>
            {/* Public Auth Routes */}
            <Route path="/auth" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            
            <Route path="/unlock" element={<Unlock />} />
            
            {/* Protected Application Routes */}
            <Route path="/" element={<AuthGuard><Layout><Navigate to="/dashboard" replace /></Layout></AuthGuard>} />
            <Route path="/dashboard" element={<AuthGuard><Layout><Dashboard /></Layout></AuthGuard>} />
            <Route path="/onboarding" element={<AuthGuard><Onboarding /></AuthGuard>} />
            <Route path="/history" element={<AuthGuard><Layout><HistoryList /></Layout></AuthGuard>} />
            <Route path="/analyze" element={<AuthGuard><Layout><Analyze /></Layout></AuthGuard>} />
            <Route path="/results/:analysisId" element={<AuthGuard><Layout><Results /></Layout></AuthGuard>} />
            <Route path="/calculator" element={<AuthGuard><Layout><Calculator /></Layout></AuthGuard>} />
            <Route path="/profile" element={<AuthGuard><Layout><Profile /></Layout></AuthGuard>} />
            <Route path="/guide" element={<AuthGuard><Layout><Guide /></Layout></AuthGuard>} />
            <Route path="/settings" element={<AuthGuard><Layout><SettingsMain /></Layout></AuthGuard>} />
            <Route path="/settings/profile" element={<AuthGuard><Layout><EditProfile /></Layout></AuthGuard>} />
            <Route path="/settings/notifications" element={<AuthGuard><Layout><Notifications /></Layout></AuthGuard>} />
            <Route path="/settings/bank-details" element={<AuthGuard><Layout><BankDetailsPage /></Layout></AuthGuard>} />
            <Route path="/settings/language" element={<AuthGuard><Layout><LanguageSelection /></Layout></AuthGuard>} />
            <Route path="/settings/app-lock" element={<AuthGuard><Layout><AppLockPage /></Layout></AuthGuard>} />
            <Route path="/settings/delete-account" element={<AuthGuard><Layout><DeleteAccount /></Layout></AuthGuard>} />
            <Route path="/refer" element={<AuthGuard><Layout><ReferralPage /></Layout></AuthGuard>} />
            <Route path="/help" element={<AuthGuard><Layout><Help /></Layout></AuthGuard>} />
            <Route path="/ai-support" element={<AuthGuard><Layout><AISupport /></Layout></AuthGuard>} />
            <Route path="/subscription" element={<AuthGuard><Layout><SubscriptionPlans /></Layout></AuthGuard>} />
            <Route path="/payment" element={<AuthGuard><Layout><Payment /></Layout></AuthGuard>} />
            <Route path="/settings/preferences" element={<AuthGuard><Layout><Preferences /></Layout></AuthGuard>} />
            <Route path="/settings/subscription" element={<AuthGuard><Layout><SubscriptionStatus /></Layout></AuthGuard>} />
            
            {/* Admin Routes */}
            <Route path="/admin/payouts" element={<AuthGuard><Layout><PayoutDashboard /></Layout></AuthGuard>} />

            {/* Default fallback */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AppLockGate>
      </Router>
    </LanguageProvider>
  );
};

export default App;
