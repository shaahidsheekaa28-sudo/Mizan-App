import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Pencil,
  Phone,
  Search,
  Send,
  Trash2,
  UserPlus,
  X,
  XCircle,
} from 'lucide-react';
import { getSurah } from '../data/surahs';
import { CALENDAR_TEXTS, formatCalendarDate, isoToAllDates } from '../lib/calendar';
import type { NoorState } from '../lib/db';
import { getSubjectLabel, type TranslationDict } from '../lib/i18n';
import {
  createId,
  currentMonthISO,
  getInitials,
  getRecentDates,
  scoreTotal,
  todayISO,
} from '../lib/utils';
import {
  GRADES,
  HIFZ_GROUPS,
  type AttendanceStatus,
  type GradeLevel,
  type Language,
  type Student,
} from '../types';
import { ModalSheet } from './ModalSheet';

export type StudentsSubTab = 'directory' | 'attendance' | 'fees';

interface StudentsViewProps {
  state: NoorState;
  lang: Language;
  t: TranslationDict;
  hijriOffset: number;
  activeSubTab: StudentsSubTab;
  onChangeSubTab: (tab: StudentsSubTab) => void;
  openAddTrigger: number;
  onSaveStudent: (student: Student) => void;
  onDeleteStudent: (studentId: string) => void;
  onSetAttendance: (date: string, studentId: string, status: AttendanceStatus) => void;
  onMarkAllPresent: (date: string, studentIds: string[]) => void;
  onToggleFee: (month: string, studentId: string) => void;
  onOpenParentReport: (student: Student) => void;
  requireUnlock: (action: () => void) => void;
  onNotify: (msg: string) => void;
}

const EMPTY_FORM = {
  fullName: '',
  age: '10',
  grade: 5 as GradeLevel,
  hifzGroup: HIFZ_GROUPS[0] as string,
  parentPhone: '',
};

