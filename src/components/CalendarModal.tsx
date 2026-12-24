import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from 'lucide-react';
import {
  buildMonthGrid,
  CALENDAR_TEXTS,
  calendarToJdn,
  formatCalendarDate,
  getDaysInMonth,
  getMonthCount,
  getMonthName,
  getMonthNames,
  isoToJdn,
  jdnToAllDates,
  type CalendarSystem,
} from '../lib/calendar';
import { getDayLabel, type TranslationDict } from '../lib/i18n';
import { todayISO } from '../lib/utils';
import type { DayOfWeek, Language } from '../types';
import { ModalSheet } from './ModalSheet';

interface CalendarModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  t: TranslationDict;
  hijriOffset: number;
  onChangeHijriOffset: (offset: number) => void;
}

const WEEK_ORDER: DayOfWeek[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

export const CalendarModal: React.FC<CalendarModalProps> = ({
  open,
  onClose,
  lang,
  t,
  hijriOffset,
  onChangeHijriOffset,
}) => {
  const ct = CALENDAR_TEXTS[lang];
  const todayJdn = useMemo(() => isoToJdn(todayISO()), []);

  const [activeSystem, setActiveSystem] = useState<CalendarSystem>('hijri');
  const [selectedJdn, setSelectedJdn] = useState<number>(todayJdn);

  // Separate viewed month/year per active calendar tab
  const initialAll = useMemo(() => jdnToAllDates(todayJdn, hijriOffset), [todayJdn, hijriOffset]);
  const [viewYear, setViewYear] = useState<number>(initialAll.hijri.year);
  const [viewMonth, setViewMonth] = useState<number>(initialAll.hijri.month);

  // Converter state
  const [convSystem, setConvSystem] = useState<CalendarSystem>('ethiopian');
  const [convYear, setConvYear] = useState<number>(initialAll.ethiopian.year);
  const [convMonth, setConvMonth] = useState<number>(initialAll.ethiopian.month);
  const [convDay, setConvDay] = useState<number>(initialAll.ethiopian.day);

  const todayAll = useMemo(() => jdnToAllDates(todayJdn, hijriOffset), [todayJdn, hijriOffset]);
  const selectedAll = useMemo(() => jdnToAllDates(selectedJdn, hijriOffset), [selectedJdn, hijriOffset]);

  const switchSystem = (next: CalendarSystem) => {
    setActiveSystem(next);
    const ref = jdnToAllDates(selectedJdn, hijriOffset)[next];
    setViewYear(ref.year);
    setViewMonth(ref.month);
  };

  const handleJumpToday = () => {
    setSelectedJdn(todayJdn);
    const ref = jdnToAllDates(todayJdn, hijriOffset)[activeSystem];
    setViewYear(ref.year);
    setViewMonth(ref.month);
  };

  const stepMonth = (delta: number) => {
    const maxMonths = getMonthCount(activeSystem);
    let m = viewMonth + delta;
    let y = viewYear;
    if (m < 1) {
      y -= 1;
      m = maxMonths;
    } else if (m > maxMonths) {
      y += 1;
      m = 1;
    }
    setViewYear(y);
    setViewMonth(m);
  };

  const handleOffsetChange = (delta: number) => {
    const next = Math.max(-2, Math.min(2, hijriOffset + delta));
    onChangeHijriOffset(next);
    if (activeSystem === 'hijri') {
      const updated = jdnToAllDates(selectedJdn, next).hijri;
      setViewYear(updated.year);
      setViewMonth(updated.month);
    }
  };

  const grid = useMemo(
    () => buildMonthGrid(activeSystem, viewYear, viewMonth, todayJdn, hijriOffset),
    [activeSystem, viewYear, viewMonth, todayJdn, hijriOffset]
  );

  // Live date conversion result
  const convMaxMonths = getMonthCount(convSystem);
  const safeConvMonth = Math.max(1, Math.min(convMaxMonths, convMonth));
  const convMaxDays = getDaysInMonth(convSystem, convYear, safeConvMonth);
  const safeConvDay = Math.max(1, Math.min(convMaxDays, convDay));
  const convJdn = useMemo(
    () =>
      calendarToJdn(
        convSystem,
        { year: convYear, month: safeConvMonth, day: safeConvDay },
        hijriOffset
      ),
    [convSystem, convYear, safeConvMonth, safeConvDay, hijriOffset]
  );
  const convAll = useMemo(() => jdnToAllDates(convJdn, hijriOffset), [convJdn, hijriOffset]);

  const handleSwitchConvSystem = (next: CalendarSystem) => {
    const cur = convAll[next];
    setConvSystem(next);
    setConvYear(cur.year);
    setConvMonth(cur.month);
    setConvDay(cur.day);
  };

  const systemTabs: { id: CalendarSystem; label: string }[] = [
    { id: 'hijri', label: ct.hijriShort },
    { id: 'ethiopian', label: ct.ethiopianShort },
    { id: 'gregorian', label: ct.gregorianShort },
  ];

  const getSecondarySubLabel = (cell: {
    hijriDay: number;
    ethiopianDay: number;
    gregorianDay: number;
  }) => {
    if (activeSystem === 'hijri') return `${cell.ethiopianDay}·${cell.gregorianDay}`;
    if (activeSystem === 'ethiopian') return `${cell.hijriDay}·${cell.gregorianDay}`;
    return `${cell.hijriDay}·${cell.ethiopianDay}`;
  };

  return (
    <ModalSheet
      open={open}
      onClose={onClose}
      title={ct.title}
      subtitle={ct.subtitle}
      maxWidthClass="sm:max-w-2xl"
      closeLabel={t.common.close}
    >
      <div className="space-y-5">
        {/* Today's 3-Calendar Overview */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {(
            [
              { id: 'hijri' as CalendarSystem, label: ct.hijri, date: todayAll.hijri },
              { id: 'ethiopian' as CalendarSystem, label: ct.ethiopian, date: todayAll.ethiopian },
              { id: 'gregorian' as CalendarSystem, label: ct.gregorian, date: todayAll.gregorian },
            ]
          ).map((item) => {
            const active = activeSystem === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchSystem(item.id)}
                className={`rounded-2xl border p-3 text-start transition-colors cursor-pointer ${
                  active
                    ? 'border-[#065F46] bg-[#D6EFE5]/70 dark:border-[#34D399] dark:bg-[#143B2E]'
                    : 'border-[#D7E2DC] bg-[#F4F7F5] hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#182C25]'
                }`}
              >
                <p className="text-[11px] font-medium text-[#5A7269] dark:text-[#8BA69B]">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
                  {formatCalendarDate(item.id, item.date, lang)}
                </p>
              </button>
            );
          })}
        </div>

        {/* Monthly Grid Card */}
        <div className="rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] p-3.5 dark:border-[#223B32] dark:bg-[#182C25] sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepMonth(-1)}
                aria-label="Previous month"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D7E2DC] bg-white text-[#0E1F19] hover:bg-[#EBF1EE] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
              </button>
              <div className="min-w-[140px] text-center">
                <p className="font-display text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                  {getMonthName(activeSystem, viewMonth, lang)}{' '}
                  <span className="tabular-nums">{viewYear}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => stepMonth(1)}
                aria-label="Next month"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D7E2DC] bg-white text-[#0E1F19] hover:bg-[#EBF1EE] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
            <button
              type="button"
              onClick={handleJumpToday}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#065F46] px-3 text-xs font-semibold text-white dark:bg-[#10B981] dark:text-[#052017] cursor-pointer"
            >
              <CalendarDays className="h-3.5 w-3.5" />
              <span>{ct.todayBtn}</span>
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 pb-1.5 text-center">
            {WEEK_ORDER.map((day) => (
              <span
                key={day}
                className="text-[11px] font-semibold text-[#5A7269] dark:text-[#8BA69B]"
              >
                {t.daysShort[day]}
              </span>
            ))}
          </div>

          {/* Day Cells */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: grid.startOffset }).map((_, i) => (
              <div key={`empty_${i}`} className="h-12" aria-hidden="true" />
            ))}
            {grid.cells.map((cell) => {
              const isSelected = cell.jdn === selectedJdn;
              return (
                <button
                  key={cell.iso}
                  type="button"
                  onClick={() => setSelectedJdn(cell.jdn)}
                  className={`flex h-12 flex-col items-center justify-center rounded-xl text-center transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#052017]'
                      : cell.isToday
                        ? 'border border-[#E2B857] bg-[#E2B857]/20 font-semibold text-[#0E1F19] dark:text-[#EDF4F0]'
                        : 'bg-white text-[#0E1F19] hover:bg-[#D6EFE5]/60 dark:bg-[#11201B] dark:text-[#EDF4F0] dark:hover:bg-[#143B2E]'
                  }`}
                >
                  <span className="text-sm font-semibold leading-none tabular-nums">
                    {cell.primaryDay}
                  </span>
                  <span
                    className={`mt-1 text-[9px] leading-none tabular-nums ${
                      isSelected ? 'text-white/80 dark:text-[#052017]/80' : 'text-[#5A7269] dark:text-[#8BA69B]'
                    }`}
                  >
                    {getSecondarySubLabel(cell)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Day Cross-Calendar Readout */}
          <div className="mt-3 rounded-xl border border-[#D7E2DC] bg-white p-3 dark:border-[#223B32] dark:bg-[#11201B]">
            <p className="text-[11px] font-medium text-[#5A7269] dark:text-[#8BA69B]">
              {ct.selectedDay} · {getDayLabel(t, selectedAll.dayOfWeek)}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
              <span className="text-[#065F46] dark:text-[#34D399]">
                {ct.hijriShort}: {formatCalendarDate('hijri', selectedAll.hijri, lang)}
              </span>
              <span className="text-[#875F10] dark:text-[#E2B857]">
                {ct.ethiopianShort}: {formatCalendarDate('ethiopian', selectedAll.ethiopian, lang)}
              </span>
              <span>
                {ct.gregorianShort}: {formatCalendarDate('gregorian', selectedAll.gregorian, lang)}
              </span>
            </div>
          </div>
        </div>

        {/* Date Converter */}
        <section className="rounded-2xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B]">
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" />
            <h3 className="text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
              {ct.converterTitle}
            </h3>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-[#EBF1EE] p-1 dark:bg-[#182C25]">
            {systemTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSwitchConvSystem(tab.id)}
                className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  convSystem === tab.id
                    ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#11201B] dark:text-[#34D399]'
                    : 'text-[#425A51] dark:text-[#A9C0B6]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <label className="block">
              <span className="text-[11px] font-medium text-[#5A7269] dark:text-[#8BA69B]">
                {ct.year}
              </span>
              <input
                type="number"
                value={convYear}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (Number.isFinite(val) && val >= 1 && val <= 3000) {
                    setConvYear(Math.floor(val));
                  }
                }}
                className="mt-1 min-h-[40px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
            <label className="block">
              <span className="text-[11px] font-medium text-[#5A7269] dark:text-[#8BA69B]">
                {ct.month}
              </span>
              <select
                value={safeConvMonth}
                onChange={(e) => setConvMonth(Number(e.target.value))}
                className="mt-1 min-h-[40px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-2 text-xs text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              >
                {getMonthNames(convSystem, lang).map((mName, idx) => (
                  <option key={mName} value={idx + 1}>
                    {idx + 1}. {mName}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-[11px] font-medium text-[#5A7269] dark:text-[#8BA69B]">
                {ct.day}
              </span>
              <input
                type="number"
                min={1}
                max={convMaxDays}
                value={safeConvDay}
                onChange={(e) => {
                  const val = Math.max(1, Math.min(convMaxDays, Number(e.target.value) || 1));
                  setConvDay(val);
                }}
                className="mt-1 min-h-[40px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
          </div>

          <div className="mt-3 space-y-1.5 rounded-xl bg-[#F4F7F5] p-3 text-xs dark:bg-[#182C25]">
            <p className="font-medium text-[#5A7269] dark:text-[#8BA69B]">
              {getDayLabel(t, convAll.dayOfWeek)}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
              <span className="text-[#065F46] dark:text-[#34D399]">
                {ct.hijriShort}: {formatCalendarDate('hijri', convAll.hijri, lang)}
              </span>
              <span className="text-[#875F10] dark:text-[#E2B857]">
                {ct.ethiopianShort}: {formatCalendarDate('ethiopian', convAll.ethiopian, lang)}
              </span>
              <span>
                {ct.gregorianShort}: {formatCalendarDate('gregorian', convAll.gregorian, lang)}
              </span>
            </div>
          </div>
        </section>

        {/* Hijri Moon-Sighting Offset */}
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] p-3.5 dark:border-[#223B32] dark:bg-[#182C25]">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
              {ct.hijriAdjust}
            </p>
            <p className="mt-0.5 text-[11px] text-[#5A7269] dark:text-[#8BA69B]">
              {ct.hijriAdjustHint}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={hijriOffset <= -2}
              onClick={() => handleOffsetChange(-1)}
              aria-label="Decrease Hijri offset"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D7E2DC] bg-white text-[#0E1F19] disabled:opacity-40 dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-[44px] text-center text-sm font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]">
              {hijriOffset > 0 ? `+${hijriOffset}` : hijriOffset}
            </span>
            <button
              type="button"
              disabled={hijriOffset >= 2}
              onClick={() => handleOffsetChange(1)}
              aria-label="Increase Hijri offset"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D7E2DC] bg-white text-[#0E1F19] disabled:opacity-40 dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    </ModalSheet>
  );
};
