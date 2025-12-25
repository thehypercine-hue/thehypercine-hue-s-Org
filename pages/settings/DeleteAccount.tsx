
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Trash2, AlertTriangle, ShieldAlert } from 'lucide-react';
import Modal from '../../components/Modal';

const DeleteAccount: React.FC = () => {
  const navigate = useNavigate();
  const [confirmText, setConfirmText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = () => {
    console.log("Deleting account...");
    navigate('/login');
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 dark:bg-gray-900">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Delete Account</h1>
      </header>

      <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-[2rem] border border-red-100 dark:border-red-900/20 space-y-4">
        <div className="flex items-center gap-3 text-red-600">
          <AlertTriangle className="w-6 h-6" />
          <h2 className="font-bold">Dangerous Action</h2>
        </div>
        <p className="text-sm text-red-700 dark:text-red-400 leading-relaxed font-medium">
          Deleting your account is permanent. You will lose access to all your analysis history, saved charts, subscription status, and referral rewards. This action cannot be undone.
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest px-1">
            Type "DELETE" to confirm
          </label>
          <input 
            type="text"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl px-5 py-4 font-bold mono text-red-600 focus:ring-2 focus:ring-red-500 outline-none shadow-sm"
            placeholder="DELETE"
          />
        </div>

        <button 
          disabled={confirmText !== 'DELETE'}
          onClick={() => setIsModalOpen(true)}
          className={`w-full py-4 rounded-2xl font-bold shadow-lg transition-all flex items-center justify-center gap-2 ${
            confirmText === 'DELETE' 
              ? 'bg-red-600 text-white shadow-red-100 active:scale-95' 
              : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed shadow-none'
          }`}
        >
          <Trash2 className="w-5 h-5" />
          Delete Permanently
        </button>
      </div>

      <div className="flex items-center gap-2 text-[10px] text-gray-400 font-medium justify-center pt-8">
        <ShieldAlert className="w-3 h-3" />
        Your data will be wiped according to our Privacy Policy
      </div>

      <Modal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        title="Final Confirmation"
        message="This is your last chance. Every bit of data associated with your account will be erased from our servers immediately."
        confirmLabel="Wipe Data"
        confirmVariant="danger"
      />
    </div>
  );
};

export default DeleteAccount;
