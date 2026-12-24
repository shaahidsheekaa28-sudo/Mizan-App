import React, { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QURAN_QUIZ_QUESTIONS, TOOLS_TEXTS } from '../../data/quranToolsData';
import type { Language } from '../../types';

const BEST_SCORE_KEY = 'mizan_quran_quiz_best';

function getBestScore(): number {
  try {
    return Number(localStorage.getItem(BEST_SCORE_KEY) || 0) || 0;
  } catch {
    return 0;
  }
}

interface QuranQuizToolProps {
  lang: Language;
}

export const QuranQuizTool: React.FC<QuranQuizToolProps> = ({ lang }) => {
  const tt = TOOLS_TEXTS[lang];
  const isArabic = lang === 'ar';

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [bestScore, setBestScore] = useState<number>(getBestScore);

  const total = QURAN_QUIZ_QUESTIONS.length;
  const current = QURAN_QUIZ_QUESTIONS[index];

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= total) {
      const finalScore = score;
      if (finalScore > bestScore) {
        setBestScore(finalScore);
        try {
          localStorage.setItem(BEST_SCORE_KEY, String(finalScore));
        } catch {
          // ignore
        }
      }
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / total) * 100);
    return (
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-8 text-center dark:border-[#223B32] dark:bg-[#11201B]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D6EFE5] text-[#065F46] dark:bg-[#143B2E] dark:text-[#34D399]">
          <Award className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
          {score} / {total} ({pct}%)
        </h3>
        <p className="mt-1 text-sm text-[#5A7269] dark:text-[#8BA69B]">
          {tt.common.bestScore}: <span className="font-semibold tabular-nums">{bestScore} / {total}</span>
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#065F46] px-6 text-sm font-semibold text-white dark:bg-[#10B981] dark:text-[#052017] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{tt.common.tryAgain}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tabular-nums text-[#5A7269] dark:text-[#8BA69B]">
        <span>
          {index + 1} / {total}
        </span>
        <span className="text-[#065F46] dark:text-[#34D399]">
          {tt.common.score}: {score} · {tt.common.bestScore}: {bestScore}
        </span>
      </div>

      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]">
        <p dir="rtl" className="font-display text-lg font-semibold leading-relaxed text-[#0E1F19] dark:text-[#EDF4F0]">
          {current.questionAr}
        </p>
        {!isArabic && (
          <p className="mt-1 text-sm text-[#5A7269] dark:text-[#8BA69B]">
            {current.questionEn}
          </p>
        )}

        <div className="mt-4 space-y-2.5">
          {current.options.map((opt, optIdx) => {
            const isCorrect = optIdx === current.correctIndex;
            const isPicked = selected === optIdx;
            let cls =
              'border-[#D7E2DC] bg-[#F4F7F5] text-[#0E1F19] hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]';
            if (selected !== null) {
              if (isCorrect) {
                cls =
                  'border-[#065F46] bg-[#D6EFE5] text-[#044E3A] dark:border-[#34D399] dark:bg-[#143B2E] dark:text-[#34D399]';
              } else if (isPicked) {
                cls =
                  'border-[#9F1239] bg-[#9F1239]/10 text-[#9F1239] dark:border-[#FB7185] dark:text-[#FB7185]';
              } else {
                cls =
                  'border-[#D7E2DC] bg-[#F4F7F5] text-[#5A7269] opacity-65 dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#8BA69B]';
              }
            }

            return (
              <button
                key={opt.ar}
                type="button"
                onClick={() => handleSelect(optIdx)}
                disabled={selected !== null}
                className={`flex min-h-[50px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-start text-sm font-medium transition-colors cursor-pointer ${cls}`}
              >
                <span className="flex flex-col">
                  <span dir="rtl">{opt.ar}</span>
                  {!isArabic && <span className="text-xs opacity-80">{opt.en}</span>}
                </span>
                {selected !== null && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0" />}
                {selected !== null && isPicked && !isCorrect && <XCircle className="h-5 w-5 shrink-0" />}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-4 rounded-2xl bg-[#F4F7F5] p-3.5 text-xs leading-relaxed dark:bg-[#182C25]">
            <p dir="rtl" className="font-medium text-[#0E1F19] dark:text-[#EDF4F0]">
              {current.noteAr}
            </p>
            {!isArabic && <p className="mt-0.5 text-[#5A7269] dark:text-[#8BA69B]">{current.noteEn}</p>}
            <button
              type="button"
              onClick={handleNext}
              className="mt-3 min-h-[42px] w-full rounded-xl bg-[#065F46] px-4 text-sm font-semibold text-white dark:bg-[#10B981] dark:text-[#052017] cursor-pointer"
            >
              {tt.common.next}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
