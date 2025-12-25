
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  CreditCard, 
  Calendar, 
  ShieldCheck, 
  History, 
  Zap, 
  ExternalLink,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { databaseService } from '../../services/databaseService';
import { PaymentRecord } from '../../types';

const SubscriptionStatus: React.FC = () => {
  const navigate = useNavigate();
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const mockUserId = 'user_123';
  const isPremium = localStorage.getItem('mkiq_user') ? JSON.parse(localStorage.getItem('mkiq_user')!).isPremium : false;

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const history = await databaseService.getPaymentHistory(mockUserId);
        setPayments(history);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 dark:bg-gray-900 pb-20">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-95">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Subscription</h1>
          <p className="text-xs text-gray-500 font-medium">Manage your plan and billing</p>
        </div>
      </header>

      {/* Plan Card */}
      <div className={`p-8 rounded-[2.5rem] border ${isPremium ? 'border-purple-200 bg-purple-50/50 dark:bg-purple-900/10 dark:border-purple-900/20 shadow-xl shadow-purple-100/50' : 'border-gray-100 bg-white dark:bg-gray-800 shadow-sm'} relative overflow-hidden group`}>
        {isPremium && <Zap className="absolute top-6 right-6 w-12 h-12 text-purple-600 opacity-10 animate-pulse" />}
        
        <div className="flex items-center gap-4 mb-8">
          <div className={`p-3 rounded-2xl shadow-sm ${isPremium ? 'bg-purple-600' : 'bg-gray-100'}`}>
            <ShieldCheck className={`w-8 h-8 ${isPremium ? 'text-white' : 'text-gray-400'}`} />
          </div>
          <div>
            <h3 className={`text-xl font-black ${isPremium ? 'text-purple-600' : 'text-gray-900 dark:text-white'} uppercase tracking-tight`}>
              {isPremium ? 'PRO Tier' : 'FREE Starter'}
            </h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-black">Active Account</p>
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-400 font-bold uppercase tracking-widest flex items-center gap-2"><CreditCard className="w-4 h-4" /> Payment Cycle</span>
            <span className="font-bold text-gray-900 dark:text-gray-100">
              {payments[0]?.billingCycle.toUpperCase() || 'N/A'}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-400 font-bold uppercase tracking-widest flex items-center gap-2"><Calendar className="w-4 h-4" /> Status</span>
            <span className={`font-bold ${isPremium ? 'text-green-600' : 'text-gray-900 dark:text-gray-100'}`}>
              {isPremium ? 'Subscribed' : 'No Active Billing'}
            </span>
          </div>
        </div>
      </div>

      {/* Payment History */}
      <div className="space-y-4">
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] px-1">Payment History</h3>
        
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-6 h-6 text-purple-600 animate-spin" />
          </div>
        ) : payments.length > 0 ? (
          <div className="space-y-3">
            {payments.map((p) => (
              <div 
                key={p.id}
                className="bg-white dark:bg-gray-800 p-5 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm flex items-center justify-between group active:scale-[0.98] transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 dark:bg-gray-700 rounded-xl flex items-center justify-center">
                    <History className="w-5 h-5 text-gray-400" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-gray-100 text-sm">₹{p.amount.toLocaleString()}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{new Date(p.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black uppercase text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-lg">Success</span>
                  <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-purple-600 transition-colors cursor-pointer" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 space-y-2 bg-gray-50 dark:bg-gray-800/50 rounded-[2rem] border border-gray-100 dark:border-gray-700">
            <History className="w-8 h-8 text-gray-200 mx-auto" />
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">No previous transactions</p>
          </div>
        )}
      </div>

      <div className="pt-4 space-y-3">
        {!isPremium && (
          <button 
            onClick={() => navigate('/subscription')}
            className="w-full bg-purple-600 text-white py-5 rounded-2xl font-bold shadow-xl shadow-purple-100 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            Upgrade to Pro <ChevronRight className="w-4 h-4" />
          </button>
        )}
        <p className="text-center text-[10px] text-gray-400 px-6 leading-relaxed">
          Manage your subscription and billing information. Invoices are generated automatically after each successful payment.
        </p>
      </div>
    </div>
  );
};

export default SubscriptionStatus;
