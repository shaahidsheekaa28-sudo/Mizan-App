import { getSurah } from '../data/surahs';
import type {
  AttendanceRecord,
  DayOfWeek,
  ExamScore,
  FeeRecord,
  HifzLog,
  Language,
  Student,
} from '../types';
import { getSubjectLabel, type TranslationDict } from './i18n';

export function todayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function currentMonthISO(): string {
  return todayISO().slice(0, 7);
}

export function offsetDateISO(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getTodayDayOfWeek(): DayOfWeek {
  const map: DayOfWeek[] = [
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
  ];
  return map[new Date().getDay()];
}

export function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export async function hashPin(pin: string): Promise<string> {
  const salted = `noor_app_pin_v1:${pin}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(salted);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic FNV-1a hex if crypto.subtle is unavailable on plain HTTP
  let h = 0x811c9dc5;
  for (let i = 0; i < salted.length; i++) {
    h ^= salted.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return `fnv_${(h >>> 0).toString(16).padStart(8, '0')}`;
}

export function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'N';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function scoreTotal(score: Pick<ExamScore, 'homework' | 'midExam' | 'finalExam'>): number {
  return Math.round((Number(score.homework || 0) + Number(score.midExam || 0) + Number(score.finalExam || 0)) * 10) / 10;
}

export function sanitizePhoneForWhatsApp(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

export function sanitizePhoneForSMS(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

export function buildParentReport(params: {
  student: Student;
  centerName: string;
  month: string;
  attendance: AttendanceRecord[];
  fee: FeeRecord | undefined;
  hifzLogs: HifzLog[];
  scores: ExamScore[];
  t: TranslationDict;
  lang: Language;
}): string {
  const { student, centerName, month, attendance, fee, hifzLogs, scores, t, lang } = params;

  const studentAtt = attendance.filter((a) => a.studentId === student.id);
  const present = studentAtt.filter((a) => a.status === 'present').length;
  const absent = studentAtt.filter((a) => a.status === 'absent').length;
  const excused = studentAtt.filter((a) => a.status === 'excused').length;

  const studentHifz = [...hifzLogs]
    .filter((h) => h.studentId === student.id)
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));

  const latestNew = studentHifz.find((h) => h.type === 'new');
  const latestRev = studentHifz.find((h) => h.type === 'revision');

  const formatHifzLine = (log: HifzLog) => {
    const surah = getSurah(log.surahNumber);
    const surahName = lang === 'ar' ? surah.arabic : surah.name;
    const rating =
      log.rating === 'excellent'
        ? t.hifz.excellent
        : log.rating === 'good'
          ? t.hifz.good
          : t.hifz.needsRevision;
    const pagePart =
      log.pageFrom !== undefined
        ? `, ${t.hifz.pages} ${
            log.pageTo !== undefined && log.pageTo !== log.pageFrom
              ? `${log.pageFrom}-${log.pageTo}`
              : log.pageFrom
          }`
        : '';
    return `${t.hifz.juz} ${log.juz}, ${surahName} (${log.ayahFrom}-${log.ayahTo})${pagePart} — ${rating}`;
  };

  const studentScores = scores.filter((s) => s.studentId === student.id);
  const avg =
    studentScores.length > 0
      ? (studentScores.reduce((sum, s) => sum + scoreTotal(s), 0) / studentScores.length).toFixed(1)
      : null;

  const feeText = fee?.status === 'paid' ? t.students.paid : t.students.unpaid;

  const lines: string[] = [
    `${t.students.reportHeader} — ${centerName}`,
    `${student.fullName} | ${t.common.grade} ${student.grade} | ${student.hifzGroup}`,
    '',
    `${t.students.reportAttendance}: ${t.students.present}: ${present}, ${t.students.absent}: ${absent}, ${t.students.excused}: ${excused}`,
  ];

  if (latestNew || latestRev) {
    lines.push(`${t.students.reportHifz}:`);
    if (latestNew) lines.push(`- ${t.hifz.typeNew}: ${formatHifzLine(latestNew)}`);
    if (latestRev) lines.push(`- ${t.hifz.typeRevision}: ${formatHifzLine(latestRev)}`);
  } else {
    lines.push(`${t.students.reportHifz}: ${t.students.noHifzYet}`);
  }

  if (studentScores.length > 0 && avg !== null) {
    lines.push(`${t.students.reportEducation} (${t.common.average}: ${avg}%):`);
    studentScores.slice(0, 6).forEach((s) => {
      lines.push(`- ${getSubjectLabel(t, s.subject)}: ${scoreTotal(s)}/100`);
    });
  } else {
    lines.push(`${t.students.reportEducation}: ${t.students.noScoresYet}`);
  }

  lines.push(`${t.students.reportFee} (${month}): ${feeText}`);
  lines.push('');
  lines.push(t.students.reportFooter);

  return lines.join('\n');
}

function escapeCsvCell(value: string | number | null | undefined): string {
  const raw = String(value ?? '');
  // Neutralize spreadsheet formula injection characters
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function downloadCSV(filename: string, headers: string[], rows: (string | number | null | undefined)[][]): void {
  // Include UTF-8 BOM so Excel opens Arabic, Amharic, and Afaan Oromoo characters properly
  const csv = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ].join('\r\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  triggerBlobDownload(blob, filename);
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function blobToBase64(blob: Blob): Promise<string> {
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      const idx = res.indexOf(',');
      resolve(idx >= 0 ? res.slice(idx + 1) : res);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export function base64ToBlob(base64: string, mimeType = 'application/pdf'): Blob {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export function getRecentDates(count = 7): { iso: string; dayNum: string; dayOfWeek: DayOfWeek }[] {
  const map: DayOfWeek[] = [
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
  ];
  const list: { iso: string; dayNum: string; dayOfWeek: DayOfWeek }[] = [];
  for (let i = -(count - 1); i <= 0; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    list.push({
      iso: `${y}-${m}-${day}`,
      dayNum: String(d.getDate()),
      dayOfWeek: map[d.getDay()],
    });
  }
  return list;
}
