import type { Student } from '../types';

export const STUDENTS_ROSTER_MIGRATION_FLAG = 'mizan_students_roster_v1';

interface RawStudentEntry {
  id: number;
  name: string;
  track: 'Hifzi' | "Muraja'aa";
}

export const USER_STUDENTS_ROSTER: RawStudentEntry[] = [
  { id: 1, name: 'Ahmed Jundii', track: 'Hifzi' },
  { id: 2, name: 'Ammaar Kamaal', track: 'Hifzi' },
  { id: 3, name: 'Bilaalaal Xaahaa', track: 'Hifzi' },
  { id: 4, name: 'Ibsaa Abbaas', track: 'Hifzi' },
  { id: 5, name: 'Jamaal Kaliil', track: 'Hifzi' },
  { id: 6, name: 'Kaalid Abdurahmaan', track: "Muraja'aa" },
  { id: 7, name: 'Maahii Roobaa', track: 'Hifzi' },
  { id: 8, name: 'Maahir Jamaal', track: "Muraja'aa" },
  { id: 9, name: 'Mararaa Abdulhakiim', track: 'Hifzi' },
  { id: 10, name: "Mus'aab Abdii", track: 'Hifzi' },
  { id: 11, name: 'Nadhii Haassan', track: 'Hifzi' },
  { id: 12, name: 'Ramadaan Hasan', track: 'Hifzi' },
];

export const LEGACY_DEMO_STUDENT_IDS = new Set([
  'stu_1',
  'stu_2',
  'stu_3',
  'stu_4',
  'stu_5',
  'stu_6',
  'stu_7',
  'stu_8',
  'stu_9',
  'stu_10',
]);

export const LEGACY_DEMO_STUDENT_NAMES = new Set([
  'Abdullahi Hassan Musa',
  'Amina Mohammed Kemal',
  'Bilal Ahmed Kedir',
  'Fatima Ibrahim Tola',
  'Yusuf Adem Abdella',
  'Sumaya Usman Beker',
  'Hamza Aliyi Shukur',
  'Maryam Jemal Roba',
  'Khalid Dawud Nuri',
  'Hafsa Suleyman Haji',
]);

export function createUserStudents(enrolledAt: string): Student[] {
  return USER_STUDENTS_ROSTER.map((entry) => ({
    id: `student_${entry.id}`,
    fullName: entry.name,
    age: 10,
    grade: 1,
    hifzGroup: entry.track,
    parentPhone: '',
    enrolledAt,
  }));
}
