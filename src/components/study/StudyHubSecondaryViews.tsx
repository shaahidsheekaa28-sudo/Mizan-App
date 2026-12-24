import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import {
  ESSCLCE_STORAGE_KEY,
  HELP_FAQS,
  NOTES_BOOKMARK_KEY,
  PRICING_PLANS,
  STUDY_HUB_TEXTS,
  STUDY_PLANNER_KEY,
  type StudyHubItemId,
} from '../../data/studyHubData';
import type { NoorState } from '../../lib/db';
import { scoreTotal } from '../../lib/utils';
import type { Language } from '../../types';

// ======================== STUDY PLANNER ========================

interface PlannerTask {
  id: string;
  title: string;
  subject: string;
  day: string;
  minutes: number;
  priority: 'high' | 'normal';
  done: boolean;
}

const PLANNER_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const PLANNER_SUBJECTS = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Arabic / Imla', 'Quran Hifz'];

function loadPlannerTasks(): PlannerTask[] {
  try {
    const raw = localStorage.getItem(STUDY_PLANNER_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const StudyPlannerView: React.FC<{ lang: Language }> = ({ lang }) => {
  const st = STUDY_HUB_TEXTS[lang];
  const [tasks, setTasks] = useState<PlannerTask[]>(loadPlannerTasks);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState(PLANNER_SUBJECTS[0]);
  const [day, setDay] = useState(PLANNER_DAYS[0]);
  const [minutes, setMinutes] = useState('45');
  const [priority, setPriority] = useState<'high' | 'normal'>('normal');

  const persist = (next: PlannerTask[]) => {
    setTasks(next);
    try {
      localStorage.setItem(STUDY_PLANNER_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) return;
    const next: PlannerTask[] = [
      {
        id: `task_${Date.now()}`,
        title: clean,
        subject,
        day,
        minutes: Math.max(5, Math.min(300, Number(minutes) || 45)),
        priority,
        done: false,
      },
      ...tasks,
    ];
    persist(next);
    setTitle('');
  };

  const toggleDone = (id: string) => {
    persist(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTask = (id: string) => {
    persist(tasks.filter((t) => t.id !== id));
  };

  const clearDone = () => {
    persist(tasks.filter((t) => !t.done));
  };

  const doneCount = tasks.filter((t) => t.done).length;
  const pct = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleAdd}
        className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5"
      >
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={st.planner.taskPlaceholder}
            className="min-h-[44px] flex-1 rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] px-4 text-sm text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
          />
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl bg-[#065F46] px-5 text-sm font-semibold text-white hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#04231A] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            {st.planner.addTask}
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <select
            aria-label={st.planner.subjectLabel}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="min-h-[40px] rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-xs font-medium text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
          >
            {PLANNER_SUBJECTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select
            aria-label={st.planner.dayLabel}
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="min-h-[40px] rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-xs font-medium text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
          >
            {PLANNER_DAYS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <input
            type="number"
            min={5}
            max={300}
            aria-label={st.planner.minutesLabel}
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            className="min-h-[40px] rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-xs font-semibold tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
          />
          <select
            aria-label={st.planner.priorityLabel}
            value={priority}
            onChange={(e) => setPriority(e.target.value as 'high' | 'normal')}
            className="min-h-[40px] rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-xs font-medium text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
          >
            <option value="normal">Normal</option>
            <option value="high">High priority</option>
          </select>
        </div>
      </form>

      {/* Progress */}
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B]">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold">
          <span className="text-[#0E1F19] dark:text-[#EDF4F0]">
            {st.planner.completedLabel}:{' '}
            <span className="tabular-nums text-[#065F46] dark:text-[#34D399]">
              {doneCount}/{tasks.length} ({pct}%)
            </span>
          </span>
          {doneCount > 0 && (
            <button
              type="button"
              onClick={clearDone}
              className="text-rose-600 hover:underline dark:text-rose-400 cursor-pointer"
            >
              {st.planner.clearDone}
            </button>
          )}
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#EBF1EE] dark:bg-[#182C25]">
          <div
            className="h-full rounded-full bg-[#065F46] transition-all dark:bg-[#10B981]"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="rounded-3xl border border-[#D7E2DC] bg-white px-5 py-12 text-center text-sm text-[#5A7269] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#8BA69B]">
          {st.planner.emptyState}
        </div>
      ) : (
        <div className="space-y-2.5">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition-colors ${
                task.done
                  ? 'border-[#065F46]/30 bg-[#ECFDF5]/70 dark:border-[#34D399]/30 dark:bg-[#0F2F25]/60'
                  : 'border-[#D7E2DC] bg-white dark:border-[#223B32] dark:bg-[#11201B]'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleDone(task.id)}
                className="flex min-w-0 flex-1 items-center gap-3 text-start cursor-pointer"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    task.done
                      ? 'border-[#065F46] bg-[#065F46] text-white dark:border-[#10B981] dark:bg-[#10B981] dark:text-[#04231A]'
                      : 'border-[#CBD8D1] dark:border-[#2B4A3E]'
                  }`}
                >
                  {task.done && <Check className="h-3.5 w-3.5" />}
                </span>
                <div className="min-w-0">
                  <p
                    className={`truncate text-sm font-semibold ${
                      task.done
                        ? 'text-[#5A7269] line-through dark:text-[#8BA69B]'
                        : 'text-[#0E1F19] dark:text-[#EDF4F0]'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#5A7269] dark:text-[#8BA69B]">
                    {task.subject} · {task.day} · {task.minutes} min
                    {task.priority === 'high' && (
                      <span className="ms-1.5 font-bold text-[#875F10] dark:text-[#E2B857]">• High</span>
                    )}
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => removeTask(task.id)}
                aria-label="Delete"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#789087] hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ======================== MY PROGRESS ========================

function readNumberArrayLen(key: string): number {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.length : 0;
  } catch {
    return 0;
  }
}

export const MyProgressView: React.FC<{
  lang: Language;
  state: NoorState | null;
  onSelectItem: (id: StudyHubItemId) => void;
}> = ({ lang, state, onSelectItem }) => {
  const st = STUDY_HUB_TEXTS[lang];

  const metrics = useMemo(() => {
    let esslceBest = 0;
    try {
      const raw = localStorage.getItem(ESSCLCE_STORAGE_KEY);
      if (raw) esslceBest = Number(JSON.parse(raw).bestPct) || 0;
    } catch {
      // ignore
    }

    let quizBest = 0;
    try {
      const raw = localStorage.getItem('mizan_quran_quiz_best');
      if (raw) quizBest = Number(raw) || 0;
    } catch {
      // ignore
    }

    let plannerDone = 0;
    let plannerTotal = 0;
    try {
      const raw = localStorage.getItem(STUDY_PLANNER_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        plannerTotal = parsed.length;
        plannerDone = parsed.filter((t) => t && t.done).length;
      }
    } catch {
      // ignore
    }

    const notesSaved = readNumberArrayLen(NOTES_BOOKMARK_KEY);
    const namesMemorized = readNumberArrayLen('mizan_names99_memorized');
    const kidsSurahs = readNumberArrayLen('mizan_kids_quran_progress');
    const hifzLogsTotal = state?.hifzLogs.length ?? 0;

    const scores = state?.scores ?? [];
    const avgScore =
      scores.length > 0
        ? Math.round(scores.reduce((acc, s) => acc + scoreTotal(s), 0) / scores.length)
        : 0;

    return {
      esslceBest,
      quizBest,
      plannerDone,
      plannerTotal,
      notesSaved,
      namesMemorized,
      kidsSurahs,
      hifzLogsTotal,
      avgScore,
    };
  }, [state]);

  const cards: { label: string; value: string; pct: number; tone: string; target?: StudyHubItemId }[] = [
    {
      label: st.progress.esslceBest,
      value: `${metrics.esslceBest}%`,
      pct: metrics.esslceBest,
      tone: 'bg-[#065F46] dark:bg-[#10B981]',
      target: 'national_exams',
    },
    {
      label: st.progress.tasksDone,
      value: `${metrics.plannerDone} / ${metrics.plannerTotal}`,
      pct: metrics.plannerTotal > 0 ? Math.round((metrics.plannerDone / metrics.plannerTotal) * 100) : 0,
      tone: 'bg-[#875F10] dark:bg-[#E2B857]',
      target: 'study_planner',
    },
    {
      label: st.progress.notesSaved,
      value: `${metrics.notesSaved} / 10`,
      pct: Math.min(100, Math.round((metrics.notesSaved / 10) * 100)),
      tone: 'bg-[#065F46] dark:bg-[#10B981]',
      target: 'free_notes',
    },
    {
      label: st.progress.namesMemorized,
      value: `${metrics.namesMemorized} / 99`,
      pct: Math.round((metrics.namesMemorized / 99) * 100),
      tone: 'bg-[#875F10] dark:bg-[#E2B857]',
    },
    {
      label: st.progress.kidsSurahs,
      value: `${metrics.kidsSurahs} / 6`,
      pct: Math.round((metrics.kidsSurahs / 6) * 100),
      tone: 'bg-[#065F46] dark:bg-[#10B981]',
    },
    {
      label: st.progress.quizBest,
      value: `${metrics.quizBest} / 12`,
      pct: Math.min(100, Math.round((metrics.quizBest / 12) * 100)),
      tone: 'bg-[#875F10] dark:bg-[#E2B857]',
    },
    {
      label: st.progress.hifzLogsTotal,
      value: String(metrics.hifzLogsTotal),
      pct: Math.min(100, metrics.hifzLogsTotal * 5),
      tone: 'bg-[#065F46] dark:bg-[#10B981]',
    },
    {
      label: st.progress.avgScoreLabel,
      value: `${metrics.avgScore}%`,
      pct: metrics.avgScore,
      tone: 'bg-[#875F10] dark:bg-[#E2B857]',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="flex flex-col justify-between rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B]"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-medium text-[#5A7269] dark:text-[#8BA69B]">{c.label}</p>
                {c.target && (
                  <button
                    type="button"
                    onClick={() => onSelectItem(c.target!)}
                    className="inline-flex items-center text-[11px] font-semibold text-[#065F46] hover:underline dark:text-[#34D399] cursor-pointer"
                  >
                    {st.progress.openSection}
                    <ChevronRight className="h-3 w-3 rtl:rotate-180" />
                  </button>
                )}
              </div>
              <p className="mt-2 font-display text-2xl font-bold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
                {c.value}
              </p>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#EBF1EE] dark:bg-[#182C25]">
              <div className={`h-full rounded-full transition-all ${c.tone}`} style={{ width: `${c.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ======================== PRICING & PACKAGES ========================

export const PricingView: React.FC<{ lang: Language }> = ({ lang }) => {
  const st = STUDY_HUB_TEXTS[lang];
  const [annual, setAnnual] = useState(true);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-2">
        <div className="inline-flex items-center rounded-2xl border border-[#D7E2DC] bg-white p-1 dark:border-[#223B32] dark:bg-[#11201B]">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`min-h-[38px] rounded-xl px-4 text-xs font-semibold transition-colors cursor-pointer ${
              !annual
                ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                : 'text-[#425A51] dark:text-[#A9C0B6]'
            }`}
          >
            {st.pricing.monthly}
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-colors cursor-pointer ${
              annual
                ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                : 'text-[#425A51] dark:text-[#A9C0B6]'
            }`}
          >
            <span>{st.pricing.annual}</span>
            <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-bold text-[#875F10]">
              {st.pricing.saveBadge}
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {PRICING_PLANS.map((plan) => {
          const price = annual ? plan.annualEtb : plan.monthlyEtb;
          return (
            <div
              key={plan.id}
              className={`flex flex-col rounded-3xl border p-5 sm:p-6 ${
                plan.popular
                  ? 'border-[#065F46] bg-[#F4FBF7] shadow-sm dark:border-[#34D399] dark:bg-[#0E241C]'
                  : 'border-[#D7E2DC] bg-white dark:border-[#223B32] dark:bg-[#11201B]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                  {plan.name}
                </h3>
                {plan.popular && (
                  <span className="rounded-full bg-[#065F46] px-2.5 py-0.5 text-[10px] font-bold text-white dark:bg-[#10B981] dark:text-[#04231A]">
                    {st.pricing.popularBadge}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-[#5A7269] dark:text-[#8BA69B]">{plan.tagline}</p>

              <p className="mt-4 font-display text-3xl font-bold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
                {price === 0 ? 'FREE' : `${price.toLocaleString()} ETB`}
                {price > 0 && (
                  <span className="ms-1 text-xs font-medium text-[#5A7269] dark:text-[#8BA69B]">
                    / {annual ? 'yr' : 'mo'}
                  </span>
                )}
              </p>

              <ul className="mt-4 flex-1 space-y-2.5 border-t border-[#EBF1EE] pt-4 text-xs text-[#425A51] dark:border-[#1C322A] dark:text-[#A9C0B6]">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#065F46] dark:text-[#34D399]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <p className="text-center text-xs text-[#5A7269] dark:text-[#8BA69B]">
        {st.pricing.contactNote}
      </p>
    </div>
  );
};

// ======================== HELP & GUIDE ========================

export const HelpGuideView: React.FC<{ lang: Language }> = ({ lang }) => {
  const st = STUDY_HUB_TEXTS[lang];
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string>(HELP_FAQS[0]?.id ?? '');

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HELP_FAQS;
    return HELP_FAQS.filter(
      (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-4">
      {/* Quick Start Steps */}
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]">
        <h2 className="font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
          {st.help.quickStartTitle}
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { num: '1', title: 'Open Study Menu', desc: 'Tap the menu icon in the header to switch between ESSLCE, Notes, Solver, and Planner.' },
            { num: '2', title: 'Practice Offline', desc: 'Use Exercise Solver and National Exams anytime — no internet connection required.' },
            { num: '3', title: 'Track & Back Up', desc: 'Review progress in My Progress and export a JSON backup from Settings.' },
          ].map((s) => (
            <div key={s.num} className="rounded-2xl bg-[#F4F7F5] p-4 dark:bg-[#0D1A15]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#065F46] font-display text-xs font-bold text-white dark:bg-[#10B981] dark:text-[#04231A]">
                {s.num}
              </span>
              <p className="mt-2 text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">{s.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5A7269] dark:text-[#8BA69B]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Search & FAQ */}
      <div className="relative">
        <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A7269] dark:text-[#8BA69B]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={st.help.searchPlaceholder}
          className="min-h-[44px] w-full rounded-2xl border border-[#D7E2DC] bg-white ps-10 pe-4 text-sm text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0]"
        />
      </div>

      <div className="space-y-2.5">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="overflow-hidden rounded-3xl border border-[#D7E2DC] bg-white dark:border-[#223B32] dark:bg-[#11201B]"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : faq.id)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-start text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0] cursor-pointer"
              >
                <span>{faq.question}</span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-[#065F46] dark:text-[#34D399]" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#5A7269] dark:text-[#8BA69B]" />
                )}
              </button>
              {isOpen && (
                <div className="border-t border-[#EBF1EE] px-5 pb-4 pt-3 text-xs leading-relaxed text-[#425A51] dark:border-[#1C322A] dark:text-[#A9C0B6]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
