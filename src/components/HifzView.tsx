import React, { useEffect, useMemo, useState } from 'react';
import { Award, Check, LayoutGrid, RotateCcw, Trash2 } from 'lucide-react';
import { TOOLS_TEXTS, type ToolId } from '../data/quranToolsData';
import { getSurah, SURAHS } from '../data/surahs';
import { CALENDAR_TEXTS, formatCalendarDate, isoToAllDates } from '../lib/calendar';
import type { NoorState } from '../lib/db';
import type { TranslationDict } from '../lib/i18n';
import { createId, todayISO } from '../lib/utils';
import type { HifzLog, HifzRating, HifzType, Language } from '../types';

interface HifzViewProps {
  state: NoorState;
  lang: Language;
  t: TranslationDict;
  hijriOffset: number;
  onAddLog: (log: HifzLog) => void;
  onDeleteLog: (id: string) => void;
  onOpenTools: (tool?: ToolId) => void;
  requireUnlock: (action: () => void) => void;
  onNotify: (msg: string) => void;
}

export const HifzView: React.FC<HifzViewProps> = ({
  state,
  lang,
  t,
  hijriOffset,
  onAddLog,
  onDeleteLog,
  onOpenTools,
  requireUnlock,
  onNotify,
}) => {
  const sortedStudents = useMemo(
    () => [...state.students].sort((a, b) => a.fullName.localeCompare(b.fullName)),
    [state.students]
  );

  const [selectedStudentId, setSelectedStudentId] = useState<string>(sortedStudents[0]?.id ?? '');
  const [logType, setLogType] = useState<HifzType>('new');
  const [date, setDate] = useState(todayISO());
  const [juz, setJuz] = useState<number>(30);
  const [surahNumber, setSurahNumber] = useState<number>(78);
  const [ayahFrom, setAyahFrom] = useState<string>('1');
  const [ayahTo, setAyahTo] = useState<string>('10');
  const [pageFrom, setPageFrom] = useState<string>('');
  const [pageTo, setPageTo] = useState<string>('');
  const [rating, setRating] = useState<HifzRating>('excellent');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const [historyFilter, setHistoryFilter] = useState<'all' | HifzType>('all');

  useEffect(() => {
    if (!selectedStudentId && sortedStudents[0]) {
      setSelectedStudentId(sortedStudents[0].id);
    } else if (selectedStudentId && !sortedStudents.some((s) => s.id === selectedStudentId)) {
      setSelectedStudentId(sortedStudents[0]?.id ?? '');
    }
  }, [sortedStudents, selectedStudentId]);

  const currentSurah = getSurah(surahNumber);

  const handleSurahChange = (num: number) => {
    const info = getSurah(num);
    setSurahNumber(num);
    setJuz(info.juz);
    setAyahFrom('1');
    setAyahTo(String(Math.min(15, info.ayahs)));
    setError('');
  };

  const studentLogs = useMemo(() => {
    return state.hifzLogs
      .filter((h) => h.studentId === selectedStudentId)
      .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
  }, [state.hifzLogs, selectedStudentId]);

  const filteredLogs = useMemo(() => {
    if (historyFilter === 'all') return studentLogs;
    return studentLogs.filter((h) => h.type === historyFilter);
  }, [studentLogs, historyFilter]);

  const coveredJuz = useMemo(() => {
    const newSet = new Set<number>();
    const revSet = new Set<number>();
    studentLogs.forEach((h) => {
      if (h.type === 'new') newSet.add(h.juz);
      else revSet.add(h.juz);
    });
    return { newSet, revSet };
  }, [studentLogs]);

  const newCount = studentLogs.filter((h) => h.type === 'new').length;
  const revCount = studentLogs.filter((h) => h.type === 'revision').length;
  const distinctJuzCount = new Set([...coveredJuz.newSet, ...coveredJuz.revSet]).size;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) return;
    const from = Math.max(1, Math.min(currentSurah.ayahs, Number(ayahFrom) || 1));
    const to = Math.max(1, Math.min(currentSurah.ayahs, Number(ayahTo) || from));
    if (from > to) {
      setError(t.hifz.invalidAyahRange);
      return;
    }

    const rawPageFrom = pageFrom.trim();
    const rawPageTo = pageTo.trim();
    let parsedPageFrom: number | undefined;
    let parsedPageTo: number | undefined;
    if (rawPageFrom !== '' || rawPageTo !== '') {
      const pFrom = Math.max(1, Math.min(604, Number(rawPageFrom || rawPageTo) || 1));
      const pTo = Math.max(1, Math.min(604, Number(rawPageTo || rawPageFrom) || pFrom));
      if (pFrom > pTo) {
        setError(t.hifz.invalidPageRange);
        return;
      }
      parsedPageFrom = pFrom;
      parsedPageTo = pTo;
    }

    requireUnlock(() => {
      onAddLog({
        id: createId('hifz'),
        studentId: selectedStudentId,
        date,
        type: logType,
        juz,
        surahNumber,
        ayahFrom: from,
        ayahTo: to,
        pageFrom: parsedPageFrom,
        pageTo: parsedPageTo,
        rating,
        notes: notes.trim() || undefined,
        createdAt: new Date().toISOString(),
      });
      setPageFrom('');
      setPageTo('');
      setNotes('');
      setError('');
      onNotify(t.common.saved);
    });
  };

  const selectedStudent = sortedStudents.find((s) => s.id === selectedStudentId);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#0E1F19] dark:text-[#EDF4F0]">
            {t.hifz.title}
          </h1>
          <button
            type="button"
            onClick={() => onOpenTools()}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#ECFDF5] px-3 text-xs font-semibold text-[#065F46] transition-colors hover:bg-[#D1FAE5] dark:bg-[#0F2F25] dark:text-[#34D399] dark:hover:bg-[#164234] cursor-pointer"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>{TOOLS_TEXTS[lang].hubTitle.split('—')[0].trim()}</span>
          </button>
        </div>
        <div className="w-full sm:w-72">
          <select
            aria-label={t.hifz.selectStudent}
            value={selectedStudentId}
            onChange={(e) => {
              const nextId = e.target.value;
              setSelectedStudentId(nextId);
              const nextStudent = sortedStudents.find((s) => s.id === nextId);
              if (nextStudent) {
                const track = nextStudent.hifzGroup.toLowerCase();
                if (track.includes('muraja')) setLogType('revision');
                else if (track.includes('hifz')) setLogType('new');
              }
            }}
            className="min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-white px-3.5 text-sm font-medium text-[#0E1F19] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0]"
          >
            {sortedStudents.map((s) => (
              <option key={s.id} value={s.id}>
                {s.fullName} — {s.hifzGroup}
              </option>
            ))}
          </select>
        </div>
      </div>

      {sortedStudents.length === 0 ? (
        <div className="rounded-3xl border border-[#D7E2DC] bg-white p-10 text-center text-sm text-[#5A7269] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#8BA69B]">
          {t.common.noData}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Log Daily Progress Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B] lg:col-span-5 lg:self-start"
          >
            <div>
              <h2 className="font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                {t.hifz.logProgress}
              </h2>
              {selectedStudent && (
                <p className="mt-0.5 text-xs text-[#5A7269] dark:text-[#8BA69B]">
                  {selectedStudent.fullName} · {selectedStudent.hifzGroup}
                </p>
              )}
            </div>

            {/* New Memorization vs Revision */}
            <div className="grid grid-cols-2 gap-1 rounded-2xl bg-[#EBF1EE] p-1 dark:bg-[#182C25]">
              {(
                [
                  { id: 'new', label: t.hifz.typeNew },
                  { id: 'revision', label: t.hifz.typeRevision },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLogType(opt.id)}
                  className={`min-h-[42px] rounded-xl px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    logType === opt.id
                      ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#11201B] dark:text-[#34D399]'
                      : 'text-[#425A51] dark:text-[#A9C0B6]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                  {t.common.date}
                </span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                />
                {(() => {
                  const ct = CALENDAR_TEXTS[lang];
                  const d = isoToAllDates(date, hijriOffset);
                  return (
                    <span className="mt-1 block text-[11px] leading-snug tabular-nums text-[#5A7269] dark:text-[#8BA69B]">
                      {ct.hijriShort}: {formatCalendarDate('hijri', d.hijri, lang)} ·{' '}
                      {ct.ethiopianShort}: {formatCalendarDate('ethiopian', d.ethiopian, lang)}
                    </span>
                  );
                })()}
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                  {t.hifz.juz} (1–30)
                </span>
                <select
                  value={juz}
                  onChange={(e) => setJuz(Number(e.target.value))}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                >
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((j) => (
                    <option key={j} value={j}>
                      {t.hifz.juz} {j}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.hifz.surah}
              </span>
              <select
                value={surahNumber}
                onChange={(e) => handleSurahChange(Number(e.target.value))}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              >
                {SURAHS.map((s) => (
                  <option key={s.number} value={s.number}>
                    {s.number}. {lang === 'ar' ? `${s.arabic} (${s.name})` : `${s.name} — ${s.arabic}`} [{s.ayahs}]
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                  {t.hifz.ayahFrom}
                </span>
                <input
                  type="number"
                  min={1}
                  max={currentSurah.ayahs}
                  value={ayahFrom}
                  onChange={(e) => {
                    setAyahFrom(e.target.value);
                    setError('');
                  }}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                  {t.hifz.ayahTo} <span className="tabular-nums opacity-75">(/ {currentSurah.ayahs})</span>
                </span>
                <input
                  type="number"
                  min={1}
                  max={currentSurah.ayahs}
                  value={ayahTo}
                  onChange={(e) => {
                    setAyahTo(e.target.value);
                    setError('');
                  }}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm tabular-nums text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                  {t.hifz.pageFrom}
                </span>
                <input
                  type="number"
                  min={1}
                  max={604}
                  placeholder="1"
                  value={pageFrom}
                  onChange={(e) => {
                    setPageFrom(e.target.value);
                    setError('');
                  }}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm tabular-nums text-[#0E1F19] placeholder:text-[#5A7269]/60 dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] dark:placeholder:text-[#8BA69B]/60"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                  {t.hifz.pageTo} <span className="tabular-nums opacity-75">(/ 604)</span>
                </span>
                <input
                  type="number"
                  min={1}
                  max={604}
                  placeholder="604"
                  value={pageTo}
                  onChange={(e) => {
                    setPageTo(e.target.value);
                    setError('');
                  }}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm tabular-nums text-[#0E1F19] placeholder:text-[#5A7269]/60 dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] dark:placeholder:text-[#8BA69B]/60"
                />
              </label>
            </div>

            <div>
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.hifz.rating}
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {(
                  [
                    {
                      id: 'excellent',
                      label: t.hifz.excellent,
                      icon: Award,
                      activeCls: 'border-[#065F46] bg-[#065F46] text-white dark:border-[#10B981] dark:bg-[#10B981] dark:text-[#052017]',
                    },
                    {
                      id: 'good',
                      label: t.hifz.good,
                      icon: Check,
                      activeCls: 'border-[#925E08] bg-[#925E08] text-white dark:border-[#E2B857] dark:bg-[#E2B857] dark:text-[#211502]',
                    },
                    {
                      id: 'needs_revision',
                      label: t.hifz.needsRevision,
                      icon: RotateCcw,
                      activeCls: 'border-[#9F1239] bg-[#9F1239] text-white dark:border-[#FB7185] dark:bg-[#FB7185] dark:text-[#2A0611]',
                    },
                  ] as const
                ).map((opt) => {
                  const Icon = opt.icon;
                  const active = rating === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRating(opt.id)}
                      className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? opt.activeCls
                          : 'border-[#D7E2DC] bg-[#F4F7F5] text-[#425A51] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#A9C0B6]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="max-w-full truncate">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="block">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.common.notes}
              </span>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.hifz.notesPlaceholder}
                className="mt-1 w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 py-2.5 text-sm text-[#0E1F19] placeholder:text-[#5A7269] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] dark:placeholder:text-[#8BA69B]"
              />
            </label>

            {error && <p className="text-xs font-medium text-[#9F1239] dark:text-[#FB7185]">{error}</p>}

            <button
              type="submit"
              className="min-h-[46px] w-full rounded-xl bg-[#065F46] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#052017] dark:hover:bg-[#34D399] cursor-pointer"
            >
              {t.hifz.saveLog}
            </button>
          </form>

          {/* Right: 30-Juz Map + History */}
          <div className="space-y-5 lg:col-span-7">
            {/* Compact Stats & 30-Juz Grid */}
            <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]">
              <div className="grid grid-cols-3 gap-3 border-b border-[#EBF1EE] pb-4 dark:border-[#1C322A]">
                <div>
                  <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">{t.hifz.newEntries}</p>
                  <p className="mt-0.5 font-display text-2xl font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]">
                    {newCount}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">{t.hifz.revisionEntries}</p>
                  <p className="mt-0.5 font-display text-2xl font-semibold tabular-nums text-[#875F10] dark:text-[#E2B857]">
                    {revCount}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">{t.hifz.juzProgress}</p>
                  <p className="mt-0.5 font-display text-2xl font-semibold tabular-nums text-[#0E1F19] dark:text-[#EDF4F0]">
                    {distinctJuzCount}/30
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <div className="grid grid-cols-10 gap-1.5" dir="ltr">
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((j) => {
                    const hasNew = coveredJuz.newSet.has(j);
                    const hasRev = coveredJuz.revSet.has(j);
                    return (
                      <button
                        key={j}
                        type="button"
                        onClick={() => setJuz(j)}
                        title={`${t.hifz.juz} ${j}`}
                        className={`flex h-8 items-center justify-center rounded-lg text-[11px] font-semibold tabular-nums transition-colors cursor-pointer ${
                          hasNew
                            ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#052017]'
                            : hasRev
                              ? 'bg-[#E2B857]/30 text-[#6F4D0B] dark:bg-[#E2B857]/25 dark:text-[#F0D38A]'
                              : 'bg-[#F4F7F5] text-[#5A7269] hover:bg-[#E3ECE7] dark:bg-[#182C25] dark:text-[#8BA69B]'
                        }`}
                      >
                        {j}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* History List */}
            <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                  {t.hifz.history}
                </h2>
                <div className="inline-flex gap-1 rounded-xl bg-[#EBF1EE] p-1 dark:bg-[#182C25]">
                  {(
                    [
                      { id: 'all', label: t.hifz.filterAll },
                      { id: 'new', label: t.hifz.typeNew },
                      { id: 'revision', label: t.hifz.typeRevision },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setHistoryFilter(f.id)}
                      className={`min-h-[34px] rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        historyFilter === f.id
                          ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#11201B] dark:text-[#34D399]'
                          : 'text-[#425A51] dark:text-[#A9C0B6]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredLogs.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#5A7269] dark:text-[#8BA69B]">
                  {t.hifz.noLogs}
                </p>
              ) : (
                <div className="mt-3 divide-y divide-[#EBF1EE] dark:divide-[#1C322A]">
                  {filteredLogs.map((log) => {
                    const surah = getSurah(log.surahNumber);
                    const ratingText =
                      log.rating === 'excellent'
                        ? t.hifz.excellent
                        : log.rating === 'good'
                          ? t.hifz.good
                          : t.hifz.needsRevision;
                    const ratingColor =
                      log.rating === 'excellent'
                        ? 'text-[#065F46] dark:text-[#34D399]'
                        : log.rating === 'good'
                          ? 'text-[#875F10] dark:text-[#E2B857]'
                          : 'text-[#9F1239] dark:text-[#FB7185]';

                    return (
                      <div key={log.id} className="flex items-start justify-between gap-3 py-3.5">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                            {lang === 'ar' ? surah.arabic : `${surah.name}`} ·{' '}
                            <span className="tabular-nums font-medium" dir="ltr">
                              {t.hifz.ayahs} {log.ayahFrom}–{log.ayahTo}
                            </span>
                          </p>
                          <p className="mt-0.5 text-xs text-[#5A7269] dark:text-[#8BA69B]">
                            <span
                              className={
                                log.type === 'new'
                                  ? 'font-medium text-[#065F46] dark:text-[#34D399]'
                                  : 'font-medium text-[#875F10] dark:text-[#E2B857]'
                              }
                            >
                              {log.type === 'new' ? t.hifz.typeNew : t.hifz.typeRevision}
                            </span>
                            {' · '}
                            {t.hifz.juz} <span className="tabular-nums">{log.juz}</span>
                            {log.pageFrom !== undefined && (
                              <>
                                {' · '}
                                <span className="tabular-nums">
                                  {t.hifz.pages}{' '}
                                  {log.pageTo !== undefined && log.pageTo !== log.pageFrom
                                    ? `${log.pageFrom}–${log.pageTo}`
                                    : log.pageFrom}
                                </span>
                              </>
                            )}
                            {' · '}
                            <span className="tabular-nums">{log.date}</span>
                          </p>
                          {log.notes && (
                            <p className="mt-1 text-xs leading-relaxed text-[#425A51] dark:text-[#A9C0B6]">
                              {log.notes}
                            </p>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className={`text-xs font-semibold ${ratingColor}`}>{ratingText}</span>
                          <button
                            type="button"
                            aria-label={t.common.delete}
                            onClick={() =>
                              requireUnlock(() => {
                                onDeleteLog(log.id);
                                onNotify(t.common.deleted);
                              })
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#5A7269] transition-colors hover:bg-[#9F1239]/10 hover:text-[#9F1239] dark:text-[#8BA69B] dark:hover:text-[#FB7185] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
