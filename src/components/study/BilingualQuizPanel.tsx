import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  downloadJsonFile,
  guideSlug,
  type BilingualQuizDataset,
  type BilingualText,
  type QuizOptionKey,
} from '../../data/bilingualGuides';

type DisplayLang = 'both' | 'en' | 'om';

interface BilingualQuizPanelProps {
  quiz: BilingualQuizDataset;
  displayLang: DisplayLang;
  onNotify?: (type: 'ok' | 'err', text: string) => void;
}

const OPTION_KEYS: QuizOptionKey[] = ['A', 'B', 'C', 'D'];

const BiText: React.FC<{ text: BilingualText; mode: DisplayLang; className?: string }> = ({
  text,
  mode,
  className = '',
}) => (
  <div className={`space-y-1 ${className}`}>
    {(mode === 'both' || mode === 'en') && (
      <p dir="ltr" className="text-[13px] leading-relaxed text-[#183028] dark:text-[#DCEBE4]">
        {mode === 'both' && (
          <span className="me-1.5 inline-block rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-bold text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
            EN
          </span>
        )}
        {text.en}
      </p>
    )}
    {(mode === 'both' || mode === 'om') && (
      <p dir="ltr" className="text-[13px] leading-relaxed text-[#425A51] dark:text-[#A9C0B6]">
        {mode === 'both' && (
          <span className="me-1.5 inline-block rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-bold text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]">
            OM
          </span>
        )}
        {text.om}
      </p>
    )}
  </div>
);

export const BilingualQuizPanel: React.FC<BilingualQuizPanelProps> = ({
  quiz,
  displayLang,
  onNotify,
}) => {
  const [difficulty, setDifficulty] = useState<string>('all');
  const [answers, setAnswers] = useState<Record<string, QuizOptionKey>>({});

  const filtered = useMemo(
    () =>
      difficulty === 'all'
        ? quiz.questions
        : quiz.questions.filter((q) => q.difficulty === difficulty),
    [quiz, difficulty]
  );

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of quiz.questions) {
      const picked = answers[q.id];
      if (picked) {
        answered++;
        if (picked === q.correct_answer) correct++;
      }
    }
    return { answered, correct, total: quiz.questions.length };
  }, [quiz, answers]);

  const filename = `${guideSlug(quiz)}_mcq_quiz_bilingual.json`;

  const handleDownload = () => {
    downloadJsonFile(quiz, filename);
    onNotify?.('ok', `Downloaded ${filename}`);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#065F46] dark:text-[#34D399]">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Bilingual MCQ Practice</span>
            </div>
            <h3 className="mt-1 font-display text-base font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
              Unit {quiz.unit.number} Quiz ({stats.correct}/{stats.total} Correct)
            </h3>
            <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">
              Answered {stats.answered} of {stats.total} questions. Click any choice for instant bilingual feedback.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-xs font-semibold text-[#0E1F19] hover:bg-[#E7EFEA] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Quiz
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#065F46] px-3.5 text-xs font-semibold text-white hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#04231A] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download .json
            </button>
          </div>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E6EEE9] dark:bg-[#182C25]">
          <div
            className="h-full rounded-full bg-[#065F46] transition-all dark:bg-[#10B981]"
            style={{ width: `${stats.total ? Math.round((stats.answered / stats.total) * 100) : 0}%` }}
          />
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          {['all', 'easy', 'medium', 'hard'].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDifficulty(d)}
              className={`min-h-[32px] rounded-xl px-3 text-xs font-semibold capitalize cursor-pointer ${
                difficulty === d
                  ? 'bg-[#FEF3C7] text-[#875F10] ring-1 ring-[#D97706]/35 dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                  : 'bg-[#F4F7F5] text-[#425A51] dark:bg-[#182C25] dark:text-[#A9C0B6]'
              }`}
            >
              {d === 'all' ? `All (${quiz.questions.length})` : d}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3.5">
        {filtered.map((q, idx) => {
          const picked = answers[q.id];
          const isAnswered = Boolean(picked);
          const isCorrect = picked === q.correct_answer;

          return (
            <article
              key={q.id}
              className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="rounded-lg bg-[#065F46] px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-[#10B981] dark:text-[#04231A]">
                    Q{idx + 1}
                  </span>
                  <span className="rounded-lg bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-semibold text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                    Sec {q.section}
                  </span>
                  <span className="rounded-lg bg-[#F4F7F5] px-2 py-0.5 text-[11px] font-semibold capitalize text-[#5A7269] dark:bg-[#182C25] dark:text-[#8BA69B]">
                    {q.difficulty}
                  </span>
                </div>
                {isAnswered && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${
                      isCorrect
                        ? 'text-[#065F46] dark:text-[#34D399]'
                        : 'text-red-700 dark:text-red-300'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" /> Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" /> Answer: {q.correct_answer}
                      </>
                    )}
                  </span>
                )}
              </div>

              <BiText text={q.question} mode={displayLang} className="mt-3 font-medium" />

              <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {OPTION_KEYS.map((key) => {
                  const opt = q.options[key];
                  const isPicked = picked === key;
                  const isRight = q.correct_answer === key;

                  let cls =
                    'border-[#D7E2DC] bg-[#F8FBF9] hover:border-[#065F46]/50 hover:bg-[#ECFDF5]/60 dark:border-[#223B32] dark:bg-[#0D1A15] dark:hover:border-[#34D399]/50';
                  if (isAnswered) {
                    if (isRight) {
                      cls =
                        'border-[#065F46] bg-[#ECFDF5] dark:border-[#34D399] dark:bg-[#0F2F25]';
                    } else if (isPicked) {
                      cls =
                        'border-red-500 bg-red-50 dark:border-red-400 dark:bg-red-950/40';
                    } else {
                      cls =
                        'border-[#E6EEE9] bg-[#F8FBF9] opacity-65 dark:border-[#1A2F27] dark:bg-[#0D1A15]';
                    }
                  }

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: key }))}
                      className={`flex items-start gap-2.5 rounded-2xl border p-3 text-start transition-colors cursor-pointer ${cls}`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          isAnswered && isRight
                            ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                            : isAnswered && isPicked
                            ? 'bg-red-600 text-white'
                            : 'bg-white text-[#425A51] ring-1 ring-[#D7E2DC] dark:bg-[#11201B] dark:text-[#A9C0B6] dark:ring-[#223B32]'
                        }`}
                      >
                        {key}
                      </span>
                      <BiText text={opt} mode={displayLang} className="flex-1" />
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-3.5 rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] p-3.5 dark:border-[#223B32] dark:bg-[#0A1411]">
                  <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#065F46] dark:text-[#34D399]">
                    Explanation
                  </p>
                  <BiText text={q.explanation} mode={displayLang} />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
