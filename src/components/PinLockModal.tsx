import React, { useEffect, useState } from 'react';
import { Delete, Lock, ShieldCheck } from 'lucide-react';
import type { TranslationDict } from '../lib/i18n';
import { hashPin } from '../lib/utils';
import { ModalSheet } from './ModalSheet';

export type PinModalMode = 'unlock' | 'setup' | 'change' | 'disable';

interface PinLockModalProps {
  open: boolean;
  mode: PinModalMode;
  existingPinHash: string;
  onClose: () => void;
  onUnlocked: () => void;
  onPinUpdated: (newHash: string, enabled: boolean) => void;
  t: TranslationDict;
}

export const PinLockModal: React.FC<PinLockModalProps> = ({
  open,
  mode,
  existingPinHash,
  onClose,
  onUnlocked,
  onPinUpdated,
  t,
}) => {
  const [step, setStep] = useState<'verify' | 'new' | 'confirm'>('verify');
  const [digits, setDigits] = useState('');
  const [firstPin, setFirstPin] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setDigits('');
    setFirstPin('');
    setError('');
    if (mode === 'setup') {
      setStep('new');
    } else {
      setStep('verify');
    }
  }, [open, mode]);

  const handleDigit = async (num: string) => {
    if (digits.length >= 4) return;
    const next = digits + num;
    setDigits(next);
    setError('');

    if (next.length < 4) return;

    if (step === 'verify') {
      const hashed = await hashPin(next);
      if (hashed !== existingPinHash) {
        setError(t.security.pinIncorrect);
        setTimeout(() => setDigits(''), 180);
        return;
      }
      if (mode === 'unlock') {
        onUnlocked();
        onClose();
      } else if (mode === 'disable') {
        onPinUpdated('', false);
        onClose();
      } else if (mode === 'change') {
        setDigits('');
        setStep('new');
      }
      return;
    }

    if (step === 'new') {
      setFirstPin(next);
      setDigits('');
      setStep('confirm');
      return;
    }

    if (step === 'confirm') {
      if (next !== firstPin) {
        setError(t.security.pinMismatch);
        setDigits('');
        setFirstPin('');
        setStep('new');
        return;
      }
      const hashed = await hashPin(next);
      onPinUpdated(hashed, true);
      onClose();
    }
  };

  const handleBackspace = () => {
    setDigits((prev) => prev.slice(0, -1));
    setError('');
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        void handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const promptText =
    step === 'verify'
      ? t.security.enterPin
      : step === 'new'
        ? t.security.setPinPrompt
        : t.security.confirmPinPrompt;

  const title =
    mode === 'setup'
      ? t.security.enablePin
      : mode === 'change'
        ? t.security.changePin
        : mode === 'disable'
          ? t.security.disablePin
          : t.security.unlock;

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'back'];

  return (
    <ModalSheet
      open={open}
      onClose={onClose}
      title={title}
      maxWidthClass="sm:max-w-sm"
      closeLabel={t.common.close}
    >
      <div className="flex flex-col items-center py-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF1EE] text-[#065F46] dark:bg-[#182C25] dark:text-[#34D399]">
          {step === 'confirm' ? <ShieldCheck className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
        </div>
        <p className="mt-3 text-center text-sm font-medium text-[#0E1F19] dark:text-[#EDF4F0]">
          {promptText}
        </p>

        <div className="mt-5 flex items-center gap-4" dir="ltr" aria-label={promptText}>
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className={`h-3.5 w-3.5 rounded-full border-2 transition-colors ${
                digits.length > idx
                  ? 'border-[#065F46] bg-[#065F46] dark:border-[#34D399] dark:bg-[#34D399]'
                  : 'border-[#B8C7BF] bg-transparent dark:border-[#38584C]'
              }`}
            />
          ))}
        </div>

        <p className="mt-3 min-h-[20px] text-center text-xs font-medium text-[#9F1239] dark:text-[#FB7185]" role="alert">
          {error}
        </p>

        <div className="mt-4 grid w-full max-w-[264px] grid-cols-3 gap-3" dir="ltr">
          {keys.map((key, i) => {
            if (key === '') {
              return <div key={`empty_${i}`} />;
            }
            if (key === 'back') {
              return (
                <button
                  key="back"
                  type="button"
                  onClick={handleBackspace}
                  aria-label="Backspace"
                  className="flex h-14 items-center justify-center rounded-2xl text-[#425A51] transition-colors hover:bg-[#EBF1EE] active:scale-95 dark:text-[#A9C0B6] dark:hover:bg-[#182C25] cursor-pointer"
                >
                  <Delete className="h-5 w-5" />
                </button>
              );
            }
            return (
              <button
                key={key}
                type="button"
                onClick={() => void handleDigit(key)}
                className="flex h-14 items-center justify-center rounded-2xl bg-[#F4F7F5] font-display text-xl font-semibold tabular-nums text-[#0E1F19] transition-colors hover:bg-[#E3ECE7] active:scale-95 dark:bg-[#182C25] dark:text-[#EDF4F0] dark:hover:bg-[#223B32] cursor-pointer"
              >
                {key}
              </button>
            );
          })}
        </div>

        {mode === 'setup' && (
          <p className="mt-5 text-center text-xs leading-relaxed text-[#5A7269] dark:text-[#8BA69B]">
            {t.security.pinDescription}
          </p>
        )}
      </div>
    </ModalSheet>
  );
};
