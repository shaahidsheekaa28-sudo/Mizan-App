import React, { useMemo, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { TOOLS_TEXTS } from '../../data/quranToolsData';
import { CALENDAR_TEXTS, formatCalendarDate, isoToJdn, jdnToAllDates } from '../../lib/calendar';
import { todayISO } from '../../lib/utils';
import type { Language } from '../../types';

const TOTAL_QURAN_PAGES = 604;

interface KhatmCalculatorProps {
  lang: Language;
  hijriOffset: number;
}

export const KhatmCalculator: React.FC<KhatmCalculatorProps> = ({ lang, hijriOffset }) => {
  const tt = TOOLS_TEXTS[lang];
  const ct = CALENDAR_TEXTS[lang];

  const [mode, setMode] = useState<'days' | 'pages'>('days');
  const [startPage, setStartPage] = useState<string>('1');
  const [targetDays, setTargetDays] = useState<string>('30');
  const [dailyPages, setDailyPages] = useState<string>('4');

  const safeStart = Math.max(1, Math.min(TOTAL_QURAN_PAGES, Number(startPage) || 1));
  const remainingPages = Math.max(1, TOTAL_QURAN_PAGES - safeStart + 1);

  const result = useMemo(() => {
    const todayJdn = isoToJdn(todayISO());
    if (mode === 'days') {
      const days = Math.max(1, Math.min(1000, Math.round(Number(targetDays) || 30)));
      const pagesPerDay = remainingPages / days;
      const finishAll = jdnToAllDates(todayJdn + days - 1, hijriOffset);
      return { days, pagesPerDay, perPrayer: pagesPerDay / 5, juzPerDay: pagesPerDay / 20.13, finishAll };
    }
    const ppd = Math.max(0.5, Math.min(604, Number(dailyPages) || 4));
    const days = Math.ceil(remainingPages / ppd);
    const finishAll = jdnToAllDates(todayJdn + days - 1, hijriOffset);
    return { days, pagesPerDay: ppd, perPrayer: ppd / 5, juzPerDay: ppd / 20.13, finishAll };
  }, [mode, targetDays, dailyPages, remainingPages, hijriOffset]);

  const presets = mode === 'days' ? [15, 30, 60, 90] : [2, 4, 10, 20];

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]">
        {/* Mode Switch */}
        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-[#EBF1EE] p-1 dark:bg-[#182C25]">
          {(
            [
              { id: 'days', label: tt.khatm.modeByDays },
              { id: 'pages', label: tt.khatm.modeByPages },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`min-h-[42px] rounded-xl px-3 text-xs font-semibold transition-colors cursor-pointer ${
                mode === m.id
                  ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#11201B] dark:text-[#34D399]'
                  : 'text-[#425A51] dark:text-[#A9C0B6]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {tt.common.startPage} (1–604)
            </span>
            <input
              type="number"
              min={1}
              max={604}
              value={startPage}
              onChange={(e) => setStartPage(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {mode === 'days' ? tt.khatm.targetDays : tt.khatm.dailyPagesInput}
            </span>
            <input
              type="number"
              min={mode === 'days' ? 1 : 0.5}
              max={604}
              step={mode === 'days' ? 1 : 0.5}
              value={mode === 'days' ? targetDays : dailyPages}
              onChange={(e) =>
                mode === 'days' ? setTargetDays(e.target.value) : setDailyPages(e.target.value)
              }
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            />
          </label>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {presets.map((val) => {
            const active = mode === 'days' ? Number(targetDays) === val : Number(dailyPages) === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => (mode === 'days' ? setTargetDays(String(val)) : setDailyPages(String(val)))}
                className={`min-h-[36px] rounded-xl px-3 text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#052017]'
                    : 'bg-[#EBF1EE] text-[#425A51] hover:bg-[#DCE6E0] dark:bg-[#182C25] dark:text-[#A9C0B6]'
                }`}
              >
                {val} {mode === 'days' ? tt.common.days : tt.common.pages}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B]">
          <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">{tt.khatm.remainingPages}</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
            {remainingPages}
          </p>
        </div>
        <div className="rounded-2xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B]">
          <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">{tt.common.pagesPerDay}</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]">
            {result.pagesPerDay.toFixed(result.pagesPerDay % 1 === 0 ? 0 : 1)}
          </p>
        </div>
        <div className="rounded-2xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B]">
          <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">{tt.common.perPrayer}</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-[#875F10] dark:text-[#E2B857]">
            {result.perPrayer.toFixed(1)}
          </p>
        </div>
        <div className="rounded-2xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B]">
          <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">{tt.khatm.juzPerDay}</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
            {result.juzPerDay.toFixed(2)}
          </p>
        </div>
      </div>

      {/* 5 Prayers Breakdown */}
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]">
        <p className="text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
          {tt.khatm.prayersBreakdown}
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {tt.khatm.prayers.map((prayer) => (
            <div
              key={prayer}
              className="rounded-2xl bg-[#F4F7F5] px-3 py-2.5 text-center dark:bg-[#182C25]"
            >
              <p className="text-xs font-medium text-[#5A7269] dark:text-[#8BA69B]">{prayer}</p>
              <p className="mt-1 text-sm font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]">
                {result.perPrayer.toFixed(1)} {tt.common.pages}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Estimated Finish Date in all 3 Calendars */}
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
          <CalendarDays className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" />
          <span>
            {tt.common.finishDate} ({result.days} {tt.common.days})
          </span>
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold tabular-nums">
          <span className="text-[#065F46] dark:text-[#34D399]">
            {ct.hijriShort}: {formatCalendarDate('hijri', result.finishAll.hijri, lang)}
          </span>
          <span className="text-[#875F10] dark:text-[#E2B857]">
            {ct.ethiopianShort}: {formatCalendarDate('ethiopian', result.finishAll.ethiopian, lang)}
          </span>
          <span className="text-[#425A51] dark:text-[#A9C0B6]">
            {ct.gregorianShort}: {formatCalendarDate('gregorian', result.finishAll.gregorian, lang)}
          </span>
        </div>
      </div>
    </div>
  );
};
