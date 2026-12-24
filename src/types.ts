export type Language = 'om' | 'ar' | 'en' | 'am';

export type NavTab = 'home' | 'students' | 'hifz' | 'education' | 'library';

export type GradeLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export const GRADES: GradeLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export type HifzGroup =
  | 'Hifzi'
  | "Muraja'aa"
  | 'Halaqah Al-Fajr'
  | 'Halaqah An-Noor'
  | 'Halaqah Al-Huda'
  | 'Halaqah As-Salam'
  | 'Halaqah Al-Furqan';

export const HIFZ_GROUPS: HifzGroup[] = [
  'Hifzi',
  "Muraja'aa",
  'Halaqah Al-Fajr',
  'Halaqah An-Noor',
  'Halaqah Al-Huda',
  'Halaqah As-Salam',
  'Halaqah Al-Furqan',
];

export type SubjectId =
  | 'mathematics'
  | 'science_chemistry'
  | 'afaan_oromoo'
  | 'english'
  | 'amharic'
  | 'arabic'
  | 'ict'
  | 'biology'
  | 'physics';

export const SUBJECT_IDS: SubjectId[] = [
  'mathematics',
  'science_chemistry',
  'afaan_oromoo',
  'english',
  'amharic',
  'arabic',
  'ict',
  'biology',
  'physics',
];

export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export const DAYS_OF_WEEK: DayOfWeek[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

export interface Student {
  id: string;
  fullName: string;
  age: number;
  grade: GradeLevel;
  hifzGroup: string;
  parentPhone: string;
  enrolledAt: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'excused';

export interface AttendanceRecord {
  id: string; // `${date}_${studentId}`
  date: string; // YYYY-MM-DD
  studentId: string;
  status: AttendanceStatus;
}

export type FeeStatus = 'paid' | 'unpaid';

export interface FeeRecord {
  id: string; // `${month}_${studentId}`
  month: string; // YYYY-MM
  studentId: string;
  status: FeeStatus;
  amount: number;
  updatedAt: string;
}

export type HifzType = 'new' | 'revision';
export type HifzRating = 'excellent' | 'good' | 'needs_revision';

export interface HifzLog {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  type: HifzType;
  juz: number; // 1-30
  surahNumber: number; // 1-114
  ayahFrom: number;
  ayahTo: number;
  pageFrom?: number; // 1-604 (optional)
  pageTo?: number; // 1-604 (optional)
  rating: HifzRating;
  notes?: string;
  createdAt: string;
}

export interface ExamScore {
  id: string; // `${term}_${studentId}_${subject}`
  studentId: string;
  subject: SubjectId;
  term: string;
  homework: number; // 0-20
  midExam: number; // 0-30
  finalExam: number; // 0-50
  updatedAt: string;
}

export type ScheduleCategory = 'hifz' | 'modern';

export interface TimetableSlot {
  id: string;
  day: DayOfWeek;
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  title: string;
  category: ScheduleCategory;
  gradeOrGroup: string;
  teacher?: string;
}

export type LibraryCategory = 'textbook' | 'summary' | 'question';

export interface PracticeQuestionItem {
  id: string;
  question: string;
  answer: string;
}

export interface LibraryResource {
  id: string;
  category: LibraryCategory;
  title: string;
  grade: GradeLevel;
  subject: SubjectId;
  kind: 'pdf' | 'text' | 'qa';
  fileName?: string;
  fileSize?: number;
  textContent?: string;
  questions?: PracticeQuestionItem[];
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  centerName: string;
  monthlyFeeAmount: number;
  currency: string;
  pinEnabled: boolean;
  pinHash: string; // SHA-256 hex of 4-digit PIN
  defaultTerm: string;
}

export interface BackupPayload {
  schemaVersion: number;
  appName: 'Mizan app' | 'Mizaan' | 'Noor App';
  exportedAt: string;
  settings: AppSettings;
  students: Student[];
  attendance: AttendanceRecord[];
  fees: FeeRecord[];
  hifzLogs: HifzLog[];
  scores: ExamScore[];
  timetable: TimetableSlot[];
  resources: LibraryResource[];
  embeddedFiles?: Record<string, { mimeType: string; base64: string }>;
}

export interface SurahInfo {
  number: number;
  name: string;
  arabic: string;
  ayahs: number;
  juz: number;
}
