
import React, { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  ShieldCheck, 
  Smartphone, 
  CheckCircle2, 
  Loader2, 
  Lock, 
  CreditCard as CardIcon, 
  Wallet, 
  AlertCircle,
  TrendingUp,
  XCircle,
  Zap,
  ArrowRight,
  Download,
  CreditCard,
  // Fix: Add missing Sparkles icon import
  Sparkles
} from 'lucide-react';
import { databaseService } from '../services/databaseService';
import { BillingCycle, PaymentMethod, PaymentRecord, CardBrand } from '../types';

const Payment: React.FC = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [step, setStep] = useState<'selection' | 'processing' | 'success' | 'failure'>('selection');
  const [method, setMethod] = useState<PaymentMethod>('card');
  const [upiId, setUpiId] = useState('');
  const [selectedUpiApp, setSelectedUpiApp] = useState<string | null>(null);
  const [lastPaymentRef, setLastPaymentRef] = useState('');
  
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [cardErrors, setCardErrors] = useState<{ [key: string]: string }>({});

  // Mock detection: India vs International
  const isIndia = true; 

  const planSummary = useMemo(() => state || {
    plan: 'Pro',
    duration: 'Yearly',
    billingCycle: 'yearly' as BillingCycle,
    priceInr: 15600,
    priceUsd: 155.99
  }, [state]);

  const currency = isIndia ? 'INR' : 'USD';
  const price = isIndia ? planSummary.priceInr : planSummary.priceUsd;
  const gateway = isIndia ? 'razorpay' : 'stripe';

  const getCardBrand = (number: string): CardBrand => {
    const clean = number.replace(/\s/g, '');
    if (clean.startsWith('4')) return 'visa';
    if (clean.startsWith('5')) return 'mastercard';
    if (clean.startsWith('6')) return 'rupay';
    if (clean.startsWith('3')) return 'amex';
    return 'unknown';
  };

  const validateCard = () => {
    const errors: { [key: string]: string } = {};
    const cleanNum = cardDetails.number.replace(/\s/g, '');
    if (cleanNum.length < 16) errors.number = 'Invalid card number';
    if (!/^\d{2}\/\d{2}$/.test(cardDetails.expiry)) errors.expiry = 'Use MM/YY';
    if (cardDetails.cvv.length < 3) errors.cvv = 'Invalid CVV';
    if (cardDetails.name.trim().length < 3) errors.name = 'Full name required';
    setCardErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateUPI = () => {
    return upiId.includes('@') && upiId.length > 5;
  };

  const handlePayment = async () => {
    if (method === 'card' && !validateCard()) return;
    if (method === 'upi' && !validateUPI() && !selectedUpiApp) {
      alert("Please enter a valid UPI ID or select an app");
      return;
    }

    setStep('processing');
    
    // Simulate Gateway Handshake
    setTimeout(async () => {
      const isSuccess = Math.random() > 0.1; 

      if (isSuccess) {
        const refId = `MKIQ_PAY_${Math.random().toString(36).substring(7).toUpperCase()}`;
        setLastPaymentRef(refId);
        
        const paymentRecord: PaymentRecord = {
          id: Math.random().toString(36).substring(7),
          userId: 'user_123',
          planType: 'PRO',
          billingCycle: planSummary.billingCycle,
          amount: price,
          currency: currency,
          paymentMethod: method,
          gateway: gateway,
          paymentReference: refId,
          status: 'success',
          createdAt: Date.now(),
          cardBrand: method === 'card' ? getCardBrand(cardDetails.number) : undefined,
          last4: method === 'card' ? cardDetails.number.slice(-4) : undefined
        };
        
        await databaseService.savePayment(paymentRecord);
        setStep('success');
      } else {
        setStep('failure');
      }
    }, 2500);
  };

  const downloadInvoice = () => {
    alert(`Downloading Invoice ${lastPaymentRef}.pdf...`);
  };

  if (step === 'success') {
    return (
      <div className="p-6 min-h-screen flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in-95 duration-500 bg-white dark:bg-gray-900">
        <div className="relative">
          <div className="w-24 h-24 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center border-4 border-green-100 dark:border-green-800 shadow-xl shadow-green-100 dark:shadow-none">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400 animate-bounce" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-gray-900 dark:text-white">Payment Successful 🎉</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">MarketIQ Pro features are now unlocked for your account.</p>
        </div>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 w-full max-w-sm space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Reference ID</span>
            <span className="font-bold text-gray-900 dark:text-gray-100 mono text-xs">{lastPaymentRef}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Activated Plan</span>
            <span className="font-bold text-purple-600">PRO {planSummary.duration}</span>
          </div>
          <button 
            onClick={downloadInvoice}
            className="w-full mt-2 flex items-center justify-center gap-2 py-2 text-xs font-bold text-purple-600 border border-purple-100 rounded-xl bg-white hover:bg-purple-50"
          >
            <Download className="w-4 h-4" /> Download Receipt
          </button>
        </div>

        <div className="flex flex-col gap-3 w-full max-w-sm">
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full bg-purple-600 text-white py-5 rounded-2xl font-bold shadow-xl shadow-purple-100 dark:shadow-none active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            Explore Pro Dashboard <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  if (step === 'failure') {
    return (
      <div className="p-6 min-h-screen flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in-95 duration-500 bg-white dark:bg-gray-900">
        <div className="w-24 h-24 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center border-4 border-red-100 dark:border-red-800">
          <XCircle className="w-12 h-12 text-red-600" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-gray-900 dark:text-white">Payment Declined</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Gateway error or insufficient funds. Please try an alternative method.</p>
        </div>
        <div className="flex flex-col gap-3 w-full max-w-sm pt-4">
          <button 
            onClick={() => setStep('selection')}
            className="w-full bg-gray-900 dark:bg-gray-800 text-white py-5 rounded-2xl font-bold active:scale-95 transition-all"
          >
            Try Again
          </button>
          <button 
            onClick={() => navigate('/subscription')}
            className="w-full text-gray-500 py-2 text-xs font-bold uppercase tracking-widest hover:underline"
          >
            Cancel and Return
          </button>
        </div>
      </div>
    );
  }

  if (step === 'processing') {
    return (
      <div className="p-6 min-h-screen flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in duration-500 dark:bg-gray-900">
        <div className="relative">
          <div className="w-28 h-28 border-4 border-purple-100 dark:border-purple-900/20 border-t-purple-600 rounded-full animate-spin"></div>
          <Lock className="absolute inset-0 m-auto w-10 h-10 text-purple-600" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Verifying Secure Payment</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium text-sm px-8">Interfacing with {gateway === 'razorpay' ? 'Razorpay' : 'Stripe'} secure servers. Please wait...</p>
        </div>
        <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 px-6 py-3 rounded-2xl border border-gray-100 dark:border-gray-700">
          <ShieldCheck className="w-5 h-5 text-green-500" />
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">AES-256 Encrypted Tunnel</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 dark:bg-gray-900 pb-24 min-h-screen">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-90 cursor-pointer">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Secure Checkout</h1>
          <p className="text-xs text-gray-500 font-medium">Choose your payment method</p>
        </div>
      </header>

      {/* Order Summary */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm space-y-4 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
          <Zap className="w-24 h-24 text-purple-600" />
        </div>
        <div className="flex justify-between items-center relative z-10">
          <div>
            <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">MarketIQ PRO</p>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{planSummary.duration} Pass</h3>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-purple-600 mono">
              {isIndia ? `₹${planSummary.priceInr.toLocaleString()}` : `$${planSummary.priceUsd}`}
            </p>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Net Total</p>
          </div>
        </div>
      </div>

      {/* Method Switcher */}
      <div className="space-y-4">
        <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1">Payment Method</h2>
        <div className="grid grid-cols-2 gap-3 bg-gray-100 dark:bg-gray-800/50 p-1.5 rounded-2xl">
          <button 
            onClick={() => setMethod('card')}
            className={`flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-xs transition-all ${method === 'card' ? 'bg-white dark:bg-gray-700 text-purple-600 shadow-sm border border-purple-100 dark:border-purple-900/50' : 'text-gray-400'}`}
          >
            <CreditCard className="w-4 h-4" /> Card
          </button>
          <button 
            disabled={!isIndia}
            onClick={() => setMethod('upi')}
            className={`flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-xs transition-all ${method === 'upi' ? 'bg-white dark:bg-gray-700 text-purple-600 shadow-sm border border-purple-100 dark:border-purple-900/50' : 'text-gray-400'} ${!isIndia ? 'opacity-30' : ''}`}
          >
            <Smartphone className="w-4 h-4" /> UPI
          </button>
        </div>
      </div>

      {/* Card Interface */}
      {method === 'card' && (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">Card Number</label>
              <div className="relative">
                <CardIcon className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${getCardBrand(cardDetails.number) !== 'unknown' ? 'text-purple-600' : 'text-gray-400'}`} />
                <input 
                  type="text"
                  maxLength={19}
                  value={cardDetails.number}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '').match(/.{1,4}/g)?.join(' ') || '';
                    setCardDetails({...cardDetails, number: val});
                  }}
                  className={`w-full bg-white dark:bg-gray-800 border ${cardErrors.number ? 'border-red-500' : 'border-gray-100 dark:border-gray-700'} rounded-2xl pl-12 pr-12 py-4 font-bold mono text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none shadow-sm transition-all`}
                  placeholder="0000 0000 0000 0000"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-40">
                   {getCardBrand(cardDetails.number) === 'visa' && <span className="font-black italic text-blue-800">VISA</span>}
                   {getCardBrand(cardDetails.number) === 'mastercard' && <span className="font-black italic text-red-500">MC</span>}
                </div>
              </div>
              {cardErrors.number && <p className="text-[10px] text-red-500 font-bold px-1 uppercase">{cardErrors.number}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">Expiry Date</label>
                <input 
                  type="text"
                  maxLength={5}
                  value={cardDetails.expiry}
                  onChange={(e) => {
                    let val = e.target.value.replace(/\D/g, '');
                    if (val.length > 2) val = val.substring(0,2) + '/' + val.substring(2);
                    setCardDetails({...cardDetails, expiry: val});
                  }}
                  className={`w-full bg-white dark:bg-gray-800 border ${cardErrors.expiry ? 'border-red-500' : 'border-gray-100 dark:border-gray-700'} rounded-2xl px-5 py-4 font-bold mono text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none shadow-sm`}
                  placeholder="MM/YY"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">CVV</label>
                <input 
                  type="password"
                  maxLength={4}
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value.replace(/\D/g, '')})}
                  className={`w-full bg-white dark:bg-gray-800 border ${cardErrors.cvv ? 'border-red-500' : 'border-gray-100 dark:border-gray-700'} rounded-2xl px-5 py-4 font-bold mono text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none shadow-sm`}
                  placeholder="***"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">Cardholder Name</label>
              <input 
                type="text"
                value={cardDetails.name}
                onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
                className={`w-full bg-white dark:bg-gray-800 border ${cardErrors.name ? 'border-red-500' : 'border-gray-100 dark:border-gray-700'} rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none shadow-sm`}
                placeholder="Full Legal Name"
              />
            </div>
          </div>
        </div>
      )}

      {/* UPI Interface */}
      {method === 'upi' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
          <div className="grid grid-cols-3 gap-3">
             {['Google Pay', 'PhonePe', 'Paytm'].map((app) => (
               <button 
                key={app} 
                onClick={() => { setSelectedUpiApp(app); setUpiId(`demo@${app.toLowerCase().replace(' ','')}`); }}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${selectedUpiApp === app ? 'bg-purple-50 border-purple-200' : 'bg-white border-gray-100'}`}
               >
                 <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                    <Smartphone className={`w-5 h-5 ${selectedUpiApp === app ? 'text-purple-600' : 'text-gray-400'}`} />
                 </div>
                 <span className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">{app}</span>
               </button>
             ))}
          </div>

          <div className="space-y-3 pt-2">
             <div className="flex items-center justify-between px-1">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Or enter UPI ID</label>
                <TrendingUp className="w-4 h-4 text-purple-400" />
             </div>
             <input 
               type="text"
               value={upiId}
               onChange={(e) => { setUpiId(e.target.value); setSelectedUpiApp(null); }}
               className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl px-5 py-4 font-bold text-purple-600 outline-none shadow-sm focus:ring-2 focus:ring-purple-600"
               placeholder="username@okaxis"
             />
          </div>
        </div>
      )}

      {/* Trust & Submit */}
      <div className="space-y-6">
        <div className="flex items-start gap-3 p-5 bg-emerald-50 dark:bg-emerald-900/10 rounded-3xl border border-emerald-100 dark:border-emerald-900/20">
          <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-emerald-900 dark:text-emerald-400 text-xs">Bank Grade Protection</h4>
            <p className="text-[10px] text-emerald-700 dark:text-emerald-500 leading-relaxed font-medium">
              Secured by <strong>{gateway.toUpperCase()}</strong>. We never store your payment data on our servers.
            </p>
          </div>
        </div>

        <button
          onClick={handlePayment}
          className="w-full py-5 bg-purple-600 text-white font-bold rounded-2xl shadow-xl shadow-purple-100 dark:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
        >
          <Lock className="w-4 h-4 group-hover:scale-110 transition-transform" />
          Authorize {isIndia ? `₹${price.toLocaleString()}` : `$${price}`} Payment
        </button>

        <div className="flex items-center justify-center gap-3 opacity-30 grayscale">
           <CardIcon className="w-4 h-4" />
           <Wallet className="w-4 h-4" />
           <CheckCircle2 className="w-4 h-4" />
           <span className="text-[10px] font-black uppercase">PCI DSS</span>
        </div>
      </div>
    </div>
  );
};

export default Payment;
