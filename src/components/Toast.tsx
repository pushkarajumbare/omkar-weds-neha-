import { useEffect } from 'react';
import { Check, Info } from 'lucide-react';

export function Toast({
  message,
  tone = 'success',
  onClose,
}: {
  message: string | null;
  tone?: 'success' | 'info';
  onClose: () => void;
}) {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onClose, 3200);
    return () => window.clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 max-w-[92vw] modal-content"
    >
      <div className="flex items-center gap-2.5 rounded-full border border-[#c7ab7a]/60 bg-[#fffdfb]/96 px-5 py-2.5 text-sm font-medium text-[#5c3640] shadow-[0_14px_34px_-12px_rgba(92,54,64,0.3)] backdrop-blur-md">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f5e3e5] text-[#8c4656]">
          {tone === 'success' ? <Check className="h-3.5 w-3.5" /> : <Info className="h-3.5 w-3.5" />}
        </span>
        <span className="truncate sm:whitespace-normal">{message}</span>
      </div>
    </div>
  );
}
