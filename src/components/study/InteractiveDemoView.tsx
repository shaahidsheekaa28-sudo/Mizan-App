import React, { useState } from 'react';
import {
  BookMarked,
  Calculator,
  CalendarCheck2,
  ChevronRight,
  ClipboardCheck,
  Sparkles,
} from 'lucide-react';
import { STUDY_HUB_TEXTS, type StudyHubItemId } from '../../data/studyHubData';
import type { Language } from '../../types';

interface InteractiveDemoViewProps {
  lang: Language;
  onSelectItem: (id: StudyHubItemId) => void;
}

export const InteractiveDemoView: React.FC<InteractiveDemoViewProps> = ({
  lang,
  onSelectItem,
}) => {
  const st = STUDY_HUB_TEXTS[lang];
  const [hw, setHw] = useState(18);
  const [mid, setMid] = useState(25);
  const [fin, setFin] = useState(42);
  const [demoAnswer, setDemoAnswer] = useState<number | null>(null);

  const total = hw + mid + fin;
  const grade =
    total >= 90 ? 'A+' : total >= 80 ? 'A' : total >= 70 ? 'B' : total >= 60 ? 'C' : total >= 50 ? 'D' : 'Needs Support';

  return (
    <div className="space-y-4">
      {/* Free Banner + Quick Launch Cards */}
      <div className="rounded-3xl border border-[#065F46]/25 bg-gradient-to-br from-[#065F46] to-[#043C2D] p-5 text-white sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold tracking-wide">
            <Sparkles className="h-3 w-3 text-[#FCD34D]" />
            FREE
          </span>
          <span className="text-xs text-white/80">{st.offlineBadge}</span>
        </div>
        <h2 className="mt-2 font-display text-xl font-semibold sm:text-2xl">
          {st.items.interactive_demo.label}
        </h2>
        <p className="mt-1 text-sm text-white/85">
          {st.items.interactive_demo.subtitle}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { id: 'exercise_solver' as StudyHubItemId, label: st.demo.trySolver, icon: Calculator },
            { id: 'national_exams' as StudyHubItemId, label: st.demo.tryExam, icon: ClipboardCheck },
            { id: 'free_notes' as StudyHubItemId, label: st.demo.tryNotes, icon: BookMarked },
            { id: 'study_planner' as StudyHubItemId, label: st.demo.tryPlanner, icon: CalendarCheck2 },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelectItem(id)}
              className="flex min-h-[46px] items-center justify-between gap-2 rounded-2xl bg-white/12 px-3.5 text-start text-xs font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-[#FCD34D]" />
                <span>{label}</span>
              </span>
              <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Live Grade Calculator */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]">
          <h3 className="font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
            {st.demo.scorePreviewTitle}
          </h3>
          <div className="mt-4 space-y-4">
            {[
              { label: 'Homework (0–20)', val: hw, max: 20, set: setHw },
              { label: 'Mid-Exam (0–30)', val: mid, max: 30, set: setMid },
              { label: 'Final Exam (0–50)', val: fin, max: 50, set: setFin },
            ].map((s) => (
              <label key={s.label} className="block">
                <div className="flex justify-between text-xs font-semibold text-[#425A51] dark:text-[#A9C0B6]">
                  <span>{s.label}</span>
                  <span className="tabular-nums text-[#065F46] dark:text-[#34D399]">
                    {s.val} / {s.max}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={s.max}
                  value={s.val}
                  onChange={(e) => s.set(Number(e.target.value))}
                  className="mt-1.5 w-full accent-[#065F46] dark:accent-[#10B981]"
                />
              </label>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#ECFDF5] px-4 py-3 dark:bg-[#0F2F25]">
            <span className="text-sm font-semibold text-[#065F46] dark:text-[#34D399]">
              Total: <span className="tabular-nums">{total} / 100</span>
            </span>
            <span className="rounded-xl bg-white px-3 py-1 font-display text-base font-bold text-[#044E3A] dark:bg-[#11201B] dark:text-[#6EE7B7]">
              {grade}
            </span>
          </div>
        </div>

        {/* Mini Instant Question */}
        <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]">
          <span className="inline-block rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[10px] font-bold text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]">
            ESSLCE SAMPLE
          </span>
          <h3 className="mt-2 font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
            Quick Check: Solve 2x + 6 = 14
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {['x = 2', 'x = 4', 'x = 7', 'x = 10'].map((opt, idx) => {
              const selected = demoAnswer === idx;
              const isCorrect = idx === 1;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setDemoAnswer(idx)}
                  className={`min-h-[46px] rounded-2xl border px-3 text-sm font-semibold tabular-nums transition-all cursor-pointer ${
                    demoAnswer === null
                      ? 'border-[#D7E2DC] bg-[#F4F7F5] hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#182C25]'
                      : isCorrect
                        ? 'border-[#065F46] bg-[#ECFDF5] text-[#044E3A] dark:border-[#34D399] dark:bg-[#0F2F25] dark:text-[#6EE7B7]'
                        : selected
                          ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-200'
                          : 'border-[#D7E2DC] bg-[#F4F7F5] opacity-65 dark:border-[#223B32] dark:bg-[#182C25]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {demoAnswer !== null && (
            <p className="mt-3 rounded-xl bg-[#F4F7F5] px-3.5 py-2.5 text-xs text-[#425A51] dark:bg-[#0D1A15] dark:text-[#A9C0B6]">
              2x + 6 = 14 → Subtract 6 → 2x = 8 → Divide by 2 → <strong>x = 4</strong>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
