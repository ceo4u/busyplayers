import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export type ToastVariant = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  variant: ToastVariant;
  title: string;
  message?: string;
  duration?: number; // ms, default 4000
}

interface ToastContextValue {
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  success: (title: string, message?: string) => void;
  error: (title: string, message?: string) => void;
  info: (title: string, message?: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

/* ─── Icon map ───────────────────────────────────────────────── */
const ICONS: Record<ToastVariant, React.ReactNode> = {
  success: <CheckCircle2 className="w-4 h-4 shrink-0" />,
  error: <AlertCircle className="w-4 h-4 shrink-0" />,
  info: <Info className="w-4 h-4 shrink-0" />,
};

const COLORS: Record<ToastVariant, string> = {
  success: 'text-[#15803D] bg-[#F0FDF4] border-[#BBF7D0]',
  error: 'text-[#B91C1C] bg-[#FEF2F2] border-[#FECACA]',
  info: 'text-[#0284C7] bg-[#EFF6FF] border-[#BAE6FD]',
};

/* ─── Single Toast item ──────────────────────────────────────── */
const ToastItem: React.FC<{ toast: Toast; onClose: () => void }> = ({
  toast,
  onClose,
}) => {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const dur = toast.duration ?? 4000;
    timerRef.current = setTimeout(onClose, dur);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [toast.duration, onClose]);

  return (
    <m.div
      layout
      initial={{ opacity: 0, y: -12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-start gap-3 w-full max-w-sm rounded-xl border shadow-lg px-4 py-3 ${COLORS[toast.variant]}`}
      role="alert"
      aria-live="polite"
    >
      {ICONS[toast.variant]}
      <div className="flex-1 min-w-0">
        <p className="text-[13.5px] font-semibold leading-snug">{toast.title}</p>
        {toast.message && (
          <p className="text-[12.5px] opacity-80 mt-0.5 leading-snug">
            {toast.message}
          </p>
        )}
      </div>
      <button
        onClick={onClose}
        aria-label="Dismiss notification"
        className="shrink-0 opacity-50 hover:opacity-100 transition-opacity mt-0.5"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </m.div>
  );
};

/* ─── Provider ───────────────────────────────────────────────── */
export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counterRef = useRef(0);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<Toast, 'id'>) => {
      const id = `toast-${++counterRef.current}`;
      setToasts((prev) => {
        // Max 5 stacked toasts
        const next = [...prev, { ...toast, id }];
        return next.length > 5 ? next.slice(next.length - 5) : next;
      });
    },
    []
  );

  const success = useCallback(
    (title: string, message?: string) =>
      addToast({ variant: 'success', title, message }),
    [addToast]
  );
  const error = useCallback(
    (title: string, message?: string) =>
      addToast({ variant: 'error', title, message }),
    [addToast]
  );
  const info = useCallback(
    (title: string, message?: string) =>
      addToast({ variant: 'info', title, message }),
    [addToast]
  );

  return (
    <ToastContext.Provider value={{ addToast, removeToast, success, error, info }}>
      {children}

      {/* Toast portal — fixed bottom-right */}
      <div
        className="fixed bottom-5 right-5 z-[9999] flex flex-col-reverse gap-2 items-end pointer-events-none"
        aria-label="Notifications"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {toasts.map((t) => (
            <div key={t.id} className="pointer-events-auto w-full max-w-sm">
              <ToastItem
                toast={t}
                onClose={() => removeToast(t.id)}
              />
            </div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

/* ─── Hook ───────────────────────────────────────────────────── */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
