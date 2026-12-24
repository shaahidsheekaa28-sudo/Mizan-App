import React, { useEffect, useRef, useState } from 'react';
import {
  CalendarDays,
  Download,
  FileSpreadsheet,
  HardDrive,
  Lock,
  Moon,
  Shield,
  Sun,
  Unlock,
  Upload,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { getSurah } from '../data/surahs';
import { CALENDAR_TEXTS } from '../lib/calendar';
import {
  getLibraryFile,
  getStorageSummary,
  saveLibraryFile,
  type NoorState,
} from '../lib/db';
import { getSubjectLabel, type TranslationDict } from '../lib/i18n';
import {
  base64ToBlob,
  blobToBase64,
  currentMonthISO,
  downloadCSV,
  formatBytes,
  scoreTotal,
  todayISO,
  triggerBlobDownload,
} from '../lib/utils';
import type { AppSettings, BackupPayload, Language } from '../types';
import { CloudSyncCard } from './CloudSyncCard';
import { ModalSheet } from './ModalSheet';
import type { PinModalMode } from './PinLockModal';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsBackupModalProps {
  open: boolean;
  onClose: () => void;
  state: NoorState;
  lang: Language;
  isOnline: boolean;
  isLocked: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenCalendar: () => void;
  onUpdateSettings: (next: AppSettings) => void;
  onRestoreState: (restored: NoorState) => void;
  onOpenPinModal: (mode: PinModalMode) => void;
  onLockNow: () => void;
  onNotify: (msg: string) => void;
  requireUnlock: (action: () => void) => void;
  t: TranslationDict;
}

export const SettingsBackupModal: React.FC<SettingsBackupModalProps> = ({
  open,
  onClose,
  state,
  lang,
  isOnline,
  isLocked,
  isDark,
  onToggleTheme,
  onOpenCalendar,
  onUpdateSettings,
  onRestoreState,
  onOpenPinModal,
  onLockNow,
  onNotify,
  requireUnlock,
  t,
}) => {
  const [centerName, setCenterName] = useState(state.settings.centerName);
  const [monthlyFee, setMonthlyFee] = useState(String(state.settings.monthlyFeeAmount));
  const [currency, setCurrency] = useState(state.settings.currency);
  const [includePdfs, setIncludePdfs] = useState(true);
  const [busy, setBusy] = useState(false);
  const [storage, setStorage] = useState({ pdfCount: 0, totalBytes: 0 });
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setCenterName(state.settings.centerName);
    setMonthlyFee(String(state.settings.monthlyFeeAmount));
    setCurrency(state.settings.currency);
    void getStorageSummary().then(setStorage);
  }, [open, state.settings, state.resources.length]);

  const totalRecords =
    state.students.length +
    state.attendance.length +
    state.fees.length +
    state.hifzLogs.length +
    state.scores.length +
    state.timetable.length +
    state.resources.length;

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    requireUnlock(() => {
      const feeNum = Math.max(0, Number(monthlyFee) || 0);
      onUpdateSettings({
        ...state.settings,
        centerName: centerName.trim() || 'Markaz Mizan',
        monthlyFeeAmount: feeNum,
        currency: currency.trim() || 'ETB',
      });
      onNotify(t.common.saved);
    });
  };

  const handleDownloadJson = async () => {
    setBusy(true);
    try {
      const payload: BackupPayload = {
        schemaVersion: 1,
        appName: 'Mizan app',
        exportedAt: new Date().toISOString(),
        settings: state.settings,
        students: state.students,
        attendance: state.attendance,
        fees: state.fees,
        hifzLogs: state.hifzLogs,
        scores: state.scores,
        timetable: state.timetable,
        resources: state.resources,
      };
      if (includePdfs) {
        const embedded: Record<string, { mimeType: string; base64: string }> = {};
        for (const res of state.resources) {
          if (res.kind !== 'pdf') continue;
          const blob = await getLibraryFile(res.id);
          if (blob && blob.size <= 4 * 1024 * 1024) {
            embedded[res.id] = {
              mimeType: blob.type || 'application/pdf',
              base64: await blobToBase64(blob),
            };
          }
        }
        payload.embeddedFiles = embedded;
      }
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      triggerBlobDownload(blob, `mizan-app-backup-${todayISO()}.json`);
      onNotify(t.common.saved);
    } finally {
      setBusy(false);
    }
  };

  const handleRestoreFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    requireUnlock(async () => {
      setBusy(true);
      try {
        const text = await file.text();
        const parsed = JSON.parse(text) as Partial<BackupPayload>;
        if (
          !parsed ||
          !Array.isArray(parsed.students) ||
          !Array.isArray(parsed.attendance) ||
          !Array.isArray(parsed.hifzLogs) ||
          !Array.isArray(parsed.scores) ||
          !parsed.settings
        ) {
          onNotify(t.backup.restoreError);
          return;
        }
        if (parsed.embeddedFiles && typeof parsed.embeddedFiles === 'object') {
          for (const [id, entry] of Object.entries(parsed.embeddedFiles)) {
            if (entry && typeof entry.base64 === 'string') {
              const blob = base64ToBlob(entry.base64, entry.mimeType || 'application/pdf');
              await saveLibraryFile(id, blob);
            }
          }
        }
        onRestoreState({
          settings: { ...state.settings, ...parsed.settings },
          students: parsed.students,
          attendance: parsed.attendance,
          fees: Array.isArray(parsed.fees) ? parsed.fees : [],
          hifzLogs: parsed.hifzLogs,
          scores: parsed.scores,
          timetable: Array.isArray(parsed.timetable) ? parsed.timetable : [],
          resources: Array.isArray(parsed.resources) ? parsed.resources : [],
        });
        const nextStorage = await getStorageSummary();
        setStorage(nextStorage);
        onNotify(t.backup.restoreSuccess);
      } catch {
        onNotify(t.backup.restoreError);
      } finally {
        setBusy(false);
      }
    });
  };

  const exportStudentsCsv = () => {
    const month = currentMonthISO();
    const headers = [
      t.students.fullName,
      t.students.age,
      t.common.grade,
      t.students.hifzGroup,
      t.students.parentPhone,
      t.students.enrolled,
      `${t.students.filterFee} (${month})`,
    ];
    const rows = state.students.map((s) => {
      const fee = state.fees.find((f) => f.studentId === s.id && f.month === month);
      return [
        s.fullName,
        s.age,
        s.grade,
        s.hifzGroup,
        s.parentPhone,
        s.enrolledAt,
        fee?.status === 'paid' ? t.students.paid : t.students.unpaid,
      ];
    });
    downloadCSV(`mizan-students-${month}.csv`, headers, rows);
    onNotify(t.common.saved);
  };

  const exportAttendanceCsv = () => {
    const studentMap = new Map(state.students.map((s) => [s.id, s]));
    const headers = [t.common.date, t.students.fullName, t.common.grade, t.students.hifzGroup, t.students.tabAttendance];
    const rows = [...state.attendance]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((a) => {
        const s = studentMap.get(a.studentId);
        return [a.date, s?.fullName ?? a.studentId, s?.grade ?? '', s?.hifzGroup ?? '', a.status];
      });
    downloadCSV(`mizan-attendance-${todayISO()}.csv`, headers, rows);
    onNotify(t.common.saved);
  };

  const exportHifzCsv = () => {
    const studentMap = new Map(state.students.map((s) => [s.id, s]));
    const headers = [
      t.common.date,
      t.students.fullName,
      t.students.hifzGroup,
      t.education.category,
      t.hifz.juz,
      t.hifz.surah,
      t.hifz.ayahFrom,
      t.hifz.ayahTo,
      t.hifz.pageFrom,
      t.hifz.pageTo,
      t.hifz.rating,
      t.common.notes,
    ];
    const rows = [...state.hifzLogs]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((h) => {
        const s = studentMap.get(h.studentId);
        const surah = getSurah(h.surahNumber);
        return [
          h.date,
          s?.fullName ?? h.studentId,
          s?.hifzGroup ?? '',
          h.type === 'new' ? t.hifz.typeNew : t.hifz.typeRevision,
          h.juz,
          `${surah.number}. ${surah.name}`,
          h.ayahFrom,
          h.ayahTo,
          h.pageFrom ?? '',
          h.pageTo ?? '',
          h.rating,
          h.notes ?? '',
        ];
      });
    downloadCSV(`mizan-hifz-${todayISO()}.csv`, headers, rows);
    onNotify(t.common.saved);
  };

  const exportScoresCsv = () => {
    const studentMap = new Map(state.students.map((s) => [s.id, s]));
    const headers = [
      t.education.term,
      t.students.fullName,
      t.common.grade,
      t.common.subject,
      t.education.homework,
      t.education.midExam,
      t.education.finalExam,
      t.common.total,
    ];
    const rows = state.scores.map((sc) => {
      const s = studentMap.get(sc.studentId);
      return [
        sc.term,
        s?.fullName ?? sc.studentId,
        s?.grade ?? '',
        getSubjectLabel(t, sc.subject),
        sc.homework,
        sc.midExam,
        sc.finalExam,
        scoreTotal(sc),
      ];
    });
    downloadCSV(`mizan-scores-${todayISO()}.csv`, headers, rows);
    onNotify(t.common.saved);
  };

  const exportFullSummaryCsv = () => {
    const month = currentMonthISO();
    const headers = [
      t.students.fullName,
      t.common.grade,
      t.students.hifzGroup,
      t.students.parentPhone,
      t.students.present,
      t.students.absent,
      t.students.latestHifz,
      t.education.overallAverage,
      `${t.students.filterFee} (${month})`,
    ];
    const rows = state.students.map((s) => {
      const att = state.attendance.filter((a) => a.studentId === s.id);
      const present = att.filter((a) => a.status === 'present').length;
      const absent = att.filter((a) => a.status === 'absent').length;
      const hifz = [...state.hifzLogs]
        .filter((h) => h.studentId === s.id)
        .sort((a, b) => b.date.localeCompare(a.date))[0];
      const latestHifz = hifz
        ? `Juz ${hifz.juz} ${getSurah(hifz.surahNumber).name} (${hifz.ayahFrom}-${hifz.ayahTo})`
        : '';
      const sc = state.scores.filter((x) => x.studentId === s.id);
      const avg = sc.length ? (sc.reduce((sum, x) => sum + scoreTotal(x), 0) / sc.length).toFixed(1) : '';
      const fee = state.fees.find((f) => f.studentId === s.id && f.month === month);
      return [
        s.fullName,
        s.grade,
        s.hifzGroup,
        s.parentPhone,
        present,
        absent,
        latestHifz,
        avg,
        fee?.status === 'paid' ? t.students.paid : t.students.unpaid,
      ];
    });
    downloadCSV(`mizan-summary-report-${todayISO()}.csv`, headers, rows);
    onNotify(t.common.saved);
  };

  return (
    <ModalSheet
      open={open}
      onClose={onClose}
      title={t.backup.title}
      subtitle={t.backup.subtitle}
      maxWidthClass="sm:max-w-xl"
      closeLabel={t.common.close}
    >
      <div className="space-y-6">
        {/* Theme & PWA Install */}
        <section className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3ECE7] pb-5 dark:border-[#1E352D]">
          <div>
            <h3 className="text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
              {t.backup.pwaSection}
            </h3>
            <p className="mt-0.5 text-xs text-[#5A7269] dark:text-[#8BA69B]">{t.backup.pwaDesc}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <PWAInstallButton t={t} variant="settings" />
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 py-2 text-sm font-medium text-[#0E1F19] transition-colors hover:bg-[#E3ECE7] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] dark:hover:bg-[#223B32] cursor-pointer whitespace-nowrap"
            >
              {isDark ? <Sun className="h-4 w-4 text-[#E2B857]" /> : <Moon className="h-4 w-4 text-[#065F46]" />}
              <span>{isDark ? t.common.lightMode : t.common.darkMode}</span>
            </button>
          </div>
        </section>

        {/* Offline Status & Tri-Calendar */}
        {(() => {
          const ct = CALENDAR_TEXTS[lang];
          return (
            <section className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3ECE7] pb-5 dark:border-[#1E352D]">
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                  {ct.offlineStatusTitle}
                </h3>
                <p className="mt-0.5 text-xs text-[#5A7269] dark:text-[#8BA69B]">
                  {ct.offlineStatusDesc}
                </p>
                <p
                  className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold ${
                    isOnline
                      ? 'text-[#065F46] dark:text-[#34D399]'
                      : 'text-[#875F10] dark:text-[#E2B857]'
                  }`}
                >
                  {isOnline ? (
                    <Wifi className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <WifiOff className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{isOnline ? ct.onlineStatus : ct.offlineStatus}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCalendar();
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#EBF1EE] px-3.5 py-2 text-sm font-medium text-[#065F46] transition-colors hover:bg-[#DCE6E0] dark:bg-[#182C25] dark:text-[#34D399] dark:hover:bg-[#223B32] cursor-pointer whitespace-nowrap"
              >
                <CalendarDays className="h-4 w-4 shrink-0" />
                <span>{ct.openCalendar}</span>
              </button>
            </section>
          );
        })()}

        {/* Teacher PIN Lock */}
        <section className="border-b border-[#E3ECE7] pb-5 dark:border-[#1E352D]">
          <div className="flex items-start gap-3">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#065F46] dark:text-[#34D399]" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                  {t.security.pinLock}
                </h3>
                <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                  {!state.settings.pinEnabled
                    ? t.security.teacherMode
                    : isLocked
                      ? t.security.pinLocked
                      : t.security.pinUnlocked}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#5A7269] dark:text-[#8BA69B]">
                {t.security.pinDescription}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {!state.settings.pinEnabled ? (
                  <button
                    type="button"
                    onClick={() => onOpenPinModal('setup')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#065F46] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#052017] cursor-pointer"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>{t.security.enablePin}</span>
                  </button>
                ) : (
                  <>
                    {isLocked ? (
                      <button
                        type="button"
                        onClick={() => onOpenPinModal('unlock')}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#065F46] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#052017] cursor-pointer"
                      >
                        <Unlock className="h-3.5 w-3.5" />
                        <span>{t.security.unlock}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={onLockNow}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#EBF1EE] px-4 py-2 text-xs font-medium text-[#0E1F19] transition-colors hover:bg-[#DCE6E0] dark:bg-[#182C25] dark:text-[#EDF4F0] cursor-pointer"
                      >
                        <Lock className="h-3.5 w-3.5" />
                        <span>{t.security.lockNow}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenPinModal('change')}
                      className="inline-flex min-h-[42px] items-center rounded-xl border border-[#D7E2DC] px-3.5 py-2 text-xs font-medium text-[#0E1F19] transition-colors hover:bg-[#F4F7F5] dark:border-[#223B32] dark:text-[#EDF4F0] dark:hover:bg-[#182C25] cursor-pointer"
                    >
                      {t.security.changePin}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenPinModal('disable')}
                      className="inline-flex min-h-[42px] items-center rounded-xl px-3.5 py-2 text-xs font-medium text-[#9F1239] transition-colors hover:bg-[#9F1239]/10 dark:text-[#FB7185] cursor-pointer"
                    >
                      {t.security.disablePin}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Center Settings */}
        <form onSubmit={handleSaveSettings} className="space-y-3 border-b border-[#E3ECE7] pb-5 dark:border-[#1E352D]">
          <h3 className="text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
            {t.backup.centerSettings}
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="block sm:col-span-3">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.backup.centerName}
              </span>
              <input
                type="text"
                value={centerName}
                onChange={(e) => setCenterName(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.backup.monthlyFee}
              </span>
              <input
                type="number"
                min={0}
                value={monthlyFee}
                onChange={(e) => setMonthlyFee(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.backup.currency}
              </span>
              <input
                type="text"
                value={currency}
                maxLength={8}
                onChange={(e) => setCurrency(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
          </div>
          <button
            type="submit"
            className="inline-flex min-h-[42px] items-center rounded-xl bg-[#EBF1EE] px-4 py-2 text-xs font-semibold text-[#065F46] transition-colors hover:bg-[#DCE6E0] dark:bg-[#182C25] dark:text-[#34D399] dark:hover:bg-[#223B32] cursor-pointer"
          >
            {t.backup.saveSettings}
          </button>
        </form>

        {/* Firebase Cloud Sync (Google Sign-In) */}
        <CloudSyncCard
          state={state}
          lang={lang}
          isOnline={isOnline}
          onRestoreState={onRestoreState}
          requireUnlock={requireUnlock}
          onNotify={onNotify}
        />

        {/* JSON Backup & Restore */}
        <section className="space-y-3 border-b border-[#E3ECE7] pb-5 dark:border-[#1E352D]">
          <h3 className="text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
            {t.backup.jsonBackup}
          </h3>
          <p className="text-xs leading-relaxed text-[#5A7269] dark:text-[#8BA69B]">
            {t.backup.jsonBackupDesc}
          </p>
          <label className="flex items-center gap-2.5 text-xs text-[#425A51] dark:text-[#A9C0B6] cursor-pointer">
            <input
              type="checkbox"
              checked={includePdfs}
              onChange={(e) => setIncludePdfs(e.target.checked)}
              className="h-4 w-4 rounded accent-[#065F46] dark:accent-[#34D399]"
            />
            <span>{t.backup.includePdfs}</span>
          </label>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleDownloadJson()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#065F46] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#044E3A] disabled:opacity-50 dark:bg-[#10B981] dark:text-[#052017] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>{t.backup.downloadBackup}</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D7E2DC] bg-white px-4 py-2 text-xs font-medium text-[#0E1F19] transition-colors hover:bg-[#F4F7F5] disabled:opacity-50 dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] dark:hover:bg-[#223B32] cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              <span>{t.backup.restoreBackup}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={(e) => void handleRestoreFile(e)}
              className="hidden"
            />
          </div>
        </section>

        {/* CSV / Excel Reports */}
        <section className="space-y-3 border-b border-[#E3ECE7] pb-5 dark:border-[#1E352D]">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" />
            <h3 className="text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
              {t.backup.csvExports}
            </h3>
          </div>
          <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">{t.backup.csvExportsDesc}</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              { label: t.backup.exportFullReportCsv, fn: exportFullSummaryCsv },
              { label: t.backup.exportStudentsCsv, fn: exportStudentsCsv },
              { label: t.backup.exportAttendanceCsv, fn: exportAttendanceCsv },
              { label: t.backup.exportHifzCsv, fn: exportHifzCsv },
              { label: t.backup.exportScoresCsv, fn: exportScoresCsv },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.fn}
                className="flex min-h-[42px] items-center justify-between gap-2 rounded-xl border border-[#D7E2DC] px-3.5 py-2 text-start text-xs font-medium text-[#0E1F19] transition-colors hover:bg-[#F4F7F5] dark:border-[#223B32] dark:text-[#EDF4F0] dark:hover:bg-[#182C25] cursor-pointer"
              >
                <span className="truncate">{item.label}</span>
                <Download className="h-3.5 w-3.5 shrink-0 text-[#5A7269] dark:text-[#8BA69B]" />
              </button>
            ))}
          </div>
        </section>

        {/* Storage summary */}
        <section className="flex items-center gap-3 text-xs text-[#5A7269] dark:text-[#8BA69B]">
          <HardDrive className="h-4 w-4 shrink-0 text-[#875F10] dark:text-[#E2B857]" />
          <div>
            <span className="font-medium text-[#0E1F19] dark:text-[#EDF4F0]">{t.backup.storageTitle}: </span>
            <span className="tabular-nums">
              {totalRecords} {t.backup.recordsCount} · {storage.pdfCount} {t.backup.pdfsStored} ({formatBytes(storage.totalBytes)})
            </span>
          </div>
        </section>
      </div>
    </ModalSheet>
  );
};
