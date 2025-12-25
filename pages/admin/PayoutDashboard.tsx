
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  CreditCard, 
  MoreHorizontal, 
  Loader2, 
  Smartphone, 
  ExternalLink,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { Payout, PayoutStatus } from '../../types';
import { databaseService } from '../../services/databaseService';

const PayoutDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | PayoutStatus>('all');
  const [selectedPayout, setSelectedPayout] = useState<Payout | null>(null);

  useEffect(() => {
    fetchPayouts();
  }, []);

  const fetchPayouts = async () => {
    setIsLoading(true);
    try {
      const data = await databaseService.getAllPayouts();
      setPayouts(data);
    } catch (error) {
      console.error("Failed to fetch payouts", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredPayouts = payouts.filter(p => {
    const matchesSearch = p.userName.toLowerCase().includes(search.toLowerCase()) || p.userEmail.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || p.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: PayoutStatus) => {
    switch (status) {
      case 'paid': return 'text-green-600 bg-green-50 border-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'processing': return 'text-blue-600 bg-blue-50 border-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      case 'pending': return 'text-amber-600 bg-amber-50 border-amber-100 dark:bg-amber-900/20 dark:text-amber-400';
    }
  };

  const handleUpdatePayout = async (status: PayoutStatus, ref?: string, notes?: string) => {
    if (!selectedPayout) return;
    try {
      await databaseService.updatePayoutStatus(selectedPayout.id, status, ref, notes);
      await fetchPayouts();
      setSelectedPayout(null);
    } catch (error) {
      alert("Failed to update payout");
    }
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-500 dark:bg-gray-900 min-h-screen pb-24">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm">
            <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Payouts</h1>
            <p className="text-xs text-gray-500 font-medium">Manage rewards & user withdrawals</p>
          </div>
        </div>
        <div className="bg-purple-50 dark:bg-purple-900/20 px-3 py-1.5 rounded-xl flex items-center gap-2 border border-purple-100 dark:border-purple-800">
           <ShieldCheck className="w-4 h-4 text-purple-600" />
           <span className="text-[10px] font-bold text-purple-600 uppercase tracking-widest">Admin Access</span>
        </div>
      </header>

      {/* Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl pl-11 pr-5 py-3.5 font-medium text-sm focus:ring-2 focus:ring-purple-600 outline-none shadow-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {(['all', 'pending', 'processing', 'paid'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                filter === f 
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-100' 
                : 'bg-white dark:bg-gray-800 text-gray-500 border border-gray-100 dark:border-gray-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Payout List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="flex flex-col items-center py-20 gap-4">
            <Loader2 className="w-8 h-8 text-purple-600 animate-spin" />
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Loading Records...</p>
          </div>
        ) : filteredPayouts.length > 0 ? (
          filteredPayouts.map(p => (
            <div 
              key={p.id}
              className="bg-white dark:bg-gray-800 p-5 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-sm space-y-4 relative overflow-hidden group"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-bold text-gray-900 dark:text-white">{p.userName}</h3>
                  <p className="text-[10px] text-gray-400 font-medium">{p.userEmail}</p>
                </div>
                <div className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold uppercase tracking-widest ${getStatusColor(p.status)}`}>
                  {p.status}
                </div>
              </div>

              <div className="flex justify-between items-end pt-2">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Reward Amount</p>
                  <p className="text-xl font-bold text-purple-600 dark:text-purple-400 mono">₹{p.amount.toLocaleString()}</p>
                </div>
                <button 
                  onClick={() => setSelectedPayout(p)}
                  className="p-3 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all text-gray-400 hover:text-purple-600"
                >
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 space-y-2">
             <AlertCircle className="w-12 h-12 text-gray-200 mx-auto" />
             <p className="text-gray-400 font-medium">No payout records found matching criteria.</p>
          </div>
        )}
      </div>

      {/* Payout Detail Modal */}
      {selectedPayout && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setSelectedPayout(null)} />
          <div className="relative bg-white dark:bg-gray-800 w-full max-w-sm rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
            <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/20">
              <h3 className="font-bold text-gray-900 dark:text-white">Payout Details</h3>
              <button onClick={() => setSelectedPayout(null)} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar">
               {/* User Info */}
               <div className="space-y-1">
                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Recipient</p>
                 <p className="font-bold text-gray-900 dark:text-white">{selectedPayout.userName}</p>
                 <p className="text-xs text-gray-500">{selectedPayout.userEmail}</p>
               </div>

               {/* Bank Details */}
               <div className="p-5 bg-gray-50 dark:bg-gray-700 rounded-3xl space-y-4 border border-gray-100 dark:border-gray-600">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Bank Name</p>
                      <p className="text-sm font-bold text-gray-700 dark:text-gray-200">{selectedPayout.bankSnapshot.bankName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">IFSC</p>
                      <p className="text-sm font-bold text-gray-700 dark:text-gray-200 mono">{selectedPayout.bankSnapshot.ifscCode}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">A/C Number</p>
                    <div className="flex items-center gap-2">
                       <p className="text-sm font-bold text-gray-700 dark:text-gray-200 mono">{selectedPayout.bankSnapshot.accountNumberMasked}</p>
                    </div>
                  </div>
                  {selectedPayout.bankSnapshot.upiId && (
                    <div className="pt-3 border-t dark:border-gray-600">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">UPI ID</p>
                      <p className="text-sm font-bold text-purple-600 dark:text-purple-400 flex items-center gap-2">
                        <Smartphone className="w-3.5 h-3.5" />
                        {selectedPayout.bankSnapshot.upiId}
                      </p>
                    </div>
                  )}
               </div>

               {/* Action Form */}
               <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status Update</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['pending', 'processing', 'paid'] as const).map(s => (
                        <button
                          key={s}
                          onClick={() => handleUpdatePayout(s)}
                          className={`py-2 text-[10px] font-black uppercase tracking-wider rounded-xl border transition-all ${
                            selectedPayout.status === s 
                            ? 'bg-purple-600 text-white border-purple-600' 
                            : 'bg-white dark:bg-gray-800 text-gray-400 border-gray-100 dark:border-gray-700'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Reference ID</label>
                    <input 
                      type="text"
                      defaultValue={selectedPayout.referenceId}
                      onBlur={(e) => handleUpdatePayout(selectedPayout.status, e.target.value)}
                      placeholder="e.g. TRN12345678"
                      className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-xl px-4 py-3 text-sm font-bold mono focus:ring-1 focus:ring-purple-600 outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Admin Notes</label>
                    <textarea 
                      defaultValue={selectedPayout.adminNotes}
                      onBlur={(e) => handleUpdatePayout(selectedPayout.status, selectedPayout.referenceId, e.target.value)}
                      placeholder="Add internal notes here..."
                      className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-xl px-4 py-3 text-sm font-medium focus:ring-1 focus:ring-purple-600 outline-none min-h-[80px]"
                    />
                  </div>
               </div>
            </div>

            <div className="p-6 border-t dark:border-gray-700 bg-gray-50 dark:bg-gray-900/20">
              <button 
                onClick={() => setSelectedPayout(null)}
                className="w-full py-4 bg-purple-600 text-white font-bold rounded-2xl active:scale-95 transition-all shadow-lg shadow-purple-100"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const X = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default PayoutDashboard;
