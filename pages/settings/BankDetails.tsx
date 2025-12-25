
import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Landmark, 
  ShieldCheck, 
  Lock, 
  Save, 
  Edit3, 
  AlertCircle,
  Smartphone,
  CheckCircle2,
  X,
  History,
  Loader2
} from 'lucide-react';
import { BankDetails } from '../../types';
import { databaseService } from '../../services/databaseService';

const BankDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState('');
  
  const mockUserId = 'user_123'; // In real app, get from auth context

  const [details, setDetails] = useState<BankDetails | null>(null);

  const [form, setForm] = useState<BankDetails>({
    accountHolderName: '',
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    accountType: 'Savings',
    upiId: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const data = await databaseService.getBankDetails(mockUserId);
        if (data) {
          setDetails(data);
        } else {
          setIsEditing(true); // Switch to edit mode if no data exists
        }
      } catch (error) {
        console.error("Failed to fetch bank details", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, [mockUserId]);

  const validateField = (name: string, value: string) => {
    let error = '';
    switch (name) {
      case 'accountHolderName':
        if (!value.trim()) error = 'Account holder name is required';
        break;
      case 'bankName':
        if (!value.trim()) error = 'Bank name is required';
        break;
      case 'accountNumber':
        if (!value) error = 'Account number is required';
        else if (!/^\d+$/.test(value)) error = 'Must be numeric only';
        else if (value.length < 9 || value.length > 18) error = 'Must be 9-18 digits';
        break;
      case 'ifscCode':
        if (!value) error = 'IFSC code is required';
        else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(value)) error = 'Invalid IFSC code (e.g. HDFC0001234)';
        break;
      case 'upiId':
        if (value && !/^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/.test(value)) error = 'Invalid UPI ID format (e.g. name@okaxis)';
        break;
    }
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const isFormValid = useMemo(() => {
    return (
      form.accountHolderName.trim() !== '' &&
      form.bankName.trim() !== '' &&
      form.accountNumber !== '' &&
      form.ifscCode !== '' &&
      Object.values(errors).every(err => !err)
    );
  }, [form, errors]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let finalValue = value;

    if (name === 'accountNumber') finalValue = value.replace(/\D/g, '');
    if (name === 'ifscCode') finalValue = value.toUpperCase();

    setForm(prev => ({ ...prev, [name]: finalValue }));
    validateField(name, finalValue);
  };

  const handleEdit = () => {
    setForm({
      accountHolderName: details?.accountHolderName || '',
      bankName: details?.bankName || '',
      accountNumber: '', // Force re-entry for security
      ifscCode: details?.ifscCode || '',
      accountType: details?.accountType || 'Savings',
      upiId: details?.upiId || ''
    });
    setErrors({});
    setIsEditing(true);
  };

  const handlePreSave = () => {
    if (isFormValid) {
      setShowOtpModal(true);
    }
  };

  const confirmSave = async () => {
    if (otp !== '123456') {
      alert("Invalid OTP. Use 123456 for this demo.");
      return;
    }
    
    setIsSaving(true);
    setShowOtpModal(false);
    
    try {
      await databaseService.saveBankDetails(mockUserId, form);
      const updated = await databaseService.getBankDetails(mockUserId);
      setDetails(updated);
      setIsEditing(false);
      alert("Bank details encrypted and saved successfully.");
    } catch (error) {
      alert("Failed to save bank details. Please try again.");
    } finally {
      setIsSaving(false);
      setOtp('');
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="w-8 h-8 text-purple-600 animate-spin" />
        <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Securing Connection...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 dark:bg-gray-900 pb-20">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-90">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Bank Details</h1>
          <p className="text-xs text-gray-500 font-medium">For rewards and payouts</p>
        </div>
      </header>

      {/* Security Banner */}
      <div className="bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-900/20 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-emerald-600 mt-0.5" />
        <div className="space-y-1">
          <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-widest">Military-Grade Encryption</p>
          <p className="text-[10px] text-emerald-700 dark:text-emerald-500 leading-relaxed font-medium">
            Your banking information is encrypted at rest and in transit. We follow strict data privacy guidelines.
          </p>
        </div>
      </div>

      {!isEditing && details ? (
        /* View Mode */
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-700 shadow-sm space-y-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity">
              <Landmark className="w-32 h-32 text-gray-900 dark:text-white" />
            </div>
            
            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Account Holder</p>
                  <p className="font-bold text-gray-900 dark:text-white text-lg">{details.accountHolderName}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Bank</p>
                  <p className="font-bold text-gray-900 dark:text-white">{details.bankName}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-50 dark:border-gray-700">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Account Number</p>
                <div className="flex items-center gap-2">
                  <p className="text-xl font-bold mono tracking-widest text-gray-700 dark:text-gray-300">{details.accountNumber}</p>
                  <Lock className="w-3 h-3 text-gray-300" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">IFSC Code</p>
                  <p className="font-bold text-gray-700 dark:text-gray-300 mono">{details.ifscCode}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Type</p>
                  <p className="font-bold text-gray-700 dark:text-gray-300">{details.accountType}</p>
                </div>
              </div>

              {details.upiId && (
                <div className="pt-4 border-t border-gray-50 dark:border-gray-700">
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">UPI ID</p>
                   <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold text-sm">
                      <Smartphone className="w-4 h-4" />
                      {details.upiId}
                   </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
              <History className="w-3 h-3" />
              Last Updated: {new Date(details.updatedAt!).toLocaleDateString()}
            </div>
            <button 
              onClick={handleEdit}
              className="flex items-center gap-2 text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest hover:underline"
            >
              <Edit3 className="w-3 h-3" /> Update Account
            </button>
          </div>
        </div>
      ) : (
        /* Edit Mode */
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">Account Holder Name</label>
              <input 
                name="accountHolderName"
                type="text" 
                value={form.accountHolderName}
                onChange={handleInputChange}
                className={`w-full bg-white dark:bg-gray-800 border ${errors.accountHolderName ? 'border-red-500' : 'border-gray-100 dark:border-gray-700'} rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none shadow-sm`}
                placeholder="Name as per Bank Record"
              />
              {errors.accountHolderName && <p className="text-xs text-red-500 px-1">{errors.accountHolderName}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">Bank Name</label>
                <input 
                  name="bankName"
                  type="text" 
                  value={form.bankName}
                  onChange={handleInputChange}
                  className={`w-full bg-white dark:bg-gray-800 border ${errors.bankName ? 'border-red-500' : 'border-gray-100 dark:border-gray-700'} rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none shadow-sm`}
                  placeholder="e.g. ICICI Bank"
                />
                {errors.bankName && <p className="text-xs text-red-500 px-1">{errors.bankName}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">Account Type</label>
                <select 
                  name="accountType"
                  value={form.accountType}
                  onChange={handleInputChange}
                  className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none shadow-sm appearance-none"
                >
                  <option value="Savings">Savings</option>
                  <option value="Current">Current</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">Account Number</label>
              <input 
                name="accountNumber"
                type="text" 
                inputMode="numeric"
                value={form.accountNumber}
                onChange={handleInputChange}
                className={`w-full bg-white dark:bg-gray-800 border ${errors.accountNumber ? 'border-red-500' : 'border-gray-100 dark:border-gray-700'} rounded-2xl px-5 py-4 font-bold mono text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none shadow-sm`}
                placeholder="Numbers Only"
              />
              {errors.accountNumber && <p className="text-xs text-red-500 px-1">{errors.accountNumber}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">IFSC Code</label>
                <input 
                  name="ifscCode"
                  type="text" 
                  value={form.ifscCode}
                  onChange={handleInputChange}
                  className={`w-full bg-white dark:bg-gray-800 border ${errors.ifscCode ? 'border-red-500' : 'border-gray-100 dark:border-gray-700'} rounded-2xl px-5 py-4 font-bold mono text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none shadow-sm`}
                  placeholder="e.g. SBIN0001234"
                />
                {errors.ifscCode && <p className="text-xs text-red-500 px-1">{errors.ifscCode}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">UPI ID (Optional)</label>
                <input 
                  name="upiId"
                  type="text" 
                  value={form.upiId}
                  onChange={handleInputChange}
                  className={`w-full bg-white dark:bg-gray-800 border ${errors.upiId ? 'border-red-500' : 'border-gray-100 dark:border-gray-700'} rounded-2xl px-5 py-4 font-bold text-purple-600 outline-none shadow-sm`}
                  placeholder="name@okaxis"
                />
                {errors.upiId && <p className="text-xs text-red-500 px-1">{errors.upiId}</p>}
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            {details && (
              <button 
                onClick={() => setIsEditing(false)}
                className="flex-1 py-4 text-gray-500 font-bold bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl active:scale-95 transition-all"
              >
                Cancel
              </button>
            )}
            <button 
              onClick={handlePreSave}
              disabled={!isFormValid || isSaving}
              className={`flex-1 py-4 bg-purple-600 text-white font-bold rounded-2xl shadow-lg shadow-purple-100 active:scale-95 transition-all flex items-center justify-center gap-2 ${(!isFormValid || isSaving) ? 'opacity-50 cursor-not-allowed shadow-none' : ''}`}
            >
              {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />} 
              {details ? 'Update Account' : 'Save Account'}
            </button>
          </div>
        </div>
      )}

      {/* Mandatory Disclaimer */}
      <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-[2rem] border border-gray-100 dark:border-gray-700 flex items-start gap-4">
        <AlertCircle className="w-6 h-6 text-gray-400 shrink-0" />
        <div className="space-y-1">
          <h4 className="font-bold text-gray-900 dark:text-white text-xs">Important Notice</h4>
          <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
            Bank details are collected only for rewards, refunds, or payouts. MarketIQ does not facilitate trading or direct fund handling. Always verify your account details before saving.
          </p>
        </div>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setShowOtpModal(false)} />
          <div className="relative bg-white dark:bg-gray-800 w-full max-w-sm rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/20">
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-purple-600" />
                <h3 className="font-bold text-gray-900 dark:text-white">Secure Confirmation</h3>
              </div>
              <button onClick={() => setShowOtpModal(false)} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            
            <div className="p-8 space-y-6 flex flex-col items-center text-center">
              <div className="space-y-2">
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  Confirm your banking update by entering the security code sent to your mobile.
                </p>
                <p className="text-[10px] font-bold text-purple-600 uppercase tracking-[0.2em] pt-1">Code: 123456</p>
              </div>

              <input 
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-2xl px-5 py-4 font-bold mono text-center text-2xl tracking-[0.5em] focus:ring-2 focus:ring-purple-600 outline-none"
                placeholder="000000"
              />

              <div className="flex gap-3 w-full">
                <button 
                  onClick={() => setShowOtpModal(false)}
                  className="flex-1 py-4 text-gray-500 font-bold bg-gray-50 dark:bg-gray-700 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-600 active:scale-95 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmSave}
                  disabled={otp.length !== 6 || isSaving}
                  className="flex-1 py-4 bg-purple-600 text-white font-bold rounded-2xl shadow-lg shadow-purple-100 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <><CheckCircle2 className="w-5 h-5" /> Confirm Update</>}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BankDetailsPage;
