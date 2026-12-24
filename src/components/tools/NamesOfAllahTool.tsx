import React, { useMemo, useState } from 'react';
import { Check, LayoutGrid, List, RotateCcw, Search } from 'lucide-react';
import { NAMES_OF_ALLAH, TOOLS_TEXTS } from '../../data/quranToolsData';
import type { Language } from '../../types';

interface NamesOfAllahToolProps {
  lang: Language;
}

const NAMES_MEMORIZED_KEY = 'mizan_names99_memorized';

function loadMemorized(): number[] {
  try {
    const raw = localStorage.getItem(NAMES_MEMORIZED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

export const NamesOfAllahTool: React.FC<NamesOfAllahToolProps> = ({ lang }) => {
  const tt = TOOLS_TEXTS[lang];
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [onlyMemorized, setOnlyMemorized] = useState(false);
  const [memorized, setMemorized] = useState<number[]>(loadMemorized);

  const toggleMemorized = (num: number) => {
    setMemorized((prev) => {
      const next = prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num];
      try {
        localStorage.setItem(NAMES_MEMORIZED_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const resetMemorized = () => {
    setMemorized([]);
    try {
      localStorage.removeItem(NAMES_MEMORIZED_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const memorizedSet = useMemo(() => new Set(memorized), [memorized]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NAMES_OF_ALLAH.filter((item) => {
      if (onlyMemorized && !memorizedSet.has(item.number)) return false;
      if (!q) return true;
      return (
        String(item.number) === q ||
        item.arabic.includes(query.trim()) ||
        item.meaningAr.includes(query.trim()) ||
        item.translit.toLowerCase().includes(q) ||
        item.meaningEn.toLowerCase().includes(q)
      );
    });
  }, [query, onlyMemorized, memorizedSet]);

  const progressPct = Math.round((memorized.length / NAMES_OF_ALLAH.length) * 100);

  return (
    <div className="space-y-4">
      {/* Progress & Controls Card */}
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
          <span>
            {tt.names.memorizedCount}:{' '}
            <span className="tabular-nums text-[#065F46] dark:text-[#34D399]">
              {memorized.length} / {NAMES_OF_ALLAH.length}
            </span>
          </span>
          <span className="tabular-nums text-[#5A7269] dark:text-[#8BA69B]">{progressPct}%</span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#EBF1EE] dark:bg-[#182C25]">
          <div
            className="h-full rounded-full bg-[#065F46] transition-all dark:bg-[#10B981]"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A7269] dark:text-[#8BA69B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tt.common.search}
              className="min-h-[44px] w-full rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] ps-10 pe-4 text-sm text-[#0E1F19] placeholder:text-[#789087] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyMemorized((v) => !v)}
              className={`min-h-[44px] rounded-2xl border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                onlyMemorized
                  ? 'border-[#065F46] bg-[#ECFDF5] text-[#065F46] dark:border-[#34D399] dark:bg-[#0F2F25] dark:text-[#34D399]'
                  : 'border-[#D7E2DC] bg-[#F4F7F5] text-[#425A51] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#A9C0B6]'
              }`}
            >
              {tt.common.memorized} ({memorized.length})
            </button>

            <div className="inline-flex rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] p-1 dark:border-[#223B32] dark:bg-[#182C25]">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label={tt.names.gridView}
                title={tt.names.gridView}
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#065F46] shadow-sm dark:bg-[#11201B] dark:text-[#34D399]'
                    : 'text-[#5A7269] dark:text-[#8BA69B]'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label={tt.names.listView}
                title={tt.names.listView}
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-white text-[#065F46] shadow-sm dark:bg-[#11201B] dark:text-[#34D399]'
                    : 'text-[#5A7269] dark:text-[#8BA69B]'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>

            {memorized.length > 0 && (
              <button
                type="button"
                onClick={resetMemorized}
                aria-label={tt.common.reset}
                title={tt.common.reset}
                className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] text-[#425A51] hover:bg-[#E3ECE7] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#A9C0B6] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#D7E2DC] bg-white py-12 text-center text-sm text-[#5A7269] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#8BA69B]">
          —
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item) => {
            const done = memorizedSet.has(item.number);
            return (
              <button
                key={item.number}
                type="button"
                onClick={() => toggleMemorized(item.number)}
                className={`group relative flex flex-col items-center rounded-3xl border p-4 text-center transition-all cursor-pointer ${
                  done
                    ? 'border-[#065F46]/45 bg-[#ECFDF5] dark:border-[#34D399]/40 dark:bg-[#0F2F25]'
                    : 'border-[#D7E2DC] bg-white hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#11201B]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FEF3C7] font-display text-xs font-bold tabular-nums text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]">
                    {item.number}
                  </span>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
                      done
                        ? 'border-[#065F46] bg-[#065F46] text-white dark:border-[#10B981] dark:bg-[#10B981] dark:text-[#04231A]'
                        : 'border-[#CBD8D1] text-transparent dark:border-[#2B4A3E]'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p
                  dir="rtl"
                  className="mt-3 font-serif text-3xl font-bold text-[#0E1F19] dark:text-[#EDF4F0]"
                >
                  {item.arabic}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
                  {item.translit}
                </p>
                <p
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  className="mt-1 text-xs leading-snug text-[#5A7269] dark:text-[#8BA69B]"
                >
                  {lang === 'ar' ? item.meaningAr : item.meaningEn}
                </p>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="divide-y divide-[#EBF1EE] overflow-hidden rounded-3xl border border-[#D7E2DC] bg-white dark:divide-[#1C322A] dark:border-[#223B32] dark:bg-[#11201B]">
          {filtered.map((item) => {
            const done = memorizedSet.has(item.number);
            return (
              <button
                key={item.number}
                type="button"
                onClick={() => toggleMemorized(item.number)}
                className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-start transition-colors cursor-pointer ${
                  done
                    ? 'bg-[#ECFDF5]/80 dark:bg-[#0F2F25]/70'
                    : 'hover:bg-[#F4F7F5] dark:hover:bg-[#182C25]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] font-display text-xs font-bold tabular-nums text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]">
                    {item.number}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span dir="rtl" className="font-serif text-2xl font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                        {item.arabic}
                      </span>
                      <span className="text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
                        {item.translit}
                      </span>
                    </div>
                    <p
                      dir={lang === 'ar' ? 'rtl' : 'ltr'}
                      className="mt-0.5 text-xs text-[#5A7269] dark:text-[#8BA69B]"
                    >
                      {lang === 'ar' ? item.meaningAr : `${item.meaningEn} · ${item.meaningAr}`}
                    </p>
                  </div>
                </div>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    done
                      ? 'border-[#065F46] bg-[#065F46] text-white dark:border-[#10B981] dark:bg-[#10B981] dark:text-[#04231A]'
                      : 'border-[#CBD8D1] text-transparent dark:border-[#2B4A3E]'
                  }`}
                >
                  <Check className="h-4 w-4" />
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
