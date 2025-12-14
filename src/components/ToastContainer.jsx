import React from 'react';
import { useToast } from '../context/ToastContext';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle, Info } from 'lucide-react';

const ToastContainer = () => {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            layout
            className={`pointer-events-auto min-w-[300px] p-4 rounded-lg shadow-2xl flex items-center gap-3 text-white font-bold border-l-4 backdrop-blur-sm
              ${toast.type === 'success' ? 'bg-green-600/90 border-green-300' : 'bg-orange-600/90 border-yellow-300'}`}
          >
            {toast.type === 'success' ? <CheckCircle size={20} /> : <Info size={20} />}
            <span className="flex-1 text-sm">{toast.message}</span>
            <button 
              onClick={() => removeToast(toast.id)}
              className="hover:bg-white/20 p-1 rounded-full transition-colors"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;