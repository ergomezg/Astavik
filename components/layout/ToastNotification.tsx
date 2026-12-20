'use client';

import React, { useEffect } from 'react';
import { X, CheckCircle2, Info } from 'lucide-react';
import { useUIStore } from '../../stores/useUIStore';

export const ToastNotification: React.FC = () => {
  const toast = useUIStore((state) => state.toast);
  const clearToast = useUIStore((state) => state.clearToast);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => clearToast(), 3500);
    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 sm:top-24 left-4 right-4 sm:right-auto sm:left-6 z-[60] max-w-sm bg-surface-low border border-brand-orange rounded-tech px-4 py-3 shadow-2xl flex items-center gap-3 animate-fadeIn"
    >
      {toast.type === 'success' ? (
        <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
      ) : (
        <Info className="w-4 h-4 text-brand-orange shrink-0" />
      )}
      <span className="text-xs font-mono text-white flex-1">{toast.message}</span>
      <button
        type="button"
        onClick={clearToast}
        aria-label="Cerrar notificación"
        className="text-[#8E9192] hover:text-white p-1"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
