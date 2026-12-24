import React, { useState } from 'react';
import { BookOpen, Check, ChevronDown, ChevronUp, Heart, Sparkles } from 'lucide-react';
import {
  ARABIC_ALPHABET,
  KIDS_SHORT_SURAHS,
  TOOLS_TEXTS,
} from '../../data/quranToolsData';
import type { Language } from '../../types';

interface KidsQuranToolProps {
  lang: Language;
}

type KidsTab = 'alphabet' | 'harakat' | 'surahs' | 'manners';

const KIDS_PROGRESS_KEY = 'mizan_kids_quran_progress';

function loadLearnedSurahs(): string[] {
  try {
    const raw = localStorage.getItem(KIDS_PROGRESS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const KidsQuranTool: React.FC<KidsQuranToolProps> = ({ lang }) => {
  const tt = TOOLS_TEXTS[lang];
  const [subTab, setSubTab] = useState<KidsTab>('alphabet');
  const [selectedLetterIdx, setSelectedLetterIdx] = useState<number>(0);
  const [activeHarakat, setActiveHarakat] = useState<'fatha' | 'kasra' | 'damma'>('fatha');
  const [expandedSurahId, setExpandedSurahId] = useState<string>(KIDS_SHORT_SURAHS[0]?.id ?? '');
  const [learnedIds, setLearnedIds] = useState<string[]>(loadLearnedSurahs);

  const selectedLetter = ARABIC_ALPHABET[selectedLetterIdx] ?? ARABIC_ALPHABET[0];

  const toggleLearned = (id: string) => {
    setLearnedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(KIDS_PROGRESS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const learnedPct = Math.round((learnedIds.length / KIDS_SHORT_SURAHS.length) * 100);

  const harakatInfo = {
    fatha: {
      ar: 'الفتحة',
      en: 'Fatha (a)',
      symbol: 'ـَ',
      descAr: 'حركة قصيرة تُكتب فوق الحرف وتُنطق بفتح الفم',
      descEn: 'Short vowel above the letter — sounds like "a"',
    },
    kasra: {
      ar: 'الكسرة',
      en: 'Kasra (i)',
      symbol: 'ـِ',
      descAr: 'حركة قصيرة تُكتب تحت الحرف وتُنطق بكسر الفم',
      descEn: 'Short vowel below the letter — sounds like "i"',
    },
    damma: {
      ar: 'الضمة',
      en: 'Damma (u)',
      symbol: 'ـُ',
      descAr: 'حركة قصيرة تُكتب فوق الحرف وتُنطق بضم الشفتين',
      descEn: 'Short vowel above the letter — sounds like "u"',
    },
  };

  const tabs: { id: KidsTab; label: string }[] = [
    { id: 'alphabet', label: tt.kids.tabAlphabet },
    { id: 'harakat', label: tt.kids.tabHarakat },
    { id: 'surahs', label: tt.kids.tabSurahs },
    { id: 'manners', label: tt.kids.tabManners },
  ];

  return (
    <div className="space-y-4">
      {/* Sub-navigation tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`min-h-[42px] shrink-0 rounded-2xl px-4 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:text-sm ${
              subTab === tab.id
                ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                : 'border border-[#D7E2DC] bg-white text-[#425A51] hover:bg-[#EBF1EE] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#A9C0B6]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Arabic Alphabet (28 Letters) */}
      {subTab === 'alphabet' && (
        <div className="space-y-4">
          {/* Selected Letter Spotlight */}
          <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B] sm:p-6">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
              <div className="flex items-center gap-5">
                <div
                  dir="rtl"
                  className="flex h-24 w-24 items-center justify-center rounded-3xl border-2 border-[#065F46]/20 bg-[#ECFDF5] font-serif text-6xl font-bold text-[#065F46] dark:border-[#34D399]/30 dark:bg-[#0F2F25] dark:text-[#34D399]"
                >
                  {selectedLetter.letter}
                </div>
                <div>
                  <p dir="rtl" className="font-serif text-3xl font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                    {selectedLetter.nameAr}
                  </p>
                  <p className="mt-1 text-base font-medium text-[#5A7269] dark:text-[#8BA69B]">
                    {selectedLetter.nameEn}
                  </p>
                </div>
              </div>

              <div className="grid w-full grid-cols-3 gap-2.5 sm:w-auto">
                {[
                  { label: 'Fatha', arLabel: 'فتحة', val: selectedLetter.fatha },
                  { label: 'Kasra', arLabel: 'كسرة', val: selectedLetter.kasra },
                  { label: 'Damma', arLabel: 'ضمة', val: selectedLetter.damma },
                ].map((h) => (
                  <div
                    key={h.label}
                    className="rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] px-4 py-3 text-center dark:border-[#223B32] dark:bg-[#0D1A15]"
                  >
                    <p dir="rtl" className="font-serif text-3xl font-bold text-[#875F10] dark:text-[#E2B857]">
                      {h.val}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-[#5A7269] dark:text-[#8BA69B]">
                      {lang === 'ar' ? h.arLabel : h.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 28 Letter Grid */}
          <div
            dir="rtl"
            className="grid grid-cols-4 gap-2.5 sm:grid-cols-7"
          >
            {ARABIC_ALPHABET.map((item, idx) => {
              const active = idx === selectedLetterIdx;
              return (
                <button
                  key={item.letter}
                  type="button"
                  onClick={() => setSelectedLetterIdx(idx)}
                  className={`flex min-h-[76px] flex-col items-center justify-center rounded-2xl border p-2 transition-all cursor-pointer ${
                    active
                      ? 'border-[#065F46] bg-[#ECFDF5] shadow-sm dark:border-[#34D399] dark:bg-[#0F2F25]'
                      : 'border-[#D7E2DC] bg-white hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#11201B]'
                  }`}
                >
                  <span className="font-serif text-3xl font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                    {item.letter}
                  </span>
                  <span className="mt-0.5 text-[10px] font-medium text-[#5A7269] dark:text-[#8BA69B]">
                    {lang === 'ar' ? item.nameAr : item.nameEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Harakat Interactive Guide */}
      {subTab === 'harakat' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {(['fatha', 'kasra', 'damma'] as const).map((h) => {
              const info = harakatInfo[h];
              const active = activeHarakat === h;
              return (
                <button
                  key={h}
                  type="button"
                  onClick={() => setActiveHarakat(h)}
                  className={`rounded-3xl border p-4 text-center transition-all cursor-pointer ${
                    active
                      ? 'border-[#065F46] bg-[#ECFDF5] dark:border-[#34D399] dark:bg-[#0F2F25]'
                      : 'border-[#D7E2DC] bg-white hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#11201B]'
                  }`}
                >
                  <p dir="rtl" className="font-serif text-4xl font-bold text-[#875F10] dark:text-[#E2B857]">
                    {info.symbol}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                    {lang === 'ar' ? info.ar : info.en}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#D7E2DC] bg-white px-5 py-4 text-center dark:border-[#223B32] dark:bg-[#11201B]">
            <p className="text-sm font-medium text-[#0E1F19] dark:text-[#EDF4F0]" dir="auto">
              {lang === 'ar' ? harakatInfo[activeHarakat].descAr : harakatInfo[activeHarakat].descEn}
            </p>
          </div>

          <div dir="rtl" className="grid grid-cols-4 gap-2.5 sm:grid-cols-7">
            {ARABIC_ALPHABET.map((item) => (
              <div
                key={item.letter}
                className="flex min-h-[72px] flex-col items-center justify-center rounded-2xl border border-[#D7E2DC] bg-white p-2 dark:border-[#223B32] dark:bg-[#11201B]"
              >
                <span className="font-serif text-3xl font-bold text-[#065F46] dark:text-[#34D399]">
                  {item[activeHarakat]}
                </span>
                <span className="mt-0.5 text-[10px] text-[#5A7269] dark:text-[#8BA69B]">
                  {lang === 'ar' ? item.nameAr : item.nameEn}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Short Surahs for Kids */}
      {subTab === 'surahs' && (
        <div className="space-y-3">
          {/* Progress Card */}
          <div className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B]">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-[#875F10] dark:text-[#E2B857]" />
                {tt.kids.tabSurahs}
              </span>
              <span className="tabular-nums text-[#065F46] dark:text-[#34D399]">
                {learnedIds.length} / {KIDS_SHORT_SURAHS.length} ({learnedPct}%)
              </span>
            </div>
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EBF1EE] dark:bg-[#182C25]">
              <div
                className="h-full rounded-full bg-[#065F46] transition-all dark:bg-[#10B981]"
                style={{ width: `${learnedPct}%` }}
              />
            </div>
          </div>

          {KIDS_SHORT_SURAHS.map((surah) => {
            const expanded = expandedSurahId === surah.id;
            const isLearned = learnedIds.includes(surah.id);
            return (
              <div
                key={surah.id}
                className={`overflow-hidden rounded-3xl border transition-colors ${
                  isLearned
                    ? 'border-[#065F46]/40 bg-[#F4FBF7] dark:border-[#34D399]/35 dark:bg-[#0E241C]'
                    : 'border-[#D7E2DC] bg-white dark:border-[#223B32] dark:bg-[#11201B]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedSurahId(expanded ? '' : surah.id)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-start cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#ECFDF5] font-display text-sm font-bold tabular-nums text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                      {surah.number}
                    </span>
                    <div>
                      <p dir="rtl" className="font-serif text-xl font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                        {surah.nameAr}
                      </p>
                      <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">
                        {surah.nameEn} · {surah.ayahs.length} {lang === 'ar' ? 'آيات' : 'ayahs'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isLearned && (
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]">
                        <Check className="h-4 w-4" />
                      </span>
                    )}
                    {expanded ? (
                      <ChevronUp className="h-5 w-5 text-[#5A7269] dark:text-[#8BA69B]" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-[#5A7269] dark:text-[#8BA69B]" />
                    )}
                  </div>
                </button>

                {expanded && (
                  <div className="border-t border-[#EBF1EE] px-5 pb-5 pt-4 dark:border-[#1C322A]">
                    <div
                      dir="rtl"
                      className="space-y-3 rounded-2xl bg-[#F4F7F5] p-4 text-center font-serif text-2xl leading-[2.2] text-[#0E1F19] dark:bg-[#0D1A15] dark:text-[#EDF4F0]"
                    >
                      {surah.ayahs.map((ayah, idx) => (
                        <p key={idx}>
                          {ayah}{' '}
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#875F10]/40 align-middle font-sans text-xs font-semibold tabular-nums text-[#875F10] dark:border-[#E2B857]/40 dark:text-[#E2B857]">
                            {idx + 1}
                          </span>
                        </p>
                      ))}
                    </div>

                    <p className="mt-3 text-center text-xs text-[#5A7269] dark:text-[#8BA69B]">
                      {surah.meaningEn}
                    </p>

                    <button
                      type="button"
                      onClick={() => toggleLearned(surah.id)}
                      className={`mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm font-semibold transition-colors cursor-pointer ${
                        isLearned
                          ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                          : 'border border-[#065F46] bg-white text-[#065F46] hover:bg-[#ECFDF5] dark:border-[#34D399] dark:bg-transparent dark:text-[#34D399]'
                      }`}
                    >
                      <Check className="h-4 w-4" />
                      {isLearned ? tt.common.memorized : tt.common.markLearned}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 4: Quran Manners (Adab) */}
      {subTab === 'manners' && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {tt.kids.manners.map((manner, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3.5 rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]">
                {idx % 2 === 0 ? <BookOpen className="h-5 w-5" /> : <Heart className="h-5 w-5" />}
              </span>
              <div className="min-w-0 flex-1">
                <p dir="rtl" className="font-serif text-lg font-bold leading-relaxed text-[#0E1F19] dark:text-[#EDF4F0]">
                  {manner.titleAr}
                </p>
                {lang !== 'ar' && (
                  <p className="mt-1 text-sm text-[#5A7269] dark:text-[#8BA69B]">
                    {manner.titleEn}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
