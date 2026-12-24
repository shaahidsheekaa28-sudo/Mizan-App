import React, { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import {
  ESSCLCE_STORAGE_KEY,
  ESSLCE_QUESTIONS,
  ESSLCE_SUBJECTS,
  STUDY_HUB_TEXTS,
  type ExamSubject,
} from '../../data/studyHubData';
import type { Language } from '../../types';

interface NationalExamsViewProps {
  lang: Language;
}

interface EsslceStats {
  bestPct: number;
  attempts: number;
}

function loadStats(): EsslceStats {
  try {
    const raw = localStorage.getItem(ESSCLCE_STORAGE_KEY);
    if (!raw) return { bestPct: 0, attempts: 0 };
    const parsed = JSON.parse(raw);
    return {
      bestPct: typeof parsed.bestPct === 'number' ? parsed.bestPct : 0,
      attempts: typeof parsed.attempts === 'number' ? parsed.attempts : 0,
    };
  } catch {
    return { bestPct: 0, attempts: 0 };
  }
}

export const NationalExamsView: React.FC<NationalExamsViewProps> = ({ lang }) => {
  const st = STUDY_HUB_TEXTS[lang];
  const [subject, setSubject] = useState<'All' | ExamSubject>('All');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(900); // 15 min
  const [timerRunning, setTimerRunning] = useState(false);
  const [stats, setStats] = useState<EsslceStats>(loadStats);

  const questions = useMemo(
    () => (subject === 'All' ? ESSLCE_QUESTIONS : ESSLCE_QUESTIONS.filter((q) => q.subject === subject)),
    [subject]
  );

  useEffect(() => {
    if (!timerRunning || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, submitted]);

  const score = useMemo(
    () => questions.filter((q) => answers[q.id] === q.correctIndex).length,
    [questions, answers]
  );

  const handleSelect = (qId: string, optIdx: number) => {
    if (submitted) return;
    if (!timerRunning) setTimerRunning(true);
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimerRunning(false);
    const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
    const nextStats: EsslceStats = {
      bestPct: Math.max(stats.bestPct, pct),
      attempts: stats.attempts + 1,
    };
    setStats(nextStats);
    try {
      localStorage.setItem(ESSCLCE_STORAGE_KEY, JSON.stringify(nextStats));
    } catch {
      // ignore storage errors
    }
  };

  const handleReset = (nextSubject?: 'All' | ExamSubject) => {
    if (nextSubject) setSubject(nextSubject);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(900);
    setTimerRunning(false);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Control Bar */}
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#875F10] ring-1 ring-[#D97706]/25 dark:bg-[#3A2B0E] dark:text-[#E2B857]">
              ESSLCE
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4F7F5] px-3 py-1 text-xs font-semibold tabular-nums text-[#0E1F19] dark:bg-[#182C25] dark:text-[#EDF4F0]">
              <Clock className="h-3.5 w-3.5 text-[#065F46] dark:text-[#34D399]" />
              {mm}:{ss}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#ECFDF5] px-3 py-1 text-xs font-semibold tabular-nums text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
              <Award className="h-3.5 w-3.5" />
              {st.exams.bestScore}: {stats.bestPct}% ({stats.attempts})
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleReset()}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#EBF1EE] px-3 text-xs font-semibold text-[#425A51] hover:bg-[#DCE6E0] dark:bg-[#182C25] dark:text-[#A9C0B6] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {st.exams.retakeExam}
          </button>
        </div>

        {/* Subject Filter */}
        <div className="mt-3.5 flex gap-2 overflow-x-auto pb-1">
          {(['All', ...ESSLCE_SUBJECTS] as const).map((subj) => (
            <button
              key={subj}
              type="button"
              onClick={() => handleReset(subj)}
              className={`min-h-[38px] shrink-0 rounded-xl px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                subject === subj
                  ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                  : 'bg-[#F4F7F5] text-[#425A51] hover:bg-[#E3ECE7] dark:bg-[#182C25] dark:text-[#A9C0B6]'
              }`}
            >
              {subj === 'All' ? st.exams.allSubjects : subj}
            </button>
          ))}
        </div>
      </div>

      {/* Results Banner */}
      {submitted && (
        <div className="rounded-3xl border border-[#065F46]/30 bg-[#ECFDF5] p-5 text-center dark:border-[#34D399]/35 dark:bg-[#0F2F25]">
          <p className="font-display text-3xl font-bold tabular-nums text-[#044E3A] dark:text-[#6EE7B7]">
            {score} / {questions.length} ({pct}%)
          </p>
          <p className="mt-1 text-xs font-medium text-[#065F46] dark:text-[#34D399]">
            {st.exams.bestScore}: {stats.bestPct}% · {st.exams.attempts}: {stats.attempts}
          </p>
        </div>
      )}

      {/* Question List */}
      <div className="space-y-3.5">
        {questions.map((q, qIdx) => {
          const picked = answers[q.id];
          return (
            <div
              key={q.id}
              className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#5A7269] dark:text-[#8BA69B]">
                <span className="text-[#065F46] dark:text-[#34D399]">
                  {qIdx + 1}. {q.subject}
                </span>
                <span>{q.year}</span>
              </div>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-[#0E1F19] dark:text-[#EDF4F0] sm:text-base">
                {q.question}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {q.options.map((opt, idx) => {
                  const isPicked = picked === idx;
                  const isCorrect = idx === q.correctIndex;
                  let style =
                    'border-[#D7E2DC] bg-[#F4F7F5] text-[#0E1F19] hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]';
                  if (!submitted && isPicked) {
                    style =
                      'border-[#065F46] bg-[#D6EFE5] text-[#044E3A] dark:border-[#34D399] dark:bg-[#143B2E] dark:text-[#6EE7B7]';
                  } else if (submitted && isCorrect) {
                    style =
                      'border-[#065F46] bg-[#ECFDF5] text-[#044E3A] dark:border-[#34D399] dark:bg-[#0F2F25] dark:text-[#6EE7B7]';
                  } else if (submitted && isPicked && !isCorrect) {
                    style =
                      'border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-500/50 dark:bg-rose-950/50 dark:text-rose-200';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelect(q.id, idx)}
                      className={`flex min-h-[44px] items-center justify-between gap-2 rounded-2xl border px-3.5 py-2 text-start text-xs font-medium transition-colors cursor-pointer sm:text-sm ${style}`}
                    >
                      <span>{opt}</span>
                      {submitted && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#065F46] dark:text-[#34D399]" />}
                      {submitted && isPicked && !isCorrect && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <p className="mt-3 rounded-xl bg-[#F4F7F5] px-3.5 py-2.5 text-xs leading-relaxed text-[#425A51] dark:bg-[#0D1A15] dark:text-[#A9C0B6]">
                  <strong>{st.exams.explanation}:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Action */}
      {!submitted && (
        <div className="sticky bottom-20 z-10 flex justify-center lg:bottom-6">
          <button
            type="button"
            onClick={handleSubmit}
            className="min-h-[48px] rounded-2xl bg-[#065F46] px-8 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#04231A] cursor-pointer"
          >
            {st.exams.submitExam} ({Object.keys(answers).filter((id) => questions.some((q) => q.id === id)).length}/{questions.length})
          </button>
        </div>
      )}
    </div>
  );
};
