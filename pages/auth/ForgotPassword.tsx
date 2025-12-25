
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Mail, Loader2, CheckCircle2, ArrowRight } from 'lucide-react';
import { authService } from '../../services/authService';

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setError(null);
    try {
      await authService.resetPassword(email);
      setIsSent(true);
    } catch (err) {
      setError('Email not found. Please check and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col p-8 animate-in slide-in-from-right-4 duration-500">
      <header className="mb-12">
        <button 
          onClick={() => navigate('/login')} 
          className="p-2 bg-gray-50 dark:bg-gray-800 rounded-full transition-all active:scale-90"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600 dark:text-gray-300" />
        </button>
      </header>

      <div className="flex-1 max-w-sm mx-auto w-full space-y-10">
        {!isSent ? (
          <>
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Forgot Password</h2>
              <p className="text-gray-500 dark:text-gray-400 font-medium">No worries, it happens! Enter your email to reset.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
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

              {error && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-xs font-bold">
                  {error}
                </div>
              )}

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-purple-600 text-white py-5 rounded-2xl font-bold shadow-xl shadow-purple-100 dark:shadow-none flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Send Reset Link <ArrowRight className="w-5 h-5" /></>}
              </button>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-6 animate-in zoom-in-95 duration-500 py-12">
            <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center border-4 border-green-100 dark:border-green-800 shadow-xl shadow-green-100 dark:shadow-none">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Email Sent!</h2>
              <p className="text-gray-500 dark:text-gray-400 font-medium">Password reset link sent to your email. Check your inbox.</p>
            </div>
            <button 
              onClick={() => navigate('/login')}
              className="w-full bg-gray-900 dark:bg-gray-800 text-white py-5 rounded-2xl font-bold active:scale-95 transition-all"
            >
              Back to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
