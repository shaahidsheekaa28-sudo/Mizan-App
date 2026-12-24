import React, { useEffect, useMemo, useState } from 'react';
import { Pencil, Plus, Send, Trash2 } from 'lucide-react';
import type { NoorState } from '../lib/db';
import { getDayLabel, getSubjectLabel, type TranslationDict } from '../lib/i18n';
import { createId, getTodayDayOfWeek, scoreTotal, todayISO } from '../lib/utils';
import {
  DAYS_OF_WEEK,
  GRADES,
  SUBJECT_IDS,
  type DayOfWeek,
  type ExamScore,
  type ScheduleCategory,
  type Student,
  type SubjectId,
  type TimetableSlot,
} from '../types';
import { ModalSheet } from './ModalSheet';

export type EducationSubTab = 'scores' | 'timetable';

interface EducationViewProps {
  state: NoorState;
  t: TranslationDict;
  activeSubTab: EducationSubTab;
  onChangeSubTab: (tab: EducationSubTab) => void;
  onSaveScore: (score: ExamScore) => void;
  onDeleteScore: (id: string) => void;
  onSaveSlot: (slot: TimetableSlot) => void;
  onDeleteSlot: (id: string) => void;
  onOpenParentReport: (student: Student) => void;
  requireUnlock: (action: () => void) => void;
  onNotify: (msg: string) => void;
}

const TERMS = ['Semester 1', 'Semester 2'];