export const StudentsView: React.FC<StudentsViewProps> = ({
  state,
  lang,
  t,
  hijriOffset,
  activeSubTab,
  onChangeSubTab,
  openAddTrigger,
  onSaveStudent,
  onDeleteStudent,
  onSetAttendance,
  onMarkAllPresent,
  onToggleFee,
  onOpenParentReport,
  requireUnlock,
  onNotify,
}) => {
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState<string>('all');
  const [groupFilter, setGroupFilter] = useState<string>('all');
  const [feeFilter, setFeeFilter] = useState<'all' | 'paid' | 'unpaid'>('all');

  const [selectedDate, setSelectedDate] = useState(todayISO());
  const [selectedMonth, setSelectedMonth] = useState(currentMonthISO());

  const [formOpen, setFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const [profileStudentId, setProfileStudentId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (openAddTrigger > 0) {
      setEditingStudent(null);
      setForm(EMPTY_FORM);
      setFormError('');
      setFormOpen(true);
    }
  }, [openAddTrigger]);

  const allGroups = useMemo(() => {
    const set = new Set<string>(HIFZ_GROUPS);
    state.students.forEach((s) => {
      if (s.hifzGroup.trim()) set.add(s.hifzGroup.trim());
    });
    return Array.from(set);
  }, [state.students]);

  const feeMap = useMemo(() => {
    const map = new Map<string, 'paid' | 'unpaid'>();
    state.fees
      .filter((f) => f.month === selectedMonth)
      .forEach((f) => map.set(f.studentId, f.status));
    return map;
  }, [state.fees, selectedMonth]);

  const attendanceMap = useMemo(() => {
    const map = new Map<string, AttendanceStatus>();
    state.attendance
      .filter((a) => a.date === selectedDate)
      .forEach((a) => map.set(a.studentId, a.status));
    return map;
  }, [state.attendance, selectedDate]);

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.students
      .filter((s) => {
        if (q && !s.fullName.toLowerCase().includes(q) && !s.parentPhone.toLowerCase().includes(q)) {
          return false;
        }
        if (gradeFilter !== 'all' && String(s.grade) !== gradeFilter) return false;
        if (groupFilter !== 'all' && s.hifzGroup !== groupFilter) return false;
        if (feeFilter !== 'all') {
          const status = feeMap.get(s.id) ?? 'unpaid';
          if (status !== feeFilter) return false;
        }
        return true;
      })
      .sort((a, b) => a.fullName.localeCompare(b.fullName));
  }, [state.students, search, gradeFilter, groupFilter, feeFilter, feeMap]);

  const recentDates = useMemo(() => getRecentDates(7), []);

  const attCounts = useMemo(() => {
    let present = 0;
    let absent = 0;
    let excused = 0;
    state.students.forEach((s) => {
      const st = attendanceMap.get(s.id);
      if (st === 'present') present++;
      else if (st === 'absent') absent++;
      else if (st === 'excused') excused++;
    });
    return { present, absent, excused };
  }, [state.students, attendanceMap]);

  const feeSummary = useMemo(() => {
    const paid = state.students.filter((s) => feeMap.get(s.id) === 'paid').length;
    const unpaid = state.students.length - paid;
    return { paid, unpaid };
  }, [state.students, feeMap]);

  const profileStudent = useMemo(
    () => state.students.find((s) => s.id === profileStudentId) ?? null,
    [state.students, profileStudentId]
  );

  const openCreateForm = () => {
    requireUnlock(() => {
      setEditingStudent(null);
      setForm(EMPTY_FORM);
      setFormError('');
      setFormOpen(true);
    });
  };

  const openEditForm = (student: Student) => {
    requireUnlock(() => {
      setEditingStudent(student);
      setForm({
        fullName: student.fullName,
        age: String(student.age),
        grade: student.grade,
        hifzGroup: student.hifzGroup,
        parentPhone: student.parentPhone,
      });
      setFormError('');
      setProfileStudentId(null);
      setFormOpen(true);
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = form.fullName.trim();
    if (!trimmedName) {
      setFormError(t.students.nameRequired);
      return;
    }
    const ageNum = Math.max(4, Math.min(35, Number(form.age) || 10));
    const student: Student = editingStudent
      ? {
          ...editingStudent,
          fullName: trimmedName,
          age: ageNum,
          grade: form.grade,
          hifzGroup: form.hifzGroup.trim() || HIFZ_GROUPS[0],
          parentPhone: form.parentPhone.trim(),
        }
      : {
          id: createId('stu'),
          fullName: trimmedName,
          age: ageNum,
          grade: form.grade,
          hifzGroup: form.hifzGroup.trim() || HIFZ_GROUPS[0],
          parentPhone: form.parentPhone.trim(),
          enrolledAt: todayISO(),
        };
    onSaveStudent(student);
    setFormOpen(false);
    onNotify(editingStudent ? t.common.updated : t.common.saved);
  };

  const handleConfirmDelete = (id: string) => {
    requireUnlock(() => {
      onDeleteStudent(id);
      setConfirmDeleteId(null);
      setProfileStudentId(null);
      onNotify(t.common.deleted);
    });
  };

  return (
    <div className="space-y-5">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-[#0E1F19] dark:text-[#EDF4F0]">
          {t.students.title}
        </h1>
        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#065F46] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#052017] dark:hover:bg-[#34D399] whitespace-nowrap cursor-pointer"
        >
          <UserPlus className="h-4 w-4 shrink-0" />
          <span>{t.students.registerNew}</span>
        </button>
      </div>

      {/* 3-Tab Segmented Switch */}
      <div className="grid grid-cols-3 gap-1 rounded-2xl bg-[#EBF1EE] p-1 dark:bg-[#182C25] sm:inline-grid sm:w-auto">
        {(
          [
            { id: 'directory', label: t.students.tabDirectory },
            { id: 'attendance', label: t.students.tabAttendance },
            { id: 'fees', label: t.students.tabFees },
          ] as { id: StudentsSubTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeSubTab(tab.id)}
            className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:text-sm cursor-pointer ${
              activeSubTab === tab.id
                ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#11201B] dark:text-[#34D399]'
                : 'text-[#425A51] hover:text-[#0E1F19] dark:text-[#A9C0B6] dark:hover:text-[#EDF4F0]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
        <div className="relative sm:col-span-2 lg:col-span-5">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A7269] dark:text-[#8BA69B]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.students.searchPlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-white pe-3.5 ps-10 text-sm text-[#0E1F19] placeholder:text-[#5A7269] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] dark:placeholder:text-[#8BA69B]"
          />
        </div>
        <select
          aria-label={t.students.filterGrade}
          value={gradeFilter}
          onChange={(e) => setGradeFilter(e.target.value)}
          className="min-h-[44px] rounded-xl border border-[#D7E2DC] bg-white px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] lg:col-span-2"
        >
          <option value="all">{t.students.allGrades}</option>
          {GRADES.map((g) => (
            <option key={g} value={String(g)}>
              {t.common.grade} {g}
            </option>
          ))}
        </select>
        <select
          aria-label={t.students.filterGroup}
          value={groupFilter}
          onChange={(e) => setGroupFilter(e.target.value)}
          className="min-h-[44px] rounded-xl border border-[#D7E2DC] bg-white px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] lg:col-span-3"
        >
          <option value="all">{t.students.allGroups}</option>
          {allGroups.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <select
          aria-label={t.students.filterFee}
          value={feeFilter}
          onChange={(e) => setFeeFilter(e.target.value as 'all' | 'paid' | 'unpaid')}
          className="min-h-[44px] rounded-xl border border-[#D7E2DC] bg-white px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] lg:col-span-2"
        >
          <option value="all">{t.students.allStatuses}</option>
          <option value="paid">{t.students.paid}</option>
          <option value="unpaid">{t.students.unpaid}</option>
        </select>
      </div>

      {/* Attendance Date Bar */}
      {activeSubTab === 'attendance' && (
        <div className="space-y-3 rounded-2xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar" dir="ltr">
              {recentDates.map((d) => {
                const active = d.iso === selectedDate;
                return (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => setSelectedDate(d.iso)}
                    className={`flex min-h-[52px] min-w-[46px] flex-col items-center justify-center rounded-xl px-2.5 text-xs transition-colors shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#065F46] font-semibold text-white dark:bg-[#10B981] dark:text-[#052017]'
                        : 'bg-[#F4F7F5] text-[#425A51] hover:bg-[#E3ECE7] dark:bg-[#182C25] dark:text-[#A9C0B6]'
                    }`}
                  >
                    <span className="text-[10px] opacity-85">{t.daysShort[d.dayOfWeek]}</span>
                    <span className="mt-0.5 text-sm font-semibold tabular-nums">{d.dayNum}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="date"
                aria-label={t.common.date}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="min-h-[42px] rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-xs font-medium tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
              <button
                type="button"
                onClick={() =>
                  requireUnlock(() => {
                    onMarkAllPresent(
                      selectedDate,
                      filteredStudents.map((s) => s.id)
                    );
                    onNotify(t.common.saved);
                  })
                }
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#EBF1EE] px-3.5 text-xs font-semibold text-[#065F46] transition-colors hover:bg-[#DCE6E0] dark:bg-[#182C25] dark:text-[#34D399] whitespace-nowrap cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" />
                <span>{t.students.markAllPresent}</span>
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EBF1EE] pt-3 text-xs dark:border-[#1C322A]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="font-medium tabular-nums text-[#065F46] dark:text-[#34D399]">
                {t.students.present}: {attCounts.present}
              </span>
              <span className="font-medium tabular-nums text-[#9F1239] dark:text-[#FB7185]">
                {t.students.absent}: {attCounts.absent}
              </span>
              <span className="font-medium tabular-nums text-[#875F10] dark:text-[#E2B857]">
                {t.students.excused}: {attCounts.excused}
              </span>
            </div>
            {(() => {
              const ct = CALENDAR_TEXTS[lang];
              const d = isoToAllDates(selectedDate, hijriOffset);
              return (
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] font-medium tabular-nums text-[#5A7269] dark:text-[#8BA69B]">
                  <span className="text-[#065F46] dark:text-[#34D399]">
                    {ct.hijriShort}: {formatCalendarDate('hijri', d.hijri, lang)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#875F10] dark:text-[#E2B857]">
                    {ct.ethiopianShort}: {formatCalendarDate('ethiopian', d.ethiopian, lang)}
                  </span>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Fees Month Bar */}
      {activeSubTab === 'fees' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B]">
          <div>
            <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">{t.students.feeMonthSummary}</p>
            <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
              <span className="text-[#065F46] dark:text-[#34D399]">
                {feeSummary.paid} {t.dashboard.paidCount}
              </span>
              <span className="mx-2 text-[#B8C7BF] dark:text-[#2E4D42]" aria-hidden="true">·</span>
              <span className="text-[#9F1239] dark:text-[#FB7185]">
                {feeSummary.unpaid} {t.dashboard.unpaidCount}
              </span>
              <span className="mx-2 text-[#B8C7BF] dark:text-[#2E4D42]" aria-hidden="true">·</span>
              <span>
                {(feeSummary.paid * state.settings.monthlyFeeAmount).toLocaleString()} {state.settings.currency}
              </span>
            </p>
          </div>
          <input
            type="month"
            aria-label={t.common.month}
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="min-h-[42px] rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-xs font-medium tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
          />
        </div>
      )}

      {/* Student List */}
      {filteredStudents.length === 0 ? (
        <div className="rounded-3xl border border-[#D7E2DC] bg-white px-6 py-12 text-center text-sm text-[#5A7269] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#8BA69B]">
          {t.students.noStudentsMatch}
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-[#D7E2DC] bg-white divide-y divide-[#EBF1EE] dark:border-[#223B32] dark:bg-[#11201B] dark:divide-[#1C322A]">
          {filteredStudents.map((student) => {
            const feeStatus = feeMap.get(student.id) ?? 'unpaid';
            const attStatus = attendanceMap.get(student.id);

            if (activeSubTab === 'directory') {
              return (
                <button
                  key={student.id}
                  type="button"
                  onClick={() => {
                    setConfirmDeleteId(null);
                    setProfileStudentId(student.id);
                  }}
                  className="flex min-h-[68px] w-full items-center justify-between gap-3 px-4 py-3 text-start transition-colors hover:bg-[#F7FAF8] dark:hover:bg-[#152721] sm:px-5 cursor-pointer"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EBF1EE] font-display text-sm font-semibold text-[#065F46] dark:bg-[#182C25] dark:text-[#34D399]">
                      {getInitials(student.fullName)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                        {student.fullName}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#5A7269] dark:text-[#8BA69B]">
                        {t.common.grade} <span className="tabular-nums">{student.grade}</span> ·{' '}
                        {student.hifzGroup} · <span className="tabular-nums">{student.age}</span> {t.common.yearsOld}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <div className="hidden text-end sm:block">
                      <p className="text-xs tabular-nums text-[#425A51] dark:text-[#A9C0B6]" dir="ltr">
                        {student.parentPhone || '—'}
                      </p>
                      <p
                        className={`mt-0.5 inline-flex items-center gap-1 text-xs font-medium ${
                          feeStatus === 'paid'
                            ? 'text-[#065F46] dark:text-[#34D399]'
                            : 'text-[#9F1239] dark:text-[#FB7185]'
                        }`}
                      >
                        {feeStatus === 'paid' ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>{feeStatus === 'paid' ? t.students.paid : t.students.unpaid}</span>
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#5A7269] rtl:rotate-180 dark:text-[#8BA69B]" />
                  </div>
                </button>
              );
            }

            if (activeSubTab === 'attendance') {
              return (
                <div
                  key={student.id}
                  className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                      {student.fullName}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#5A7269] dark:text-[#8BA69B]">
                      {t.common.gradeShort} <span className="tabular-nums">{student.grade}</span> · {student.hifzGroup}
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 sm:flex sm:shrink-0">
                    {(
                      [
                        {
                          id: 'present',
                          label: t.students.present,
                          icon: Check,
                          activeCls: 'bg-[#065F46] text-white border-[#065F46] dark:bg-[#10B981] dark:text-[#052017] dark:border-[#10B981]',
                        },
                        {
                          id: 'absent',
                          label: t.students.absent,
                          icon: X,
                          activeCls: 'bg-[#9F1239] text-white border-[#9F1239] dark:bg-[#FB7185] dark:text-[#2A0611] dark:border-[#FB7185]',
                        },
                        {
                          id: 'excused',
                          label: t.students.excused,
                          icon: Clock,
                          activeCls: 'bg-[#925E08] text-white border-[#925E08] dark:bg-[#E2B857] dark:text-[#211502] dark:border-[#E2B857]',
                        },
                      ] as const
                    ).map((opt) => {
                      const Icon = opt.icon;
                      const isActive = attStatus === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            requireUnlock(() => onSetAttendance(selectedDate, student.id, opt.id))
                          }
                          aria-pressed={isActive}
                          className={`inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            isActive
                              ? opt.activeCls
                              : 'border-[#D7E2DC] bg-[#F4F7F5] text-[#425A51] hover:bg-[#E3ECE7] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#A9C0B6]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            }

            // Fees tab
            return (
              <div
                key={student.id}
                className="flex min-h-[68px] items-center justify-between gap-3 px-4 py-3 sm:px-5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                    {student.fullName}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#5A7269] dark:text-[#8BA69B]">
                    {t.common.gradeShort} <span className="tabular-nums">{student.grade}</span> · {student.hifzGroup} ·{' '}
                    <span className="tabular-nums">
                      {state.settings.monthlyFeeAmount} {state.settings.currency}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => requireUnlock(() => onToggleFee(selectedMonth, student.id))}
                  aria-pressed={feeStatus === 'paid'}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    feeStatus === 'paid'
                      ? 'border-[#065F46] bg-[#065F46] text-white hover:bg-[#044E3A] dark:border-[#10B981] dark:bg-[#10B981] dark:text-[#052017]'
                      : 'border-[#9F1239]/35 bg-white text-[#9F1239] hover:bg-[#9F1239]/10 dark:border-[#FB7185]/40 dark:bg-[#182C25] dark:text-[#FB7185]'
                  }`}
                >
                  {feeStatus === 'paid' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0" />
                  )}
                  <span>{feeStatus === 'paid' ? t.students.paid : t.students.unpaid}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Student Modal */}
      <ModalSheet
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingStudent ? t.students.editStudent : t.students.registerNew}
        closeLabel={t.common.close}
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {t.students.fullName} *
            </span>
            <input
              type="text"
              required
              value={form.fullName}
              onChange={(e) => {
                setForm((f) => ({ ...f, fullName: e.target.value }));
                setFormError('');
              }}
              placeholder={t.students.fullNamePlaceholder}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.students.age}
              </span>
              <input
                type="number"
                min={4}
                max={35}
                value={form.age}
                onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.common.grade}
              </span>
              <select
                value={form.grade}
                onChange={(e) => setForm((f) => ({ ...f, grade: Number(e.target.value) as GradeLevel }))}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {t.common.grade} {g}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {t.students.hifzGroup}
            </span>
            <input
              type="text"
              list="hifz-groups-list"
              value={form.hifzGroup}
              onChange={(e) => setForm((f) => ({ ...f, hifzGroup: e.target.value }))}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            />
            <datalist id="hifz-groups-list">
              {allGroups.map((g) => (
                <option key={g} value={g} />
              ))}
            </datalist>
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {t.students.parentPhone}
            </span>
            <input
              type="tel"
              dir="ltr"
              value={form.parentPhone}
              onChange={(e) => setForm((f) => ({ ...f, parentPhone: e.target.value }))}
              placeholder={t.students.parentPhonePlaceholder}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            />
          </label>

          {formError && (
            <p className="text-xs font-medium text-[#9F1239] dark:text-[#FB7185]">{formError}</p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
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

      {/* Student Profile Modal */}
      <ModalSheet
        open={!!profileStudent}
        onClose={() => {
          setProfileStudentId(null);
          setConfirmDeleteId(null);
        }}
        title={profileStudent?.fullName ?? ''}
        subtitle={
          profileStudent
            ? `${t.common.grade} ${profileStudent.grade} · ${profileStudent.hifzGroup} · ${profileStudent.age} ${t.common.yearsOld}`
            : ''
        }
        maxWidthClass="sm:max-w-lg"
        closeLabel={t.common.close}
      >
        {profileStudent && (() => {
          const stAtt = state.attendance.filter((a) => a.studentId === profileStudent.id);
          const present = stAtt.filter((a) => a.status === 'present').length;
          const absent = stAtt.filter((a) => a.status === 'absent').length;
          const excused = stAtt.filter((a) => a.status === 'excused').length;

          const stHifz = [...state.hifzLogs]
            .filter((h) => h.studentId === profileStudent.id)
            .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
            .slice(0, 4);

          const stScores = state.scores.filter((s) => s.studentId === profileStudent.id);
          const avg = stScores.length
            ? (stScores.reduce((sum, s) => sum + scoreTotal(s), 0) / stScores.length).toFixed(1)
            : null;
          const currentFee = state.fees.find(
            (f) => f.studentId === profileStudent.id && f.month === currentMonthISO()
          );

          return (
            <div className="space-y-5">
              {/* Primary Action: Send to Parent */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm text-[#425A51] dark:text-[#A9C0B6]">
                  <Phone className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" />
                  <span dir="ltr" className="tabular-nums">
                    {profileStudent.parentPhone || '—'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenParentReport(profileStudent)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#065F46] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#052017] cursor-pointer"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  <span>{t.students.sendToParent}</span>
                </button>
              </div>

              {/* Attendance & Fee Summary */}
              <div className="grid grid-cols-2 gap-3 border-y border-[#E3ECE7] py-4 dark:border-[#1E352D]">
                <div>
                  <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">
                    {t.students.attendanceSummary}
                  </p>
                  <p className="mt-1 text-sm font-medium tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
                    {t.students.present}: {present} · {t.students.absent}: {absent} · {t.students.excused}: {excused}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">
                    {t.dashboard.monthlyFees} ({currentMonthISO()})
                  </p>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      currentFee?.status === 'paid'
                        ? 'text-[#065F46] dark:text-[#34D399]'
                        : 'text-[#9F1239] dark:text-[#FB7185]'
                    }`}
                  >
                    {currentFee?.status === 'paid' ? t.students.paid : t.students.unpaid}
                  </p>
                </div>
              </div>

              {/* Latest Hifz */}
              <div>
                <h3 className="text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                  {t.students.latestHifz}
                </h3>
                {stHifz.length === 0 ? (
                  <p className="mt-2 text-xs text-[#5A7269] dark:text-[#8BA69B]">
                    {t.students.noHifzYet}
                  </p>
                ) : (
                  <div className="mt-2 divide-y divide-[#EBF1EE] dark:divide-[#1C322A]">
                    {stHifz.map((log) => {
                      const surah = getSurah(log.surahNumber);
                      return (
                        <div key={log.id} className="flex items-center justify-between gap-2 py-2 text-xs">
                          <span className="truncate text-[#0E1F19] dark:text-[#EDF4F0]">
                            {log.type === 'new' ? t.hifz.typeNew : t.hifz.typeRevision} · {t.hifz.juz}{' '}
                            {log.juz} · {lang === 'ar' ? surah.arabic : surah.name} ({log.ayahFrom}–{log.ayahTo})
                            {log.pageFrom !== undefined
                              ? ` · ${t.hifz.pages} ${
                                  log.pageTo !== undefined && log.pageTo !== log.pageFrom
                                    ? `${log.pageFrom}–${log.pageTo}`
                                    : log.pageFrom
                                }`
                              : ''}
                          </span>
                          <span className="shrink-0 tabular-nums text-[#5A7269] dark:text-[#8BA69B]">
                            {log.date}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Academic Scores */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                    {t.students.academicSummary}
                  </h3>
                  {avg !== null && (
                    <span className="text-xs font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]">
                      {t.common.average}: {avg}%
                    </span>
                  )}
                </div>
                {stScores.length === 0 ? (
                  <p className="mt-2 text-xs text-[#5A7269] dark:text-[#8BA69B]">
                    {t.students.noScoresYet}
                  </p>
                ) : (
                  <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {stScores.map((sc) => (
                      <div
                        key={sc.id}
                        className="flex items-center justify-between rounded-xl bg-[#F4F7F5] px-3 py-2 text-xs dark:bg-[#182C25]"
                      >
                        <span className="truncate text-[#0E1F19] dark:text-[#EDF4F0]">
                          {getSubjectLabel(t, sc.subject)}
                        </span>
                        <span className="ms-2 shrink-0 font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]">
                          {scoreTotal(sc)}/100
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Edit / Delete footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E3ECE7] pt-4 dark:border-[#1E352D]">
                <button
                  type="button"
                  onClick={() => openEditForm(profileStudent)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#D7E2DC] px-3.5 text-xs font-medium text-[#0E1F19] hover:bg-[#F4F7F5] dark:border-[#223B32] dark:text-[#EDF4F0] dark:hover:bg-[#182C25] cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>{t.common.edit}</span>
                </button>

                {confirmDeleteId === profileStudent.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="min-h-[40px] rounded-xl px-3 text-xs font-medium text-[#425A51] dark:text-[#A9C0B6] cursor-pointer"
                    >
                      {t.common.cancel}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleConfirmDelete(profileStudent.id)}
                      className="min-h-[40px] rounded-xl bg-[#9F1239] px-3.5 text-xs font-medium text-white dark:bg-[#FB7185] dark:text-[#2A0611] cursor-pointer"
                    >
                      {t.common.yesDelete}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(profileStudent.id)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-medium text-[#9F1239] hover:bg-[#9F1239]/10 dark:text-[#FB7185] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{t.common.delete}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })()}
      </ModalSheet>
    </div>
  );
};
