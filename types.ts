
export type Timeframe = '1m' | '5m' | '15m' | '1H' | '4H' | '1D';
export type UserRole = 'user' | 'admin';
export type PayoutStatus = 'pending' | 'processing' | 'paid';
export type PaymentMethod = 'upi' | 'card';
export type BillingCycle = 'monthly' | 'quarterly' | 'six_months' | 'yearly';
export type PaymentStatus = 'success' | 'failed' | 'pending';
export type CardBrand = 'visa' | 'mastercard' | 'rupay' | 'amex' | 'unknown';
export type AppLanguage = 'en' | 'hi' | 'kn' | 'ta' | 'te' | 'ml';
export type UnlockMethod = 'device' | 'fingerprint' | 'faceid';
export type AutoLockTimer = '0' | '30' | '60' | '300';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'pro';

// Define KYC types for identity verification
export type KYCStatus = 'not_submitted' | 'under_review' | 'verified' | 'rejected';

export interface KYCDetails {
  legalName: string;
  panNumber: string;
  panImageUrl?: string;
  status: KYCStatus;
  rejectionReason?: string;
}

export interface AppLockSettings {
  enabled: boolean;
  method: UnlockMethod;
  timer: AutoLockTimer;
}

export interface AnalysisResult {
  id: string;
  timestamp: number;
  symbol: string;
  timeframe: Timeframe;
  market_bias: 'Bullish' | 'Bearish' | 'Range';
  entry_zone: [number, number];
  stoploss: number;
  targets: {
    t1: number;
    t2: number;
    t3: number;
  };
  risk_reward: string;
  position_size: string;
  confidence: string;
  accuracy: number; // New field: Percentage (0-100)
  risk_score: 'Low' | 'Medium' | 'High'; // New field
  notes: string;
  imageUrl?: string;
}

export interface BankDetails {
  id?: string;
  accountHolderName: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  accountType: 'Savings' | 'Current';
  upiId?: string;
  updatedAt?: number;
}

export interface PaymentRecord {
  id: string;
  userId: string;
  planType: 'PRO';
  billingCycle: BillingCycle;
  amount: number;
  currency: 'INR' | 'USD';
  paymentMethod: PaymentMethod;
  gateway: 'razorpay' | 'stripe';
  paymentReference: string;
  status: PaymentStatus;
  createdAt: number;
  cardBrand?: CardBrand;
  last4?: string;
}

export interface Payout {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  amount: number;
  status: PayoutStatus;
  bankSnapshot: {
    bankName: string;
    ifscCode: string;
    accountNumberMasked: string;
    upiId?: string;
  };
  referenceId?: string;
  adminNotes?: string;
  createdAt: number;
  updatedAt: number;
}

export interface UserPreferences {
  accountBalance: number;
  defaultRisk: number;
  preferredTimeframe: Timeframe;
  theme: 'light' | 'dark';
  preferredLanguage: AppLanguage;
  experienceLevel: ExperienceLevel;
  interests: string[];
  appLock: AppLockSettings;
  notifications: {
    analysisComplete: boolean;
    dailyLimit: boolean;
    promotions: boolean;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  isPremium: boolean;
  isEmailVerified: boolean;
  preferences: UserPreferences;
  referralCode: string;
  referredBy?: string;
  referralCount: number;
  bonusAnalyses: number;
  hasCompletedFirstAnalysis: boolean;
  hasCompletedOnboarding: boolean;
  hasSharedReferral: boolean;
  bankDetails?: BankDetails;
}

export interface ReferralRecord {
  id: string;
  referredUserId: string;
  status: 'pending' | 'completed';
  createdAt: number;
}
