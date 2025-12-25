
import { AppLockSettings } from '../types';

const STORAGE_KEY = 'mkiq_app_lock';

export const securityService = {
  getSettings(): AppLockSettings {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : { enabled: false, method: 'device', timer: '0' };
  },

  saveSettings(settings: AppLockSettings) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    
    // Sync to user preferences
    const userStr = localStorage.getItem('mkiq_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      user.preferences = { ...user.preferences, appLock: settings };
      localStorage.setItem('mkiq_user', JSON.stringify(user));
    }
  },

  async authenticate(): Promise<boolean> {
    // In a real PWA/Mobile app, this would use Web Authentication API or Capacitor Biometrics
    return new Promise((resolve) => {
      // Simulate biometric/PIN delay
      setTimeout(() => {
        const success = true; // Simulated success
        if (success) {
          sessionStorage.setItem('mkiq_authenticated', 'true');
          sessionStorage.setItem('mkiq_last_auth', Date.now().toString());
        }
        resolve(success);
      }, 1000);
    });
  },

  isSessionValid(): boolean {
    const settings = this.getSettings();
    if (!settings.enabled) return true;

    const isAuthenticated = sessionStorage.getItem('mkiq_authenticated') === 'true';
    if (!isAuthenticated) return false;

    const lastAuth = parseInt(sessionStorage.getItem('mkiq_last_auth') || '0');
    const timerSeconds = parseInt(settings.timer);
    
    if (timerSeconds === 0) return true; // Immediately usually means check on app start only or foreground

    const elapsed = (Date.now() - lastAuth) / 1000;
    return elapsed < timerSeconds;
  },

  lock() {
    sessionStorage.removeItem('mkiq_authenticated');
    sessionStorage.removeItem('mkiq_last_auth');
  }
};
