
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  ShieldCheck, 
  User, 
  CreditCard, 
  Upload, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  FileText,
  X,
  Loader2,
  Lock,
  Camera
} from 'lucide-react';
import { KYCDetails, KYCStatus } from '../../types';
import { databaseService } from '../../services/databaseService';

const KYCPage: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mockUserId = 'user_123';

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [kyc, setKyc] = useState<KYCDetails | null>(null);
  
  const [form, setForm] = useState({
    legalName: '',
    panNumber: '',
    panImage: null as string | null
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const fetchKYC = async () => {
      try {
        const data = await databaseService.getKYCDetails(mockUserId);
        if (data) {
          setKyc(data);
          setForm({
            legalName: data.legalName,
            panNumber: data.panNumber,
            panImage: data.panImageUrl || null
          });
        }
      } catch (err) {
        console.error("KYC fetch failed", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchKYC();
  }, []);

  const validatePAN = (pan: string) => /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let finalValue = value;
    if (name === 'panNumber') finalValue = value.toUpperCase();
    
    setForm(prev => ({ ...prev, [name]: finalValue }));
    
    // Clear error
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File too large (Max 5MB)");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm(prev => ({ ...prev, panImage: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.legalName.trim()) newErrors.legalName = 'Full legal name is required';
    if (!validatePAN(form.panNumber)) newErrors.panNumber = 'Invalid PAN format (e.g. ABCDE1234F)';
    if (!form.panImage) newErrors.panImage = 'PAN Card image is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const details: KYCDetails = {
        legalName: form.legalName,
        panNumber: form.panNumber,
        panImageUrl: form.panImage || undefined,
        status: 'under_review'
      };
      await databaseService.submitKYC(mockUserId, details);
      setKyc(details);
      alert("KYC Submitted for Review!");
    } catch (err) {
      alert("Submission failed. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusDisplay = (status: KYCStatus) => {
    switch (status) {
      case 'verified':
        return { 
          icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />, 
          label: 'Verified', 
          color: 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400' 
        };
      case 'under_review':
        return { 
          icon: <Clock className="w-5 h-5 text-amber-600" />, 
          label: 'Under Review', 
          color: 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-900/20 dark:text-amber-400' 
        };
      case 'rejected':
        return { 
          icon: <AlertTriangle className="w-5 h-5 text-red-600" />, 
          label: 'Rejected', 
          color: 'bg-red-50 text-red-700 border-red-100 dark:bg-red-900/20 dark:text-red-400' 
        };
      default:
        return { 
          icon: <Clock className="w-5 h-5 text-gray-400" />, 
          label: 'Not Submitted', 
          color: 'bg-gray-50 text-gray-600 border-gray-100 dark:bg-gray-800 dark:text-gray-400' 
        };
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="w-8 h-8 text-purple-600 animate-spin" />
        <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Loading Verification Status...</p>
      </div>
    );
  }

  const statusInfo = getStatusDisplay(kyc?.status || 'not_submitted');
  const isLocked = kyc?.status === 'under_review' || kyc?.status === 'verified';

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 dark:bg-gray-900 pb-20">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-90">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">KYC Verification</h1>
          <p className="text-xs text-gray-500 font-medium">Identity & PAN validation</p>
        </div>
      </header>

      {/* Status Card */}
      <div className={`p-6 rounded-[2rem] border ${statusInfo.color} flex items-center justify-between shadow-sm`}>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white dark:bg-gray-800 rounded-2xl shadow-sm">
            {statusInfo.icon}
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Account Status</p>
            <h3 className="text-lg font-bold">{statusInfo.label}</h3>
          </div>
        </div>
        {kyc?.status === 'verified' && <ShieldCheck className="w-8 h-8 text-emerald-500 opacity-50" />}
      </div>

      {/* KYC Form */}
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">Full Legal Name</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              name="legalName"
              type="text" 
              value={form.legalName}
              onChange={handleInputChange}
              disabled={isLocked}
              className={`w-full bg-white dark:bg-gray-800 border ${errors.legalName ? 'border-red-500' : 'border-gray-100 dark:border-gray-700'} rounded-2xl pl-12 pr-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none shadow-sm ${isLocked ? 'opacity-60 cursor-not-allowed' : ''}`}
              placeholder="As per PAN Card"
            />
          </div>
          {errors.legalName && <p className="text-[10px] text-red-500 font-bold px-1">{errors.legalName}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">PAN Number</label>
          <div className="relative">
            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              name="panNumber"
              type="text" 
              maxLength={10}
              value={form.panNumber}
              onChange={handleInputChange}
              disabled={isLocked}
              className={`w-full bg-white dark:bg-gray-800 border ${errors.panNumber ? 'border-red-500' : 'border-gray-100 dark:border-gray-700'} rounded-2xl pl-12 pr-5 py-4 font-bold mono text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none shadow-sm ${isLocked ? 'opacity-60 cursor-not-allowed' : ''}`}
              placeholder="ABCDE1234F"
            />
          </div>
          {errors.panNumber && <p className="text-[10px] text-red-500 font-bold px-1">{errors.panNumber}</p>}
        </div>

        {/* File Upload Area */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">Upload PAN Card Image</label>
          <div 
            onClick={() => !isLocked && fileInputRef.current?.click()}
            className={`aspect-video rounded-[2.5rem] border-2 border-dashed transition-all flex flex-col items-center justify-center overflow-hidden relative ${form.panImage ? 'border-purple-600 bg-black/5' : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-750'} ${isLocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {form.panImage ? (
              <>
                <img src={form.panImage} className="w-full h-full object-contain" alt="PAN Card" />
                {!isLocked && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); setForm(p => ({ ...p, panImage: null })); }}
                    className="absolute top-4 right-4 bg-white/40 backdrop-blur-md p-2 rounded-full hover:bg-white/60"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                )}
                {isLocked && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none">
                    <Lock className="w-8 h-8 text-white/50" />
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="p-4 bg-white dark:bg-gray-700 rounded-2xl shadow-sm mb-3">
                  <Camera className="w-6 h-6 text-purple-600" />
                </div>
                <p className="font-bold text-gray-900 dark:text-white text-sm">Snap or Upload PAN</p>
                <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">PNG, JPG up to 5MB</p>
              </>
            )}
            <input 
              ref={fileInputRef}
              type="file" 
              accept="image/*"
              className="hidden"
              onChange={handleFileSelect}
            />
          </div>
          {errors.panImage && <p className="text-[10px] text-red-500 font-bold px-1 text-center">{errors.panImage}</p>}
        </div>
      </div>

      {!isLocked && (
        <button 
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-full bg-purple-600 text-white py-5 rounded-2xl font-bold shadow-lg shadow-purple-100 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Upload className="w-5 h-5" /> Submit for Review</>}
        </button>
      )}

      {/* Disclaimer */}
      <div className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-[2rem] border border-blue-100 dark:border-blue-900/20 flex items-start gap-4">
        <FileText className="w-6 h-6 text-blue-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-blue-900 dark:text-blue-400 text-xs">Compliance Notice</h4>
          <p className="text-[10px] text-blue-700 dark:text-blue-500 leading-relaxed font-medium">
            KYC verification is optional but required for high-value rewards and regulatory compliance during payouts. Your data is stored in a private, encrypted vault and never shared.
          </p>
        </div>
      </div>

      {kyc?.status === 'rejected' && kyc.rejectionReason && (
        <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-[2rem] border border-red-100 dark:border-red-900/20 flex items-start gap-4 animate-in shake duration-500">
           <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
           <div>
              <h4 className="font-bold text-red-900 dark:text-red-400 text-xs uppercase tracking-widest mb-1">Reason for Rejection</h4>
              <p className="text-[10px] text-red-700 dark:text-red-500 leading-relaxed font-medium">{kyc.rejectionReason}</p>
           </div>
        </div>
      )}
    </div>
  );
};

export default KYCPage;
