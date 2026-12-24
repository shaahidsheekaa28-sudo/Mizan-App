import React, { useState } from 'react';
import { Check, Copy, MessageCircle, Smartphone } from 'lucide-react';
import type { TranslationDict } from '../lib/i18n';
import { sanitizePhoneForSMS, sanitizePhoneForWhatsApp } from '../lib/utils';
import type { Student } from '../types';
import { ModalSheet } from './ModalSheet';

interface ParentReportModalProps {
  open: boolean;
  student: Student | null;
  reportText: string;
  onClose: () => void;
  onCopied: () => void;
  t: TranslationDict;
}

export const ParentReportModal: React.FC<ParentReportModalProps> = ({
  open,
  student,
  reportText,
  onClose,
  onCopied,
  t,
}) => {
  const [copied, setCopied] = useState(false);

  if (!student) return null;

  const waPhone = sanitizePhoneForWhatsApp(student.parentPhone);
  const smsPhone = sanitizePhoneForSMS(student.parentPhone);
  const encoded = encodeURIComponent(reportText);
  const waHref = waPhone ? `https://wa.me/${waPhone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
  const smsHref = smsPhone ? `sms:${smsPhone}?body=${encoded}` : `sms:?body=${encoded}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      onCopied();
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = reportText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      onCopied();
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <ModalSheet
      open={open}
      onClose={onClose}
      title={t.students.parentReportTitle}
      subtitle={`${student.fullName} · ${student.parentPhone || t.students.phoneRequired}`}
      closeLabel={t.common.close}
    >
      <div className="space-y-4">
        <pre className="whitespace-pre-wrap break-words rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] p-4 font-sans text-sm leading-relaxed text-[#0E1F19] dark:border-[#223B32] dark:bg-[#0A1411] dark:text-[#EDF4F0]">
          {reportText}
        </pre>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#065F46] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#052017] dark:hover:bg-[#34D399] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{t.students.shareWhatsApp}</span>
          </a>

          <a
            href={smsHref}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#D7E2DC] bg-white px-4 py-2.5 text-sm font-medium text-[#0E1F19] transition-colors hover:bg-[#EBF1EE] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] dark:hover:bg-[#223B32] whitespace-nowrap"
          >
            <Smartphone className="h-4 w-4 shrink-0" />
            <span>{t.students.shareSMS}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#EBF1EE] px-4 py-2 text-sm font-medium text-[#0E1F19] transition-colors hover:bg-[#DCE6E0] dark:bg-[#182C25] dark:text-[#EDF4F0] dark:hover:bg-[#223B32] cursor-pointer"
        >
          {copied ? <Check className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" /> : <Copy className="h-4 w-4" />}
          <span>{copied ? t.common.copied : t.students.copyReport}</span>
        </button>
      </div>
    </ModalSheet>
  );
};