export const EducationView: React.FC<EducationViewProps> = ({
  state,
  t,
  activeSubTab,
  onChangeSubTab,
  onSaveScore,
  onDeleteScore,
  onSaveSlot,
  onDeleteSlot,
  onOpenParentReport,
  requireUnlock,
  onNotify,
}) => {
  // Scores state
  const [gradeFilter, setGradeFilter] = useState<string>('all');
  const [term, setTerm] = useState<string>(state.settings.defaultTerm || 'Semester 1');
  const [selectedStudentId, setSelectedStudentId] = useState<string>(state.students[0]?.id ?? '');
  const [subject, setSubject] = useState<SubjectId>('mathematics');
  const [homework, setHomework] = useState<string>('0');
  const [midExam, setMidExam] = useState<string>('0');
  const [finalExam, setFinalExam] = useState<string>('0');

  // Timetable state
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>(getTodayDayOfWeek());
  const [trackFilter, setTrackFilter] = useState<'all' | ScheduleCategory>('all');
  const [slotModalOpen, setSlotModalOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState<TimetableSlot | null>(null);
  const [slotForm, setSlotForm] = useState({
    day: getTodayDayOfWeek() as DayOfWeek,
    startTime: '08:00',
    endTime: '09:00',
    title: '',
    category: 'modern' as ScheduleCategory,
    gradeOrGroup: '',
    teacher: '',
  });

  const filteredStudents = useMemo(() => {
    return [...state.students]
      .filter((s) => gradeFilter === 'all' || String(s.grade) === gradeFilter)
      .sort((a, b) => a.fullName.localeCompare(b.fullName));
  }, [state.students, gradeFilter]);

  useEffect(() => {
    if (!filteredStudents.some((s) => s.id === selectedStudentId)) {
      setSelectedStudentId(filteredStudents[0]?.id ?? '');
    }
  }, [filteredStudents, selectedStudentId]);

  const selectedStudent = filteredStudents.find((s) => s.id === selectedStudentId) ?? null;

  // Load existing score when student/subject/term changes
  useEffect(() => {
    if (!selectedStudentId) return;
    const existing = state.scores.find(
      (s) => s.studentId === selectedStudentId && s.subject === subject && s.term === term
    );
    if (existing) {
      setHomework(String(existing.homework));
      setMidExam(String(existing.midExam));
      setFinalExam(String(existing.finalExam));
    } else {
      setHomework('');
      setMidExam('');
      setFinalExam('');
    }
  }, [selectedStudentId, subject, term, state.scores]);

  const hwNum = Math.max(0, Math.min(20, Number(homework) || 0));
  const midNum = Math.max(0, Math.min(30, Number(midExam) || 0));
  const finalNum = Math.max(0, Math.min(50, Number(finalExam) || 0));
  const liveTotal = scoreTotal({ homework: hwNum, midExam: midNum, finalExam: finalNum });

  const studentScores = useMemo(() => {
    return state.scores
      .filter((s) => s.studentId === selectedStudentId && s.term === term)
      .sort((a, b) => getSubjectLabel(t, a.subject).localeCompare(getSubjectLabel(t, b.subject)));
  }, [state.scores, selectedStudentId, term, t]);

  const studentAverage = useMemo(() => {
    if (studentScores.length === 0) return null;
    const sum = studentScores.reduce((acc, s) => acc + scoreTotal(s), 0);
    return (sum / studentScores.length).toFixed(1);
  }, [studentScores]);

  const handleSaveScore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) return;
    requireUnlock(() => {
      const score: ExamScore = {
        id: `${term}_${selectedStudentId}_${subject}`,
        studentId: selectedStudentId,
        subject,
        term,
        homework: hwNum,
        midExam: midNum,
        finalExam: finalNum,
        updatedAt: todayISO(),
      };
      onSaveScore(score);
      onNotify(t.education.scoreSaved);
    });
  };

  // Timetable handlers
  const daySlots = useMemo(() => {
    return state.timetable
      .filter((slot) => slot.day === selectedDay)
      .filter((slot) => trackFilter === 'all' || slot.category === trackFilter)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [state.timetable, selectedDay, trackFilter]);

  const openAddSlot = () => {
    requireUnlock(() => {
      setEditingSlot(null);
      setSlotForm({
        day: selectedDay,
        startTime: '08:00',
        endTime: '09:00',
        title: '',
        category: 'modern',
        gradeOrGroup: '',
        teacher: '',
      });
      setSlotModalOpen(true);
    });
  };

  const openEditSlot = (slot: TimetableSlot) => {
    requireUnlock(() => {
      setEditingSlot(slot);
      setSlotForm({
        day: slot.day,
        startTime: slot.startTime,
        endTime: slot.endTime,
        title: slot.title,
        category: slot.category,
        gradeOrGroup: slot.gradeOrGroup,
        teacher: slot.teacher ?? '',
      });
      setSlotModalOpen(true);
    });
  };

  const handleSlotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slotForm.title.trim()) return;
    const slot: TimetableSlot = {
      id: editingSlot?.id ?? createId('tt'),
      day: slotForm.day,
      startTime: slotForm.startTime,
      endTime: slotForm.endTime,
      title: slotForm.title.trim(),
      category: slotForm.category,
      gradeOrGroup: slotForm.gradeOrGroup.trim() || (slotForm.category === 'hifz' ? 'All Halaqat' : 'Grades 1–10'),
      teacher: slotForm.teacher.trim() || undefined,
    };
    onSaveSlot(slot);
    setSelectedDay(slot.day);
    setSlotModalOpen(false);
    onNotify(editingSlot ? t.common.updated : t.common.saved);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-[#0E1F19] dark:text-[#EDF4F0]">
          {t.education.title}
        </h1>
        {activeSubTab === 'timetable' && (
          <button
            type="button"
            onClick={openAddSlot}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#065F46] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#052017] whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>{t.education.addSlot}</span>
          </button>
        )}
      </div>

      {/* Sub-tab switch */}
      <div className="grid grid-cols-2 gap-1 rounded-2xl bg-[#EBF1EE] p-1 dark:bg-[#182C25] sm:inline-grid sm:w-auto">
        {(
          [
            { id: 'scores', label: t.education.tabScores },
            { id: 'timetable', label: t.education.tabTimetable },
          ] as { id: EducationSubTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeSubTab(tab.id)}
            className={`min-h-[42px] rounded-xl px-5 text-xs font-semibold transition-colors whitespace-nowrap sm:text-sm cursor-pointer ${
              activeSubTab === tab.id
                ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#11201B] dark:text-[#34D399]'
                : 'text-[#425A51] dark:text-[#A9C0B6]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeSubTab === 'scores' ? (
        <div className="space-y-5">
          {/* Student & Term Selector */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
            <select
              aria-label={t.common.grade}
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="min-h-[44px] rounded-xl border border-[#D7E2DC] bg-white px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] sm:col-span-3"
            >
              <option value="all">{t.students.allGrades}</option>
              {GRADES.map((g) => (
                <option key={g} value={String(g)}>
                  {t.common.grade} {g}
                </option>
              ))}
            </select>
            <select
              aria-label={t.education.selectStudent}
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="min-h-[44px] rounded-xl border border-[#D7E2DC] bg-white px-3 text-sm font-medium text-[#0E1F19] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] sm:col-span-6"
            >
              {filteredStudents.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.fullName} — {t.common.grade} {s.grade}
                </option>
              ))}
            </select>
            <select
              aria-label={t.education.term}
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="min-h-[44px] rounded-xl border border-[#D7E2DC] bg-white px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] sm:col-span-3"
            >
              {TERMS.map((tm) => (
                <option key={tm} value={tm}>
                  {tm}
                </option>
              ))}
            </select>
          </div>

          {filteredStudents.length === 0 ? (
            <div className="rounded-3xl border border-[#D7E2DC] bg-white p-10 text-center text-sm text-[#5A7269] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#8BA69B]">
              {t.students.noStudentsMatch}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Score Entry Form */}
              <form
                onSubmit={handleSaveScore}
                className="space-y-4 rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B] lg:col-span-5 lg:self-start"
              >
                <label className="block">
                  <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                    {t.education.selectSubject}
                  </span>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value as SubjectId)}
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm font-medium text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                  >
                    {SUBJECT_IDS.map((sub) => (
                      <option key={sub} value={sub}>
                        {getSubjectLabel(t, sub)}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-3 gap-2.5">
                  <label className="block">
                    <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                      {t.education.homework} <span className="text-[#5A7269]">{t.education.outOf20}</span>
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      step="0.5"
                      value={homework}
                      onChange={(e) => setHomework(e.target.value)}
                      placeholder="0"
                      className="mt-1 min-h-[46px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-base font-semibold tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                      {t.education.midExam} <span className="text-[#5A7269]">{t.education.outOf30}</span>
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={30}
                      step="0.5"
                      value={midExam}
                      onChange={(e) => setMidExam(e.target.value)}
                      placeholder="0"
                      className="mt-1 min-h-[46px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-base font-semibold tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                      {t.education.finalExam} <span className="text-[#5A7269]">{t.education.outOf50}</span>
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={50}
                      step="0.5"
                      value={finalExam}
                      onChange={(e) => setFinalExam(e.target.value)}
                      placeholder="0"
                      className="mt-1 min-h-[46px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-base font-semibold tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                    />
                  </label>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-[#F4F7F5] px-4 py-3 dark:bg-[#182C25]">
                  <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                    {t.common.total}
                  </span>
                  <span className="font-display text-2xl font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]" dir="ltr">
                    {liveTotal} <span className="text-xs font-normal text-[#5A7269] dark:text-[#8BA69B]">{t.education.outOf100}</span>
                  </span>
                </div>

                <button
                  type="submit"
                  className="min-h-[46px] w-full rounded-xl bg-[#065F46] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#052017] cursor-pointer"
                >
                  {t.education.saveScore}
                </button>
              </form>

              {/* Student Report Card */}
              <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B] lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EBF1EE] pb-4 dark:border-[#1C322A]">
                  <div>
                    <h2 className="font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                      {t.education.studentReportCard}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#5A7269] dark:text-[#8BA69B]">
                      {selectedStudent?.fullName} · {studentScores.length} {t.education.subjectsGraded}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {studentAverage !== null && (
                      <div className="text-end">
                        <p className="text-[11px] text-[#5A7269] dark:text-[#8BA69B]">
                          {t.education.overallAverage}
                        </p>
                        <p className="font-display text-xl font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]">
                          {studentAverage}%
                        </p>
                      </div>
                    )}
                    {selectedStudent && (
                      <button
                        type="button"
                        onClick={() => onOpenParentReport(selectedStudent)}
                        aria-label={t.students.sendToParent}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF1EE] text-[#065F46] transition-colors hover:bg-[#DCE6E0] dark:bg-[#182C25] dark:text-[#34D399] cursor-pointer"
                      >
                        <Send className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                {studentScores.length === 0 ? (
                  <p className="py-10 text-center text-sm text-[#5A7269] dark:text-[#8BA69B]">
                    {t.students.noScoresYet}
                  </p>
                ) : (
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full min-w-[420px] text-start text-sm">
                      <thead>
                        <tr className="border-b border-[#EBF1EE] text-xs text-[#5A7269] dark:border-[#1C322A] dark:text-[#8BA69B]">
                          <th className="py-2 pe-3 text-start font-medium">{t.common.subject}</th>
                          <th className="px-2 py-2 text-end font-medium whitespace-nowrap">{t.education.homework}</th>
                          <th className="px-2 py-2 text-end font-medium whitespace-nowrap">{t.education.midExam}</th>
                          <th className="px-2 py-2 text-end font-medium whitespace-nowrap">{t.education.finalExam}</th>
                          <th className="px-2 py-2 text-end font-medium whitespace-nowrap">{t.common.total}</th>
                          <th className="w-10 py-2" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EBF1EE] dark:divide-[#1C322A]">
                        {studentScores.map((sc) => {
                          const total = scoreTotal(sc);
                          return (
                            <tr
                              key={sc.id}
                              onClick={() => setSubject(sc.subject)}
                              className="transition-colors hover:bg-[#F7FAF8] dark:hover:bg-[#152721] cursor-pointer"
                            >
                              <td className="py-3 pe-3">
                                <p className="font-medium text-[#0E1F19] dark:text-[#EDF4F0]">
                                  {getSubjectLabel(t, sc.subject)}
                                </p>
                                <div className="mt-1.5 h-1 w-28 overflow-hidden rounded-full bg-[#EBF1EE] dark:bg-[#182C25]">
                                  <div
                                    className={`h-full rounded-full ${
                                      total >= 75
                                        ? 'bg-[#065F46] dark:bg-[#34D399]'
                                        : total >= 50
                                          ? 'bg-[#C99A2E] dark:bg-[#E2B857]'
                                          : 'bg-[#9F1239] dark:bg-[#FB7185]'
                                    }`}
                                    style={{ width: `${Math.min(100, total)}%` }}
                                  />
                                </div>
                              </td>
                              <td className="px-2 py-3 text-end tabular-nums text-[#425A51] dark:text-[#A9C0B6]">
                                {sc.homework}
                              </td>
                              <td className="px-2 py-3 text-end tabular-nums text-[#425A51] dark:text-[#A9C0B6]">
                                {sc.midExam}
                              </td>
                              <td className="px-2 py-3 text-end tabular-nums text-[#425A51] dark:text-[#A9C0B6]">
                                {sc.finalExam}
                              </td>
                              <td className="px-2 py-3 text-end font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
                                {total}
                              </td>
                              <td className="py-3 text-end">
                                <button
                                  type="button"
                                  aria-label={t.common.delete}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    requireUnlock(() => {
                                      onDeleteScore(sc.id);
                                      onNotify(t.common.deleted);
                                    });
                                  }}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#5A7269] hover:bg-[#9F1239]/10 hover:text-[#9F1239] dark:text-[#8BA69B] dark:hover:text-[#FB7185] cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Timetable Tab */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {DAYS_OF_WEEK.map((day) => {
                const active = day === selectedDay;
                const count = state.timetable.filter((s) => s.day === day).length;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`min-h-[44px] shrink-0 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#052017]'
                        : 'border border-[#D7E2DC] bg-white text-[#425A51] hover:bg-[#EBF1EE] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#A9C0B6]'
                    }`}
                  >
                    {getDayLabel(t, day)}{' '}
                    <span className="ms-1 tabular-nums opacity-75">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex gap-1 rounded-xl bg-[#EBF1EE] p-1 dark:bg-[#182C25]">
              {(
                [
                  { id: 'all', label: t.common.all },
                  { id: 'hifz', label: t.education.catHifz },
                  { id: 'modern', label: t.education.catModern },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTrackFilter(f.id)}
                  className={`min-h-[36px] rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    trackFilter === f.id
                      ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#11201B] dark:text-[#34D399]'
                      : 'text-[#425A51] dark:text-[#A9C0B6]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {daySlots.length === 0 ? (
            <div className="rounded-3xl border border-[#D7E2DC] bg-white px-6 py-12 text-center text-sm text-[#5A7269] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#8BA69B]">
              {t.education.noSlotsForDay}
            </div>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-[#D7E2DC] bg-white divide-y divide-[#EBF1EE] dark:border-[#223B32] dark:bg-[#11201B] dark:divide-[#1C322A]">
              {daySlots.map((slot) => (
                <div
                  key={slot.id}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="w-16 shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]" dir="ltr">
                      {slot.startTime}
                      <span className="block text-xs font-normal text-[#5A7269] dark:text-[#8BA69B]">
                        {slot.endTime}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                        {slot.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#5A7269] dark:text-[#8BA69B]">
                        <span
                          className={
                            slot.category === 'hifz'
                              ? 'font-medium text-[#875F10] dark:text-[#E2B857]'
                              : 'font-medium text-[#065F46] dark:text-[#34D399]'
                          }
                        >
                          {slot.category === 'hifz' ? t.education.catHifz : t.education.catModern}
                        </span>
                        {' · '}
                        {slot.gradeOrGroup}
                        {slot.teacher ? ` · ${slot.teacher}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      aria-label={t.common.edit}
                      onClick={() => openEditSlot(slot)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl text-[#425A51] hover:bg-[#EBF1EE] dark:text-[#A9C0B6] dark:hover:bg-[#182C25] cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={t.common.delete}
                      onClick={() =>
                        requireUnlock(() => {
                          onDeleteSlot(slot.id);
                          onNotify(t.common.deleted);
                        })
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-xl text-[#5A7269] hover:bg-[#9F1239]/10 hover:text-[#9F1239] dark:text-[#8BA69B] dark:hover:text-[#FB7185] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Add / Edit Timetable Slot Modal */}
      <ModalSheet
        open={slotModalOpen}
        onClose={() => setSlotModalOpen(false)}
        title={editingSlot ? t.education.editSlot : t.education.addSlot}
        closeLabel={t.common.close}
      >
        <form onSubmit={handleSlotSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.education.day}
              </span>
              <select
                value={slotForm.day}
                onChange={(e) => setSlotForm((f) => ({ ...f, day: e.target.value as DayOfWeek }))}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              >
                {DAYS_OF_WEEK.map((d) => (
                  <option key={d} value={d}>
                    {getDayLabel(t, d)}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.education.category}
              </span>
              <select
                value={slotForm.category}
                onChange={(e) =>
                  setSlotForm((f) => ({ ...f, category: e.target.value as ScheduleCategory }))
                }
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              >
                <option value="hifz">{t.education.catHifz}</option>
                <option value="modern">{t.education.catModern}</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.education.startTime}
              </span>
              <input
                type="time"
                required
                value={slotForm.startTime}
                onChange={(e) => setSlotForm((f) => ({ ...f, startTime: e.target.value }))}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.education.endTime}
              </span>
              <input
                type="time"
                required
                value={slotForm.endTime}
                onChange={(e) => setSlotForm((f) => ({ ...f, endTime: e.target.value }))}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {t.education.classTitle} *
            </span>
            <input
              type="text"
              required
              value={slotForm.title}
              onChange={(e) => setSlotForm((f) => ({ ...f, title: e.target.value }))}
              placeholder={t.education.classTitlePlaceholder}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {t.education.gradeOrGroup}
            </span>
            <input
              type="text"
              value={slotForm.gradeOrGroup}
              onChange={(e) => setSlotForm((f) => ({ ...f, gradeOrGroup: e.target.value }))}
              placeholder={t.education.gradeOrGroupPlaceholder}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {t.education.teacher}
            </span>
            <input
              type="text"
              value={slotForm.teacher}
              onChange={(e) => setSlotForm((f) => ({ ...f, teacher: e.target.value }))}
              placeholder={t.education.teacherPlaceholder}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            />
          </label>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setSlotModalOpen(false)}
              className="min-h-[44px] rounded-xl px-4 text-sm font-medium text-[#425A51] hover:bg-[#EBF1EE] dark:text-[#A9C0B6] dark:hover:bg-[#182C25] cursor-pointer"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-[#065F46] px-5 text-sm font-medium text-white hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#052017] cursor-pointer"
            >
              {t.common.save}
            </button>
          </div>
        </form>
      </ModalSheet>
    </div>
  );
};
