import React, { useState } from 'react';
import {
  BookCheck,
  Calculator,
  CalendarCheck2,
  CalendarDays,
  BookOpen,
  CalendarCheck,
  ChevronRight,
  FolderOpen,
  HelpCircle,
  Smile,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import HERO_IMG from '../assets/images/markaz_hero_banner_1797609471439.jpg';
import { TOOLS_TEXTS, type ToolId } from '../data/quranToolsData';
import {
  STUDY_HUB_BADGES,
  STUDY_HUB_ORDER,
  STUDY_HUB_TEXTS,
  type StudyHubItemId,
} from '../data/studyHubData';
import { getSurah } from '../data/surahs';
import { CALENDAR_TEXTS, formatCalendarDate, isoToAllDates } from '../lib/calendar';
import type { NoorState } from '../lib/db';
import { getDayLabel, type TranslationDict } from '../lib/i18n';
import { currentMonthISO, getTodayDayOfWeek, scoreTotal, todayISO } from '../lib/utils';
import type { Language, NavTab } from '../types';
import { ProgressRing } from './ProgressRing';
import { PWAInstallButton } from './PWAInstallButton';
import { STUDY_ITEM_ICONS } from './StudyMenuDrawer';

interface HomeDashboardProps {
  state: NoorState;
  lang: Language;
  t: TranslationDict;
  hijriOffset: number;
  onOpenCalendar: () => void;
  onOpenTools: (tool?: ToolId) => void;
  onOpenStudyHub: (item?: StudyHubItemId) => void;
  onNavigate: (tab: NavTab, sub?: string) => void;
  onQuickAddStudent: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  state,
  lang,
  t,
  hijriOffset,
  onOpenCalendar,
  onOpenTools,
  onOpenStudyHub,
  onNavigate,
  onQuickAddStudent,
}) => {
  const [heroError, setHeroError] = useState(false);

  const today = todayISO();
  const month = currentMonthISO();
  const todayDay = getTodayDayOfWeek();
  const ct = CALENDAR_TEXTS[lang];
  const todayDates = isoToAllDates(today, hijriOffset);

  const totalStudents = state.students.length;

  const todayAtt = state.attendance.filter((a) => a.date === today);
  const presentToday = todayAtt.filter((a) => a.status === 'present').length;
  const attendancePct = totalStudents > 0 ? Math.round((presentToday / totalStudents) * 100) : 0;

  // Overall Hifz progress: count distinct Juz covered per student or excellent rate
  const excellentCount = state.hifzLogs.filter((h) => h.rating === 'excellent').length;
  const hifzQualityPct =
    state.hifzLogs.length > 0 ? Math.round((excellentCount / state.hifzLogs.length) * 100) : 0;
  const weekCutoff = new Date();
  weekCutoff.setDate(weekCutoff.getDate() - 7);
  const weekCutoffIso = weekCutoff.toISOString().slice(0, 10);
  const logsThisWeek = state.hifzLogs.filter((h) => h.date >= weekCutoffIso).length;

  // Modern education average
  const avgScore =
    state.scores.length > 0
      ? state.scores.reduce((sum, s) => sum + scoreTotal(s), 0) / state.scores.length
      : 0;
  const avgScoreRounded = Math.round(avgScore * 10) / 10;

  // Monthly fee status
  const paidCount = state.students.filter((s) =>
    state.fees.some((f) => f.studentId === s.id && f.month === month && f.status === 'paid')
  ).length;
  const unpaidCount = Math.max(0, totalStudents - paidCount);
  const feePct = totalStudents > 0 ? Math.round((paidCount / totalStudents) * 100) : 0;

  // Recent Hifz logs
  const studentMap = new Map(state.students.map((s) => [s.id, s]));
  const recentHifz = [...state.hifzLogs]
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  // Today's timetable
  const todaySlots = state.timetable
    .filter((slot) => slot.day === todayDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  // Hifz groups distribution
  const groupCounts = Array.from(
    state.students.reduce((map, s) => {
      map.set(s.hifzGroup, (map.get(s.hifzGroup) ?? 0) + 1);
      return map;
    }, new Map<string, number>())
  ).sort((a, b) => b[1] - a[1]);

  const ratingLabel = (r: 'excellent' | 'good' | 'needs_revision') =>
    r === 'excellent' ? t.hifz.excellent : r === 'good' ? t.hifz.good : t.hifz.needsRevision;

  const ratingTone = (r: 'excellent' | 'good' | 'needs_revision') =>
    r === 'excellent'
      ? 'text-[#065F46] dark:text-[#34D399]'
      : r === 'good'
        ? 'text-[#875F10] dark:text-[#E2B857]'
        : 'text-[#9F1239] dark:text-[#FB7185]';

  return (
    <div className="space-y-6">
      {/* Welcoming Hero Banner (single focal anchor) */}
      <section className="relative overflow-hidden rounded-3xl bg-[#04392B] text-white">
        {!heroError && (
          <img
            src={HERO_IMG}
            alt={state.settings.centerName}
            referrerPolicy="no-referrer"
            onError={() => setHeroError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#03291F]/95 via-[#04392B]/80 to-[#04392B]/30 rtl:bg-gradient-to-l"
          aria-hidden="true"
        />
        <div className="relative flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#F0D38A]">
              {state.settings.centerName} · {getDayLabel(t, todayDay)}
            </p>
            <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-balance sm:text-3xl lg:text-4xl">
              {t.greeting}
            </h1>
            <p className="mt-1.5 text-sm text-white/85 sm:text-base">{t.greetingSub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('students', 'attendance')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#E2B857] px-4 py-2 text-sm font-semibold text-[#13261F] transition-colors hover:bg-[#ECC974] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" />
              <span>{t.dashboard.takeAttendance}</span>
            </button>
            <PWAInstallButton t={t} variant="hero" />
          </div>
        </div>
      </section>

      {/* Today's 3-Calendar Strip (Hijri · Ethiopian · Gregorian) */}
      <button
        type="button"
        onClick={onOpenCalendar}
        className="flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D7E2DC] bg-white px-4 py-3 text-start transition-colors hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#11201B] dark:hover:border-[#34D399]/40 sm:px-5 cursor-pointer"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#065F46] dark:text-[#34D399]">
            <CalendarDays className="h-4 w-4 shrink-0" />
            <span>{ct.hijriShort}:</span>
            <span className="tabular-nums">{formatCalendarDate('hijri', todayDates.hijri, lang)}</span>
          </span>
          <span className="hidden text-[#CBD7D0] dark:text-[#2E4D42] sm:inline" aria-hidden="true">·</span>
          <span className="font-semibold text-[#875F10] dark:text-[#E2B857]">
            {ct.ethiopianShort}:{' '}
            <span className="tabular-nums">{formatCalendarDate('ethiopian', todayDates.ethiopian, lang)}</span>
          </span>
          <span className="hidden text-[#CBD7D0] dark:text-[#2E4D42] sm:inline" aria-hidden="true">·</span>
          <span className="font-medium text-[#425A51] dark:text-[#A9C0B6]">
            {ct.gregorianShort}:{' '}
            <span className="tabular-nums">{formatCalendarDate('gregorian', todayDates.gregorian, lang)}</span>
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#065F46] dark:text-[#34D399] whitespace-nowrap">
          <span>{ct.openCalendar}</span>
          <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </span>
      </button>

      {/* 5 Summary KPI Cards */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        <button
          type="button"
          onClick={() => onNavigate('students', 'directory')}
          className="col-span-2 flex flex-col justify-between rounded-2xl border border-[#D7E2DC] bg-white p-4 text-start transition-colors hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#11201B] dark:hover:border-[#34D399]/40 sm:p-5 lg:col-span-1 cursor-pointer"
        >
          <span className="text-xs font-medium text-[#5A7269] dark:text-[#8BA69B]">
            {t.dashboard.totalStudents}
          </span>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-3xl font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
              {totalStudents}
            </span>
            <span className="text-xs text-[#5A7269] dark:text-[#8BA69B]">
              {t.dashboard.registered}
            </span>
          </div>
          <span className="mt-3 text-xs tabular-nums text-[#065F46] dark:text-[#34D399]">
            {t.students.hifzGroup}: {groupCounts.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('students', 'attendance')}
          className="flex flex-col justify-between rounded-2xl border border-[#D7E2DC] bg-white p-4 text-start transition-colors hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#11201B] dark:hover:border-[#34D399]/40 sm:p-5 cursor-pointer"
        >
          <span className="text-xs font-medium text-[#5A7269] dark:text-[#8BA69B]">
            {t.dashboard.todayAttendance}
          </span>
          <div className="mt-3 flex items-center justify-between gap-2">
            <div>
              <p className="font-display text-2xl font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
                {presentToday}/{totalStudents}
              </p>
              <p className="mt-0.5 text-xs text-[#5A7269] dark:text-[#8BA69B]">
                {t.dashboard.presentToday}
              </p>
            </div>
            <ProgressRing value={attendancePct} size={46} label={`${attendancePct}%`} tone="emerald" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('hifz')}
          className="flex flex-col justify-between rounded-2xl border border-[#D7E2DC] bg-white p-4 text-start transition-colors hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#11201B] dark:hover:border-[#34D399]/40 sm:p-5 cursor-pointer"
        >
          <span className="text-xs font-medium text-[#5A7269] dark:text-[#8BA69B]">
            {t.dashboard.hifzProgress}
          </span>
          <div className="mt-3 flex items-center justify-between gap-2">
            <div>
              <p className="font-display text-2xl font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
                {logsThisWeek}
              </p>
              <p className="mt-0.5 text-xs text-[#5A7269] dark:text-[#8BA69B]">
                {t.dashboard.logsThisWeek}
              </p>
            </div>
            <ProgressRing value={hifzQualityPct} size={46} label={`${hifzQualityPct}%`} tone="gold" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('education', 'scores')}
          className="flex flex-col justify-between rounded-2xl border border-[#D7E2DC] bg-white p-4 text-start transition-colors hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#11201B] dark:hover:border-[#34D399]/40 sm:p-5 cursor-pointer"
        >
          <span className="text-xs font-medium text-[#5A7269] dark:text-[#8BA69B]">
            {t.dashboard.modernEduAvg}
          </span>
          <div className="mt-3 flex items-center justify-between gap-2">
            <div>
              <p className="font-display text-2xl font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
                {avgScoreRounded}%
              </p>
              <p className="mt-0.5 text-xs text-[#5A7269] dark:text-[#8BA69B]">
                {t.dashboard.classAverage}
              </p>
            </div>
            <ProgressRing value={avgScoreRounded} size={46} label={`${Math.round(avgScoreRounded)}`} tone="emerald" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('students', 'fees')}
          className="flex flex-col justify-between rounded-2xl border border-[#D7E2DC] bg-white p-4 text-start transition-colors hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#11201B] dark:hover:border-[#34D399]/40 sm:p-5 cursor-pointer"
        >
          <span className="text-xs font-medium text-[#5A7269] dark:text-[#8BA69B]">
            {t.dashboard.monthlyFees}
          </span>
          <div className="mt-3 flex items-center justify-between gap-2">
            <div>
              <p className="font-display text-2xl font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
                {paidCount}/{totalStudents}
              </p>
              <p className="mt-0.5 text-xs tabular-nums text-[#5A7269] dark:text-[#8BA69B]">
                {unpaidCount} {t.dashboard.unpaidCount}
              </p>
            </div>
            <ProgressRing
              value={feePct}
              size={46}
              label={`${feePct}%`}
              tone={feePct >= 70 ? 'emerald' : 'rose'}
            />
          </div>
        </button>
      </section>

      {/* Quick Actions Strip */}
      <section aria-label={t.dashboard.quickActions} className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {[
          { label: t.dashboard.addStudent, icon: UserPlus, onClick: onQuickAddStudent },
          { label: t.dashboard.takeAttendance, icon: CalendarCheck, onClick: () => onNavigate('students', 'attendance') },
          { label: t.dashboard.logHifz, icon: BookOpen, onClick: () => onNavigate('hifz') },
          { label: t.dashboard.openLibrary, icon: FolderOpen, onClick: () => onNavigate('library') },
        ].map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              type="button"
              onClick={action.onClick}
              className="flex min-h-[52px] items-center justify-between gap-2 rounded-2xl bg-[#EBF1EE] px-4 py-3 text-start text-sm font-medium text-[#0E1F19] transition-colors hover:bg-[#DCE6E0] active:scale-[0.99] dark:bg-[#182C25] dark:text-[#EDF4F0] dark:hover:bg-[#223B32] cursor-pointer"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0 text-[#065F46] dark:text-[#34D399]" />
                <span className="truncate">{action.label}</span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#5A7269] rtl:rotate-180 dark:text-[#8BA69B]" />
            </button>
          );
        })}
      </section>

      {/* Islamic Tools (أدوات) 6-Tile Launcher */}
      <section className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2
              dir="auto"
              className="font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0] sm:text-lg"
            >
              {TOOLS_TEXTS[lang].hubTitle}
            </h2>
            <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">
              {TOOLS_TEXTS[lang].hubSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenTools()}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1 text-xs font-semibold text-[#065F46] hover:underline dark:text-[#34D399] whitespace-nowrap cursor-pointer"
          >
            <span>{t.dashboard.viewAll}</span>
            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </button>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {(
            [
              { id: 'khatm_calc', icon: Calculator, tone: 'bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]' },
              { id: 'quran_quiz', icon: HelpCircle, tone: 'bg-[#FEF3C7] text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]' },
              { id: 'hifz_test', icon: BookCheck, tone: 'bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]' },
              { id: 'hifz_plan', icon: CalendarCheck2, tone: 'bg-[#FEF3C7] text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]' },
              { id: 'kids_quran', icon: Smile, tone: 'bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]' },
              { id: 'names_99', icon: Sparkles, tone: 'bg-[#FEF3C7] text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]' },
            ] as { id: ToolId; icon: React.FC<{ className?: string }>; tone: string }[]
          ).map(({ id, icon: Icon, tone }) => {
            const meta = TOOLS_TEXTS[lang].tools[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => onOpenTools(id)}
                className="flex flex-col items-start gap-2.5 rounded-2xl border border-[#EBF1EE] bg-[#F8FAF9] p-3 text-start transition-all hover:border-[#065F46]/40 hover:bg-[#ECFDF5]/40 active:scale-[0.98] dark:border-[#1C322A] dark:bg-[#0D1A15] dark:hover:border-[#34D399]/35 cursor-pointer"
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tone}`}>
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0 w-full">
                  <p
                    dir="rtl"
                    className="truncate font-serif text-sm font-bold text-[#0E1F19] dark:text-[#EDF4F0]"
                  >
                    {meta.title}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#5A7269] dark:text-[#8BA69B]">
                    {meta.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Study Hub Navigation Menu (8 Items with FREE & ESSLCE badges) */}
      <section className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0] sm:text-lg">
              {STUDY_HUB_TEXTS[lang].menuTitle}
            </h2>
            <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">
              {STUDY_HUB_TEXTS[lang].menuSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenStudyHub('exercise_solver')}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1 text-xs font-semibold text-[#065F46] hover:underline dark:text-[#34D399] whitespace-nowrap cursor-pointer"
          >
            <span>{t.dashboard.viewAll}</span>
            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </button>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {STUDY_HUB_ORDER.map((id) => {
            const Icon = STUDY_ITEM_ICONS[id];
            const meta = STUDY_HUB_TEXTS[lang].items[id];
            const badge = STUDY_HUB_BADGES[id];
            const featured = id === 'exercise_solver';
            return (
              <button
                key={id}
                type="button"
                onClick={() => onOpenStudyHub(id)}
                className={`flex flex-col items-start gap-2 rounded-2xl border p-3 text-start transition-all active:scale-[0.98] cursor-pointer ${
                  featured
                    ? 'border-[#065F46]/45 bg-[#ECFDF5] dark:border-[#34D399]/40 dark:bg-[#0F2F25]'
                    : 'border-[#EBF1EE] bg-[#F8FAF9] hover:border-[#065F46]/40 hover:bg-[#ECFDF5]/40 dark:border-[#1C322A] dark:bg-[#0D1A15] dark:hover:border-[#34D399]/35'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      featured
                        ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                        : 'bg-[#EBF1EE] text-[#065F46] dark:bg-[#182C25] dark:text-[#34D399]'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  {badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wide whitespace-nowrap ${
                        badge.tone === 'free'
                          ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                          : 'bg-[#FEF3C7] text-[#875F10] ring-1 ring-[#D97706]/25 dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                      }`}
                    >
                      {badge.label}
                    </span>
                  )}
                </div>
                <div className="min-w-0 w-full">
                  <p className="truncate text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                    {meta.label}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#5A7269] dark:text-[#8BA69B]">
                    {meta.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-Column Main Detail Area: Recent Hifz & Today's Schedule */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        {/* Recent Hifz Entries */}
        <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B] lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0] sm:text-lg">
              {t.dashboard.recentHifz}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('hifz')}
              className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#065F46] hover:underline dark:text-[#34D399] whitespace-nowrap cursor-pointer"
            >
              <span>{t.dashboard.viewAll}</span>
              <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </button>
          </div>

          {recentHifz.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#5A7269] dark:text-[#8BA69B]">
              {t.common.noData}
            </p>
          ) : (
            <div className="mt-3 divide-y divide-[#EBF1EE] dark:divide-[#1C322A]">
              {recentHifz.map((log) => {
                const student = studentMap.get(log.studentId);
                const surah = getSurah(log.surahNumber);
                return (
                  <div
                    key={log.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#0E1F19] dark:text-[#EDF4F0]">
                        {student?.fullName ?? log.studentId}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#5A7269] dark:text-[#8BA69B]">
                        {log.type === 'new' ? t.hifz.typeNew : t.hifz.typeRevision} · {t.hifz.juz}{' '}
                        <span className="tabular-nums">{log.juz}</span> ·{' '}
                        {lang === 'ar' ? surah.arabic : surah.name}{' '}
                        <span className="tabular-nums" dir="ltr">
                          ({log.ayahFrom}–{log.ayahTo})
                        </span>
                        {log.pageFrom !== undefined && (
                          <>
                            {' · '}
                            <span className="tabular-nums">
                              {t.hifz.pages}{' '}
                              {log.pageTo !== undefined && log.pageTo !== log.pageFrom
                                ? `${log.pageFrom}–${log.pageTo}`
                                : log.pageFrom}
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                    <div className="shrink-0 text-end">
                      <p className={`text-xs font-semibold ${ratingTone(log.rating)}`}>
                        {ratingLabel(log.rating)}
                      </p>
                      <p className="mt-0.5 text-[11px] tabular-nums text-[#5A7269] dark:text-[#8BA69B]">
                        {log.date}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Today's Schedule */}
        <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B] lg:col-span-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0] sm:text-lg">
              {t.dashboard.todaySchedule}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('education', 'timetable')}
              className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#065F46] hover:underline dark:text-[#34D399] whitespace-nowrap cursor-pointer"
            >
              <span>{t.dashboard.viewSchedule}</span>
              <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </button>
          </div>

          {todaySlots.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#5A7269] dark:text-[#8BA69B]">
              {t.dashboard.noClassesToday}
            </p>
          ) : (
            <div className="mt-3 divide-y divide-[#EBF1EE] dark:divide-[#1C322A]">
              {todaySlots.map((slot) => (
                <div key={slot.id} className="flex items-start gap-3.5 py-3 first:pt-1 last:pb-1">
                  <div className="w-14 shrink-0 pt-0.5 text-xs font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]" dir="ltr">
                    {slot.startTime}
                    <span className="block text-[11px] font-normal text-[#5A7269] dark:text-[#8BA69B]">
                      {slot.endTime}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#0E1F19] dark:text-[#EDF4F0]">
                      {slot.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#5A7269] dark:text-[#8BA69B]">
                      {slot.category === 'hifz' ? t.education.catHifz : t.education.catModern} ·{' '}
                      {slot.gradeOrGroup}
                      {slot.teacher ? ` · ${slot.teacher}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Hifz Groups Horizontal Breakdown */}
      {groupCounts.length > 0 && (
        <section className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]">
          <h2 className="font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
            {t.dashboard.hifzGroupsOverview}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {groupCounts.map(([group, count]) => {
              const pct = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
              return (
                <div key={group} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="truncate font-medium text-[#0E1F19] dark:text-[#EDF4F0]">
                      {group}
                    </span>
                    <span className="shrink-0 tabular-nums text-[#5A7269] dark:text-[#8BA69B]">
                      {count} {t.dashboard.studentsUnit}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EBF1EE] dark:bg-[#182C25]">
                    <div
                      className="h-full rounded-full bg-[#065F46] dark:bg-[#34D399]"
                      style={{ width: `${Math.max(10, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
