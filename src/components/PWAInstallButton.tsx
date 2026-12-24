import React, { useState } from 'react';
import { Check, Download, Share } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { TranslationDict } from '../lib/i18n';

interface PWAInstallButtonProps {
  t: TranslationDict;
  variant?: 'hero' | 'settings';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ t, variant = 'hero' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    if (variant === 'settings') {
      return (
        <div className="inline-flex items-center gap-2 text-sm font-medium text-[#065F46] dark:text-[#34D399]">
          <Check className="h-4 w-4 shrink-0" />
          <span>{t.backup.pwaInstalled}</span>
        </div>
      );
    }
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  if (variant === 'hero' && !isInstallable && !isIOS) {
    return null;
  }

  const buttonClasses =
    variant === 'hero'
      ? 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/25 whitespace-nowrap shrink-0 cursor-pointer'
      : 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#065F46] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#052017] dark:hover:bg-[#34D399] whitespace-nowrap shrink-0 cursor-pointer';

  return (
    <>
      <button type="button" onClick={handleClick} className={buttonClasses}>
        {isIOS && !isInstallable ? <Share className="h-4 w-4 shrink-0" /> : <Download className="h-4 w-4 shrink-0" />}
        <span>{isIOS && !isInstallable ? t.common.installIOS : t.common.installApp}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 backdrop-blur-xs sm:items-center animate-fade-in"
          onClick={() => setShowGuide(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-[#D7E2DC] bg-white p-6 text-start text-[#0E1F19] shadow-xl dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="pwa-install-guide-title" className="font-display text-lg font-semibold">
              {isIOS ? t.common.installIOSTitle : t.common.installGuideTitle}
            </h3>
            {isIOS ? (
              <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#425A51] dark:text-[#A9C0B6]">
                <p>{t.common.installIOSStep1}</p>
                <p>{t.common.installIOSStep2}</p>
              </div>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-[#425A51] dark:text-[#A9C0B6]">
                {t.common.installGuideDesc}
              </p>
            )}
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-[#065F46] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#052017] cursor-pointer"
            >
              {t.common.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
