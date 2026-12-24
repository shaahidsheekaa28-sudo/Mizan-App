import React, { useMemo, useState } from 'react';
import { CalendarDays, Check, RotateCcw } from 'lucide-react';
import { TOOLS_TEXTS } from '../../data/quranToolsData';
import { CALENDAR_TEXTS, formatCalendarDate, isoToJdn, jdnToAllDates } from '../../lib/calendar';
import { todayISO } from '../../lib/utils';
import type { Language } from '../../types';

const PLAN_STORAGE_KEY = 'mizan_hifz_plan_v1';

interface SavedPlan {
  scopePages: number;
  newPerDay: number;
  daysPerWeek: number;
  completedDays: number[];
}

function loadSavedPlan(): SavedPlan {
  try {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedPlan>;
      if (
        typeof parsed.scopePages === 'number' &&
        typeof parsed.newPerDay === 'number' &&
        typeof parsed.daysPerWeek === 'number' &&
        Array.isArray(parsed.completedDays)
      ) {
        return {
          scopePages: parsed.scopePages,
          newPerDay: parsed.newPerDay,
          daysPerWeek: parsed.daysPerWeek,
          completedDays: parsed.completedDays.filter((d) => typeof d === 'number'),
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return { scopePages: 23, newPerDay: 1, daysPerWeek: 6, completedDays: [] };
}

interface HifzPlanToolProps {
  lang: Language;
  hijriOffset: number;
}

export const HifzPlanTool: React.FC<HifzPlanToolProps> = ({ lang, hijriOffset }) => {
  const tt = TOOLS_TEXTS[lang];
  const ct = CALENDAR_TEXTS[lang];

  const [plan, setPlan] = useState<SavedPlan>(loadSavedPlan);

  const persist = (next: SavedPlan) => {
    setPlan(next);
    try {
      localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const totalStudyDays = Math.max(1, Math.ceil(plan.scopePages / plan.newPerDay));
  const totalWeeks = Math.max(1, Math.ceil(totalStudyDays / plan.daysPerWeek));
  const calendarDays = Math.ceil((totalStudyDays / plan.daysPerWeek) * 7);
  const finishAll = useMemo(
    () => jdnToAllDates(isoToJdn(todayISO()) + calendarDays - 1, hijriOffset),
    [calendarDays, hijriOffset]
  );

  const completedSet = useMemo(() => new Set(plan.completedDays), [plan.completedDays]);
  const completedCount = plan.completedDays.filter((d) => d <= totalStudyDays).length;
  const pct = Math.min(100, Math.round((completedCount / totalStudyDays) * 100));

  const toggleDay = (dayIndex: number) => {
    const nextSet = new Set(plan.completedDays);
    if (nextSet.has(dayIndex)) nextSet.delete(dayIndex);
    else nextSet.add(dayIndex);
    persist({ ...plan, completedDays: Array.from(nextSet).sort((a, b) => a - b) });
  };

  const visibleDays = Math.min(totalStudyDays, 40);

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {tt.common.totalPages}
            </span>
            <select
              value={plan.scopePages}
              onChange={(e) => persist({ ...plan, scopePages: Number(e.target.value), completedDays: [] })}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            >
              <option value={23}>{tt.plan.scopeJuz30}</option>
              <option value={43}>{tt.plan.scopeJuz29_30}</option>
              <option value={101}>{tt.plan.scopeJuz1_5}</option>
              <option value={604}>{tt.plan.scopeFull}</option>
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {tt.plan.newPerDay}
            </span>
            <select
              value={plan.newPerDay}
              onChange={(e) => persist({ ...plan, newPerDay: Number(e.target.value), completedDays: [] })}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            >
              {[0.5, 1, 1.5, 2, 3, 5].map((n) => (
                <option key={n} value={n}>
                  {n} {tt.common.pages}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {tt.plan.daysPerWeek}
            </span>
            <select
              value={plan.daysPerWeek}
              onChange={(e) => persist({ ...plan, daysPerWeek: Number(e.target.value) })}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            >
              {[5, 6, 7].map((d) => (
                <option key={d} value={d}>
                  {d} {tt.common.days}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Summary Metrics & Progress Bar */}
        <div className="mt-4 grid grid-cols-3 gap-3 border-t border-[#EBF1EE] pt-4 dark:border-[#1C322A]">
          <div>
            <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">{tt.common.days}</p>
            <p className="font-display text-xl font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
              {totalStudyDays}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">{tt.common.weeks}</p>
            <p className="font-display text-xl font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]">
              {totalWeeks}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">{tt.plan.progressLabel}</p>
            <p className="font-display text-xl font-semibold tabular-nums text-[#875F10] dark:text-[#E2B857]">
              {pct}%
            </p>
          </div>
        </div>

        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#EBF1EE] dark:bg-[#182C25]">
          <div
            className="h-full rounded-full bg-[#065F46] transition-all duration-300 dark:bg-[#10B981]"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium tabular-nums text-[#425A51] dark:text-[#A9C0B6]">
            <CalendarDays className="h-3.5 w-3.5 text-[#065F46] dark:text-[#34D399]" />
            {ct.hijriShort}: {formatCalendarDate('hijri', finishAll.hijri, lang)} ·{' '}
            {ct.ethiopianShort}: {formatCalendarDate('ethiopian', finishAll.ethiopian, lang)}
          </span>
          <button
            type="button"
            onClick={() => persist({ ...plan, completedDays: [] })}
            className="inline-flex items-center gap-1 font-semibold text-[#5A7269] hover:text-[#9F1239] dark:text-[#8BA69B] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{tt.common.reset}</span>
          </button>
        </div>
      </div>

      {/* Interactive Day-by-Day Checklist */}
      <div className="overflow-hidden rounded-3xl border border-[#D7E2DC] bg-white divide-y divide-[#EBF1EE] dark:border-[#223B32] dark:bg-[#11201B] dark:divide-[#1C322A]">
        {Array.from({ length: visibleDays }, (_, idx) => {
          const dayNum = idx + 1;
          const startP = idx * plan.newPerDay + 1;
          const endP = Math.min(plan.scopePages, (idx + 1) * plan.newPerDay);
          const done = completedSet.has(dayNum);
          const revStart = Math.max(1, Math.floor(startP - plan.newPerDay * 3));
          const revEnd = Math.max(1, Math.floor(startP - 1));

          return (
            <button
              key={dayNum}
              type="button"
              onClick={() => toggleDay(dayNum)}
              className="flex min-h-[58px] w-full items-center justify-between gap-3 px-4 py-3 text-start transition-colors hover:bg-[#F7FAF8] dark:hover:bg-[#152721] cursor-pointer"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    done
                      ? 'border-[#065F46] bg-[#065F46] text-white dark:border-[#10B981] dark:bg-[#10B981] dark:text-[#052017]'
                      : 'border-[#CBD7D0] bg-white dark:border-[#2E4D42] dark:bg-[#182C25]'
                  }`}
                >
                  {done && <Check className="h-4 w-4" />}
                </span>
                <div className="min-w-0">
                  <p
                    className={`text-sm font-semibold tabular-nums ${
                      done
                        ? 'text-[#5A7269] line-through dark:text-[#8BA69B]'
                        : 'text-[#0E1F19] dark:text-[#EDF4F0]'
                    }`}
                  >
                    {tt.plan.dayLabel} {dayNum} — {tt.plan.newTask}: {startP === endP ? startP : `${startP}–${endP}`}
                  </p>
                  {dayNum > 1 && (
                    <p className="text-xs tabular-nums text-[#5A7269] dark:text-[#8BA69B]">
                      {tt.plan.revisionTask}: {revStart === revEnd ? revStart : `${revStart}–${revEnd}`}
                    </p>
                  )}
                </div>
              </div>
              <span className="shrink-0 text-xs font-medium tabular-nums text-[#065F46] dark:text-[#34D399]">
                {plan.newPerDay} {tt.common.pages}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
