import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useHub } from '../../context/HubContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useHub();

  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => {
        const Icon =
          toast.tone === 'error'
            ? AlertTriangle
            : toast.tone === 'info'
            ? Info
            : CheckCircle2;
        const iconStyle =
          toast.tone === 'error'
            ? 'bg-rose-50 text-rose-600'
            : toast.tone === 'info'
            ? 'bg-[#EAF7FF] text-[#0B84D0]'
            : 'bg-[#EAFBF0] text-[#1E9E52]';

        return (
          <div
            key={toast.id}
            className="pointer-events-auto bg-white/95 backdrop-blur-md border border-[#ECE8E4] rounded-2xl p-3.5 shadow-floatTip flex items-start gap-3 animate-fadeUp"
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${iconStyle}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-[#18181B]">{toast.title}</p>
              {toast.description && (
                <p className="text-[11.5px] text-[#71717A] mt-0.5 leading-relaxed">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-zinc-400 hover:text-zinc-700 p-1"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
