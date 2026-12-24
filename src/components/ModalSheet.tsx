import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  closeLabel?: string;
}

export const ModalSheet: React.FC<ModalSheetProps> = ({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'sm:max-w-lg',
  children,
  footer,
  closeLabel = 'Close',
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`flex max-h-[92vh] w-full flex-col rounded-t-3xl border border-[#D7E2DC] bg-white text-start text-[#0E1F19] shadow-2xl dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] sm:rounded-3xl ${maxWidthClass} animate-sheet-up`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center pt-3 sm:hidden">
          <div className="h-1.5 w-10 rounded-full bg-[#CBD7D0] dark:bg-[#2E4D42]" />
        </div>
        <div className="flex items-start justify-between gap-4 border-b border-[#E3ECE7] px-5 py-4 dark:border-[#1E352D]">
          <div className="min-w-0">
            <h2
              dir="auto"
              className="font-display text-lg font-semibold leading-snug text-[#0E1F19] dark:text-[#EDF4F0]"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[#5A7269] dark:text-[#8BA69B]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#425A51] transition-colors hover:bg-[#EBF1EE] dark:text-[#A9C0B6] dark:hover:bg-[#182C25] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>

        {footer && (
          <div className="border-t border-[#E3ECE7] px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] dark:border-[#1E352D]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
