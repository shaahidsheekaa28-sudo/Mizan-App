import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Shuffle,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import {
  HIFZ_TEST_PROMPTS,
  TOOLS_TEXTS,
  type HifzTestPrompt,
} from '../../data/quranToolsData';
import { SURAHS } from '../../data/surahs';
import type { Language, SurahInfo } from '../../types';

interface HifzTestToolProps {
  lang: Language;
}

type TestMode = 'prompts' | 'random';

interface RandomExam {
  surah: SurahInfo;
  startAyah: number;
  endAyah: number;
}

function pickRandomExam(juzFilter: string): RandomExam {
  const pool =
    juzFilter === 'all'
      ? SURAHS
      : SURAHS.filter((s) => s.juz === Number(juzFilter));
  const list = pool.length > 0 ? pool : SURAHS;
  const surah = list[Math.floor(Math.random() * list.length)];
  const maxStart = Math.max(1, surah.ayahs - 3);
  const startAyah = Math.floor(Math.random() * maxStart) + 1;
  const endAyah = Math.min(surah.ayahs, startAyah + 4);
  return { surah, startAyah, endAyah };
}

export const HifzTestTool: React.FC<HifzTestToolProps> = ({ lang }) => {
  const tt = TOOLS_TEXTS[lang];
  const [mode, setMode] = useState<TestMode>('prompts');
  const [juzFilter, setJuzFilter] = useState<string>('all');
  const [promptIndex, setPromptIndex] = useState<number>(0);
  const [revealed, setRevealed] = useState<boolean>(false);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [reviewCount, setReviewCount] = useState<number>(0);
  const [randomExam, setRandomExam] = useState<RandomExam>(() => pickRandomExam('all'));

  const availablePromptJuz = useMemo(
    () => Array.from(new Set(HIFZ_TEST_PROMPTS.map((p) => p.juz))).sort((a, b) => a - b),
    []
  );

  const filteredPrompts: HifzTestPrompt[] = useMemo(() => {
    if (juzFilter === 'all') return HIFZ_TEST_PROMPTS;
    return HIFZ_TEST_PROMPTS.filter((p) => p.juz === Number(juzFilter));
  }, [juzFilter]);

  const currentPrompt = filteredPrompts.length
    ? filteredPrompts[promptIndex % filteredPrompts.length]
    : null;

  const handleJuzChange = (next: string) => {
    setJuzFilter(next);
    setPromptIndex(0);
    setRevealed(false);
    setRandomExam(pickRandomExam(next));
  };

  const handleNextPrompt = () => {
    if (filteredPrompts.length === 0) return;
    setRevealed(false);
    setPromptIndex((prev) => (prev + 1) % filteredPrompts.length);
  };

  const handleRandomPrompt = () => {
    if (filteredPrompts.length <= 1) return;
    let next = promptIndex % filteredPrompts.length;
    while (next === promptIndex % filteredPrompts.length) {
      next = Math.floor(Math.random() * filteredPrompts.length);
    }
    setRevealed(false);
    setPromptIndex(next);
  };

  const handleGrade = (isCorrect: boolean) => {
    if (isCorrect) setCorrectCount((c) => c + 1);
    else setReviewCount((r) => r + 1);

    if (mode === 'prompts') {
      handleNextPrompt();
    } else {
      setRandomExam(pickRandomExam(juzFilter));
    }
  };

  const handleResetScores = () => {
    setCorrectCount(0);
    setReviewCount(0);
    setRevealed(false);
    setPromptIndex(0);
    setRandomExam(pickRandomExam(juzFilter));
  };

  const modeLabels = {
    prompts: lang === 'ar' ? 'أكمل الآية' : lang === 'om' ? 'Aayata itti fufi' : lang === 'am' ? 'አያውን ጨርስ' : 'Complete Ayah',
    random: lang === 'ar' ? 'توليد سؤال عشوائي' : lang === 'om' ? 'Qormaata tasaa' : lang === 'am' ? 'የዘፈቀደ ፈተና' : 'Random Exam',
  };

  const juzOptions = mode === 'prompts' ? availablePromptJuz : Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="space-y-4">
      {/* Mode + Juz Filter Bar */}
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex rounded-2xl bg-[#EBF1EE] p-1 dark:bg-[#182C25]">
            {(['prompts', 'random'] as TestMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setRevealed(false);
                  if (m === 'prompts' && juzFilter !== 'all' && !availablePromptJuz.includes(Number(juzFilter))) {
                    setJuzFilter('all');
                  }
                  setPromptIndex(0);
                }}
                className={`min-h-[40px] rounded-xl px-3.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                  mode === m
                    ? 'bg-white text-[#065F46] shadow-sm dark:bg-[#11201B] dark:text-[#34D399]'
                    : 'text-[#425A51] hover:text-[#0E1F19] dark:text-[#A9C0B6] dark:hover:text-[#EDF4F0]'
                }`}
              >
                {modeLabels[m]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label={tt.common.allJuz}
              value={juzFilter}
              onChange={(e) => handleJuzChange(e.target.value)}
              className="min-h-[42px] rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm font-medium text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            >
              <option value="all">{tt.common.allJuz}</option>
              {juzOptions.map((j) => (
                <option key={j} value={String(j)}>
                  {lang === 'ar' ? `الجزء ${j}` : `Juz ${j}`}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleResetScores}
              title={tt.common.reset}
              aria-label={tt.common.reset}
              className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] text-[#425A51] hover:bg-[#E3ECE7] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#A9C0B6] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Live Session Counters */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="flex items-center justify-between rounded-2xl bg-[#ECFDF5] px-4 py-3 dark:bg-[#0F2F25]">
            <span className="flex items-center gap-2 text-xs font-medium text-[#065F46] dark:text-[#34D399]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {tt.common.correct}
            </span>
            <span className="font-display text-xl font-bold tabular-nums text-[#044E3A] dark:text-[#6EE7B7]">
              {correctCount}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-[#FEF3C7]/70 px-4 py-3 dark:bg-[#3A2B0E]/60">
            <span className="flex items-center gap-2 text-xs font-medium text-[#875F10] dark:text-[#E2B857]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {tt.common.needsReview}
            </span>
            <span className="font-display text-xl font-bold tabular-nums text-[#785109] dark:text-[#FCD34D]">
              {reviewCount}
            </span>
          </div>
        </div>
      </div>

      {/* Mode 1: Recall Prompts */}
      {mode === 'prompts' && currentPrompt && (
        <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A7269] dark:text-[#8BA69B]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#065F46] dark:text-[#34D399]">
              <BookOpen className="h-3.5 w-3.5" />
              <span dir="rtl">{currentPrompt.surahAr}</span>
              <span>· {currentPrompt.surahEn}</span>
            </span>
            <span className="tabular-nums">
              Juz {currentPrompt.juz} · {currentPrompt.ayahRange} · {(promptIndex % filteredPrompts.length) + 1}/{filteredPrompts.length}
            </span>
          </div>

          {/* Prompt Ayah */}
          <div
            dir="rtl"
            className="mt-4 rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] px-5 py-7 text-center font-serif text-2xl leading-[2.2] text-[#0E1F19] dark:border-[#223B32] dark:bg-[#0D1A15] dark:text-[#EDF4F0] sm:text-3xl"
          >
            ﴿ {currentPrompt.promptAyah} ... ﴾
          </div>

          {/* Continuation Block */}
          {revealed && (
            <div
              dir="rtl"
              className="mt-3 rounded-2xl border border-[#065F46]/30 bg-[#ECFDF5] px-5 py-5 text-center font-serif text-xl leading-[2.1] text-[#044E3A] dark:border-[#34D399]/30 dark:bg-[#0F2F25] dark:text-[#A7F3D0] sm:text-2xl animate-fade-in"
            >
              {currentPrompt.continuation}
            </div>
          )}

          {/* Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => setRevealed((r) => !r)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#065F46] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#04231A] dark:hover:bg-[#34D399] cursor-pointer"
            >
              {revealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              <span>{revealed ? tt.common.hideAnswer : tt.common.revealAnswer}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRandomPrompt}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm font-medium text-[#0E1F19] hover:bg-[#E3ECE7] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] cursor-pointer"
              >
                <Shuffle className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" />
                <span className="hidden sm:inline">{tt.common.randomQuestion}</span>
              </button>
              <button
                type="button"
                onClick={handleNextPrompt}
                className="inline-flex min-h-[44px] items-center rounded-2xl border border-[#D7E2DC] bg-white px-4 text-sm font-medium text-[#0E1F19] hover:bg-[#F4F7F5] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] cursor-pointer"
              >
                {tt.common.next}
              </button>
            </div>
          </div>

          {/* Grading Buttons */}
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#EBF1EE] pt-4 dark:border-[#1C322A]">
            <button
              type="button"
              onClick={() => handleGrade(true)}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#ECFDF5] px-4 text-sm font-semibold text-[#065F46] transition-colors hover:bg-[#D1FAE5] dark:bg-[#0F2F25] dark:text-[#34D399] dark:hover:bg-[#164234] cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              {tt.common.correct}
            </button>
            <button
              type="button"
              onClick={() => handleGrade(false)}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#FEF3C7] px-4 text-sm font-semibold text-[#875F10] transition-colors hover:bg-[#FDE68A] dark:bg-[#3A2B0E] dark:text-[#E2B857] dark:hover:bg-[#4D3A13] cursor-pointer"
            >
              <AlertCircle className="h-4 w-4" />
              {tt.common.needsReview}
            </button>
          </div>
        </div>
      )}

      {/* Mode 2: Random Oral Exam Generator */}
      {mode === 'random' && (
        <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 text-center dark:border-[#223B32] dark:bg-[#11201B] sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#875F10] dark:text-[#E2B857]">
            {lang === 'ar' ? 'سورة رقم' : 'Surah'} #{randomExam.surah.number} · Juz {randomExam.surah.juz}
          </p>
          <h3
            dir="rtl"
            className="mt-2 font-serif text-4xl font-bold text-[#0E1F19] dark:text-[#EDF4F0]"
          >
            سورة {randomExam.surah.arabic}
          </h3>
          <p className="mt-1 text-base font-medium text-[#5A7269] dark:text-[#8BA69B]">
            {randomExam.surah.name}
          </p>

          <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] px-6 py-5 dark:border-[#223B32] dark:bg-[#0D1A15]">
            <p className="text-xs font-medium text-[#5A7269] dark:text-[#8BA69B]">
              {lang === 'ar'
                ? 'ابدأ التسميع من الآية إلى الآية'
                : lang === 'om'
                  ? 'Aayata jalqabaa hanga dhumaatti qara’i'
                  : lang === 'am'
                    ? 'ከዚህ አያ ጀምሮ ያንብቡ'
                    : 'Recite starting from Ayah range'}
            </p>
            <p className="mt-2 font-display text-4xl font-bold tabular-nums text-[#065F46] dark:text-[#34D399]">
              {randomExam.startAyah} — {randomExam.endAyah}
            </p>
            <p className="mt-1 text-xs tabular-nums text-[#5A7269] dark:text-[#8BA69B]">
              / {randomExam.surah.ayahs}
            </p>
          </div>

          <div className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setRandomExam(pickRandomExam(juzFilter))}
              className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#065F46] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#04231A] dark:hover:bg-[#34D399] cursor-pointer"
            >
              <Shuffle className="h-4 w-4" />
              {tt.common.randomQuestion}
            </button>
          </div>

          <div className="mx-auto mt-4 grid max-w-md grid-cols-2 gap-3 border-t border-[#EBF1EE] pt-4 dark:border-[#1C322A]">
            <button
              type="button"
              onClick={() => handleGrade(true)}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#ECFDF5] px-4 text-sm font-semibold text-[#065F46] hover:bg-[#D1FAE5] dark:bg-[#0F2F25] dark:text-[#34D399] cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              {tt.common.correct}
            </button>
            <button
              type="button"
              onClick={() => handleGrade(false)}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#FEF3C7] px-4 text-sm font-semibold text-[#875F10] hover:bg-[#FDE68A] dark:bg-[#3A2B0E] dark:text-[#E2B857] cursor-pointer"
            >
              <AlertCircle className="h-4 w-4" />
              {tt.common.needsReview}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
