
import { User, UserPreferences, ExperienceLevel } from '../types';

const USER_KEY = 'mkiq_user';
const SESSION_KEY = 'mkiq_session_token';

const DEFAULT_PREFERENCES: UserPreferences = {
  accountBalance: 10000,
  defaultRisk: 1,
  preferredTimeframe: '15m',
  theme: 'light',
  preferredLanguage: 'en',
  experienceLevel: 'intermediate',
  interests: [],
  appLock: { enabled: false, method: 'device', timer: '0' },
  notifications: { analysisComplete: true, dailyLimit: true, promotions: false }
};

export const authService = {
  getUser(): User | null {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(SESSION_KEY);
  },

  async login(email: string, password: string): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (!email.includes('@')) throw new Error('Invalid email address');
    
    const existingUser = this.getUser();
    
    const mockUser: User = existingUser || {
      id: 'user_' + Math.random().toString(36).substr(2, 9),
      name: 'Alex Thompson',
      email: email,
      role: 'user',
      isPremium: false,
      isEmailVerified: true,
      preferences: DEFAULT_PREFERENCES,
      referralCode: 'MKIQ-' + Math.random().toString(36).substr(2, 4).toUpperCase(),
      referralCount: 0,
      bonusAnalyses: 3,
      hasCompletedFirstAnalysis: false,
      hasCompletedOnboarding: false,
      hasSharedReferral: false
    };

    localStorage.setItem(USER_KEY, JSON.stringify(mockUser));
    localStorage.setItem(SESSION_KEY, 'mock_jwt_token_' + Date.now());
    return mockUser;
  },

  async register(name: string, email: string, password: string): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 1800));

    const mockUser: User = {
      id: 'user_' + Math.random().toString(36).substr(2, 9),
      name: name,
      email: email,
      role: 'user',
      isPremium: false,
      isEmailVerified: false,
      preferences: DEFAULT_PREFERENCES,
      referralCode: 'MKIQ-' + Math.random().toString(36).substr(2, 4).toUpperCase(),
      referralCount: 0,
      bonusAnalyses: 1,
      hasCompletedFirstAnalysis: false,
      hasCompletedOnboarding: false,
      hasSharedReferral: false
    };

    localStorage.setItem(USER_KEY, JSON.stringify(mockUser));
    localStorage.setItem(SESSION_KEY, 'mock_jwt_token_' + Date.now());
    return mockUser;
  },

  async completeOnboarding(interests: string[], experience: ExperienceLevel, balance: number, risk: number): Promise<void> {
    const user = this.getUser();
    if (!user) return;

    const updatedUser: User = {
      ...user,
      hasCompletedOnboarding: true,
      preferences: {
        ...user.preferences,
        interests,
        experienceLevel: experience,
        accountBalance: balance,
        defaultRisk: risk
      }
    };

    localStorage.setItem(USER_KEY, JSON.stringify(updatedUser));
  },

  async googleSignIn(): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return this.login('google.user@gmail.com', 'google_oauth');
  },

  async resetPassword(email: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 1200));
    if (!email.includes('@')) throw new Error('User not found');
  },

  logout() {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(USER_KEY);
    sessionStorage.clear();
  }
};
