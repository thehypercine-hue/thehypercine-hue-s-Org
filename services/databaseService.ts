
import { BankDetails, Payout, PayoutStatus, PaymentRecord, KYCDetails, AnalysisResult } from "../types";

// Simulated encryption helper
const encrypt = (value: string) => btoa(value);
const decrypt = (value: string) => atob(value);

const MOCK_HISTORY: AnalysisResult[] = [
  {
    id: '1',
    timestamp: Date.now() - 3600000,
    symbol: 'BTCUSDT',
    timeframe: '15m',
    market_bias: 'Bullish',
    entry_zone: [64200, 64350],
    stoploss: 63800,
    targets: { t1: 64800, t2: 65200, t3: 66000 },
    risk_reward: '1:3',
    position_size: '0.05 BTC',
    confidence: 'High',
    // Fix: Added missing properties to match AnalysisResult interface
    accuracy: 88,
    risk_score: 'Low',
    notes: 'Strong support at 64k'
  },
  {
    id: '2',
    timestamp: Date.now() - 86400000,
    symbol: 'NIFTY 50',
    timeframe: '1H',
    market_bias: 'Bearish',
    entry_zone: [24500, 24550],
    stoploss: 24620,
    targets: { t1: 24400, t2: 24300, t3: 24150 },
    risk_reward: '1:2.5',
    position_size: '2 Lots',
    confidence: 'Medium',
    // Fix: Added missing properties to match AnalysisResult interface
    accuracy: 72,
    risk_score: 'Medium',
    notes: 'Rejection from psychological resistance.'
  }
];

const MOCK_PAYOUTS: Payout[] = [
  {
    id: 'pay_1',
    userId: 'user_123',
    userName: 'Alex Thompson',
    userEmail: 'alex.t@example.com',
    amount: 2500,
    status: 'pending',
    bankSnapshot: {
      bankName: 'HDFC Bank',
      ifscCode: 'HDFC0001234',
      accountNumberMasked: 'XXXXXX5621',
      upiId: 'alex.t@upi'
    },
    createdAt: Date.now() - 86400000 * 2,
    updatedAt: Date.now() - 86400000 * 2
  }
];

export const databaseService = {
  // History Management
  async getAnalysisHistory(): Promise<AnalysisResult[]> {
    const stored = localStorage.getItem('mkiq_analysis_history');
    if (!stored) {
      localStorage.setItem('mkiq_analysis_history', JSON.stringify(MOCK_HISTORY));
      return MOCK_HISTORY;
    }
    return JSON.parse(stored).sort((a: any, b: any) => b.timestamp - a.timestamp);
  },

  async saveAnalysis(result: AnalysisResult): Promise<void> {
    const history = await this.getAnalysisHistory();
    const updated = [result, ...history];
    localStorage.setItem('mkiq_analysis_history', JSON.stringify(updated));
  },

  async deleteAnalysis(id: string): Promise<void> {
    const history = await this.getAnalysisHistory();
    const updated = history.filter(item => item.id !== id);
    localStorage.setItem('mkiq_analysis_history', JSON.stringify(updated));
  },

  async getAnalysisById(id: string): Promise<AnalysisResult | null> {
    const history = await this.getAnalysisHistory();
    return history.find(item => item.id === id) || null;
  },

  // Bank Details
  async getBankDetails(userId: string): Promise<BankDetails | null> {
    const stored = localStorage.getItem(`mkiq_bank_${userId}`);
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    return {
      ...parsed,
      accountNumber: `XXXXXX${decrypt(parsed.accountNumberEncrypted).slice(-4)}`
    };
  },

  async saveBankDetails(userId: string, details: BankDetails): Promise<void> {
    const payload = {
      ...details,
      user_id: userId,
      accountNumberEncrypted: encrypt(details.accountNumber),
      updatedAt: Date.now()
    };
    localStorage.setItem(`mkiq_bank_${userId}`, JSON.stringify(payload));
  },

  // Payment Methods
  async savePayment(payment: PaymentRecord): Promise<void> {
    console.log(`Saving payment ${payment.paymentReference} to database...`);
    const existing = JSON.parse(localStorage.getItem('mkiq_payments') || '[]');
    existing.push(payment);
    localStorage.setItem('mkiq_payments', JSON.stringify(existing));

    if (payment.status === 'success') {
      const userStr = localStorage.getItem('mkiq_user') || JSON.stringify({
        id: 'user_123',
        name: 'Alex Thompson',
        email: 'alex.t@example.com',
        isPremium: false
      });
      const user = JSON.parse(userStr);
      user.isPremium = true;
      localStorage.setItem('mkiq_user', JSON.stringify(user));
    }
  },

  async getPaymentHistory(userId: string): Promise<PaymentRecord[]> {
    const stored = localStorage.getItem('mkiq_payments');
    if (!stored) return [];
    const payments: PaymentRecord[] = JSON.parse(stored);
    return payments.filter(p => p.userId === userId).sort((a, b) => b.createdAt - a.createdAt);
  },

  // KYC Methods
  async getKYCDetails(userId: string): Promise<KYCDetails | null> {
    const stored = localStorage.getItem(`mkiq_kyc_${userId}`);
    return stored ? JSON.parse(stored) : null;
  },

  async submitKYC(userId: string, details: KYCDetails): Promise<void> {
    localStorage.setItem(`mkiq_kyc_${userId}`, JSON.stringify({
      ...details,
      updatedAt: Date.now()
    }));
  },

  // Admin Methods
  async getAllPayouts(): Promise<Payout[]> {
    const stored = localStorage.getItem('mkiq_admin_payouts');
    if (!stored) {
      localStorage.setItem('mkiq_admin_payouts', JSON.stringify(MOCK_PAYOUTS));
      return MOCK_PAYOUTS;
    }
    return JSON.parse(stored);
  },

  async updatePayoutStatus(payoutId: string, status: PayoutStatus, referenceId?: string, notes?: string): Promise<void> {
    const payouts = await this.getAllPayouts();
    const index = payouts.findIndex(p => p.id === payoutId);
    if (index !== -1) {
      payouts[index] = {
        ...payouts[index],
        status,
        referenceId: referenceId ?? payouts[index].referenceId,
        adminNotes: notes ?? payouts[index].adminNotes,
        updatedAt: Date.now()
      };
      localStorage.setItem('mkiq_admin_payouts', JSON.stringify(payouts));
    }
  }
};
