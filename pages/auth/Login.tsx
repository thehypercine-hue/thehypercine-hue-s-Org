
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { authService } from '../../services/authService';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setIsLoading(true);
    setError(null);
    try {
      await authService.login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError((err as Error).message || 'Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await authService.googleSignIn();
      navigate('/dashboard');
    } catch (err) {
      setError('Google Sign-In failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col p-8 animate-in slide-in-from-right-4 duration-500">
      <header className="mb-12">
        <button 
          onClick={() => navigate('/auth')} 
          className="p-2 bg-gray-50 dark:bg-gray-800 rounded-full transition-all active:scale-90"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600 dark:text-gray-300" />
        </button>
      </header>

      <div className="flex-1 max-w-sm mx-auto w-full space-y-10">
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Welcome Back</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Log in to your MarketIQ account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl pl-12 pr-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none transition-all"
                placeholder="Email Address"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl pl-12 pr-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-600 outline-none transition-all"
                placeholder="Password"
              />
            </div>
          </div>

          <div className="text-right">
            <button 
              type="button" 
              onClick={() => navigate('/forgot-password')}
              className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-xs font-bold animate-in shake duration-500">
              {error}
            </div>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-purple-600 text-white py-5 rounded-2xl font-bold shadow-xl shadow-purple-100 dark:shadow-none flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Sign In <ArrowRight className="w-5 h-5" /></>}
          </button>
        </form>

        <div className="flex items-center gap-4 py-4">
          <div className="h-px flex-1 bg-gray-100 dark:bg-gray-800" />
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">OR</span>
          <div className="h-px flex-1 bg-gray-100 dark:bg-gray-800" />
        </div>

        <button 
          onClick={handleGoogleSignIn}
          disabled={isLoading}
          className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 py-4 rounded-2xl font-bold text-gray-700 dark:text-gray-300 flex items-center justify-center gap-3 active:scale-95 transition-all shadow-sm"
        >
          <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
          Continue with Google
        </button>
      </div>

      <div className="pb-12 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
          Don't have an account? {' '}
          <button onClick={() => navigate('/register')} className="text-purple-600 font-bold hover:underline">Sign Up</button>
        </p>
      </div>
    </div>
  );
};

export default Login;
