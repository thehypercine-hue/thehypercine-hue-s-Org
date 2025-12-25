
import React from 'react';
import { X, AlertTriangle } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  confirmVariant?: 'danger' | 'primary';
}

const Modal: React.FC<ModalProps> = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title, 
  message, 
  confirmLabel = 'Confirm', 
  confirmVariant = 'primary' 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-sm rounded-[2rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="p-6 flex flex-col items-center text-center space-y-4">
          <div className={`p-4 rounded-2xl ${confirmVariant === 'danger' ? 'bg-red-50 text-red-500' : 'bg-purple-50 text-purple-600'}`}>
            {confirmVariant === 'danger' ? <AlertTriangle className="w-8 h-8" /> : <X className="w-8 h-8" />}
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed px-4">{message}</p>
          </div>
          
          <div className="flex gap-3 w-full pt-2">
            <button 
              onClick={onClose}
              className="flex-1 py-4 text-gray-500 font-bold bg-gray-50 rounded-2xl hover:bg-gray-100 active:scale-95 transition-all"
            >
              Cancel
            </button>
            <button 
              onClick={onConfirm}
              className={`flex-1 py-4 text-white font-bold rounded-2xl shadow-lg active:scale-95 transition-all ${
                confirmVariant === 'danger' 
                  ? 'bg-red-600 shadow-red-100' 
                  : 'bg-purple-600 shadow-purple-100'
              }`}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
