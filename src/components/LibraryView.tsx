import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { getLibraryFile, type NoorState } from '../lib/db';
import { getSubjectLabel, type TranslationDict } from '../lib/i18n';
import { createId, formatBytes, todayISO } from '../lib/utils';
import {
  GRADES,
  SUBJECT_IDS,
  type GradeLevel,
  type LibraryCategory,
  type LibraryResource,
  type PracticeQuestionItem,
  type SubjectId,
} from '../types';
import { ModalSheet } from './ModalSheet';
import { PdfReaderModal } from './PdfReaderModal';

interface LibraryViewProps {
  state: NoorState;
  t: TranslationDict;
  onAddResource: (resource: LibraryResource, fileBlob?: Blob) => Promise<void>;
  onRenameResource: (id: string, newTitle: string) => void;
  onDeleteResource: (id: string) => Promise<void>;
  requireUnlock: (action: () => void) => void;
  onNotify: (msg: string) => void;
}

import LIBRARY_IMG from '../assets/images/library_study_banner_1797609468322.jpg';

export const LibraryView: React.FC<LibraryViewProps> = ({
  state,
  t,
  onAddResource,
  onRenameResource,
  onDeleteResource,
  requireUnlock,
  onNotify,
}) => {
  const [bannerError, setBannerError] = useState(false);
  const [category, setCategory] = useState<LibraryCategory>('textbook');
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState<string>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');

  // Add modal state
  const [addMode, setAddMode] = useState<'pdf' | 'text' | 'qa' | null>(null);
  const [title, setTitle] = useState('');
  const [grade, setGrade] = useState<GradeLevel>(7);
  const [subject, setSubject] = useState<SubjectId>('mathematics');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [summaryText, setSummaryText] = useState('');
  const [qaDrafts, setQaDrafts] = useState<PracticeQuestionItem[]>([
    { id: createId('q'), question: '', answer: '' },
  ]);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  // Rename state
  const [renaming, setRenaming] = useState<LibraryResource | null>(null);
  const [renameText, setRenameText] = useState('');

  // Readers
  const [pdfViewer, setPdfViewer] = useState<{
    open: boolean;
    title: string;
    fileName: string;
    blob: Blob | null;
    missing: boolean;
  }>({ open: false, title: '', fileName: '', blob: null, missing: false });

  const [readingNote, setReadingNote] = useState<LibraryResource | null>(null);
  const [practicing, setPracticing] = useState<LibraryResource | null>(null);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());

  const countsByCat = useMemo(() => {
    return {
      textbook: state.resources.filter((r) => r.category === 'textbook').length,
      summary: state.resources.filter((r) => r.category === 'summary').length,
      question: state.resources.filter((r) => r.category === 'question').length,
    };
  }, [state.resources]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.resources
      .filter((r) => r.category === category)
      .filter((r) => gradeFilter === 'all' || String(r.grade) === gradeFilter)
      .filter((r) => subjectFilter === 'all' || r.subject === subjectFilter)
      .filter((r) => {
        if (!q) return true;
        return (
          r.title.toLowerCase().includes(q) ||
          getSubjectLabel(t, r.subject).toLowerCase().includes(q) ||
          (r.textContent?.toLowerCase().includes(q) ?? false)
        );
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [state.resources, category, gradeFilter, subjectFilter, search, t]);

  const openAdd = (mode: 'pdf' | 'text' | 'qa') => {
    requireUnlock(() => {
      setAddMode(mode);
      setTitle('');
      setGrade(gradeFilter !== 'all' ? (Number(gradeFilter) as GradeLevel) : 7);
      setSubject(subjectFilter !== 'all' ? (subjectFilter as SubjectId) : 'mathematics');
      setPdfFile(null);
      setSummaryText('');
      setQaDrafts([{ id: createId('q'), question: '', answer: '' }]);
      setFormError('');
    });
  };

  const handleSaveResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addMode) return;
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    const today = todayISO();
    setSaving(true);
    setFormError('');
    try {
      if (addMode === 'pdf') {
        if (!pdfFile) {
          setFormError(t.library.pdfOnlyError);
          setSaving(false);
          return;
        }
        const res: LibraryResource = {
          id: createId('res'),
          category,
          title: cleanTitle,
          grade,
          subject,
          kind: 'pdf',
          fileName: pdfFile.name,
          fileSize: pdfFile.size,
          createdAt: today,
          updatedAt: today,
        };
        await onAddResource(res, pdfFile);
      } else if (addMode === 'text') {
        if (!summaryText.trim()) {
          setSaving(false);
          return;
        }
        const res: LibraryResource = {
          id: createId('res'),
          category: 'summary',
          title: cleanTitle,
          grade,
          subject,
          kind: 'text',
          textContent: summaryText.trim(),
          createdAt: today,
          updatedAt: today,
        };
        await onAddResource(res);
      } else {
        const validQa = qaDrafts
          .map((item) => ({
            id: item.id,
            question: item.question.trim(),
            answer: item.answer.trim(),
          }))
          .filter((item) => item.question.length > 0);
        if (validQa.length === 0) {
          setSaving(false);
          return;
        }
        const res: LibraryResource = {
          id: createId('res'),
          category: 'question',
          title: cleanTitle,
          grade,
          subject,
          kind: 'qa',
          questions: validQa,
          createdAt: today,
          updatedAt: today,
        };
        await onAddResource(res);
      }
      setAddMode(null);
      onNotify(t.common.saved);
    } finally {
      setSaving(false);
    }
  };

  const handleOpenResource = async (res: LibraryResource) => {
    if (res.kind === 'pdf') {
      const blob = await getLibraryFile(res.id);
      setPdfViewer({
        open: true,
        title: res.title,
        fileName: res.fileName || `${res.title}.pdf`,
        blob,
        missing: !blob,
      });
    } else if (res.kind === 'text') {
      setReadingNote(res);
    } else {
      setRevealedIds(new Set());
      setCheckedIds(new Set());
      setPracticing(res);
    }
  };

  const handleRenameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!renaming || !renameText.trim()) return;
    onRenameResource(renaming.id, renameText.trim());
    setRenaming(null);
    onNotify(t.common.updated);
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-5">
      {/* Compact Editorial Library Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#04392B] text-white">
        {!bannerError && (
          <img
            src={LIBRARY_IMG}
            alt={t.library.title}
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#03291F]/95 via-[#04392B]/80 to-[#04392B]/35 rtl:bg-gradient-to-l"
          aria-hidden="true"
        />
        <div className="relative flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-end sm:p-7">
          <div>
            <p className="text-xs font-medium text-[#F0D38A]">{t.library.studentFreeAccess}</p>
            <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight text-balance">
              {t.library.title}
            </h1>
            <p className="mt-1 max-w-xl text-sm text-white/85">{t.library.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => openAdd('pdf')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#E2B857] px-4 text-xs font-semibold text-[#13261F] transition-colors hover:bg-[#ECC974] whitespace-nowrap sm:text-sm cursor-pointer"
            >
              <Upload className="h-4 w-4 shrink-0" />
              <span>{t.library.uploadPdf}</span>
            </button>
            {category === 'summary' && (
              <button
                type="button"
                onClick={() => openAdd('text')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-4 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/25 whitespace-nowrap sm:text-sm cursor-pointer"
              >
                <Plus className="h-4 w-4 shrink-0" />
                <span>{t.library.addSummaryNote}</span>
              </button>
            )}
            {category === 'question' && (
              <button
                type="button"
                onClick={() => openAdd('qa')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-4 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/25 whitespace-nowrap sm:text-sm cursor-pointer"
              >
                <Plus className="h-4 w-4 shrink-0" />
                <span>{t.library.addQuestionSet}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 3 Dedicated Sub-tabs */}
      <div className="grid grid-cols-3 gap-1 rounded-2xl bg-[#EBF1EE] p-1 dark:bg-[#182C25] sm:inline-grid sm:w-auto">
        {(
          [
            { id: 'textbook', label: t.library.tabTextbooks, count: countsByCat.textbook },
            { id: 'summary', label: t.library.tabSummaries, count: countsByCat.summary },
            { id: 'question', label: t.library.tabQuestions, count: countsByCat.question },
          ] as { id: LibraryCategory; label: string; count: number }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCategory(tab.id)}
            className={`min-h-[42px] rounded-xl px-3 text-xs font-semibold transition-colors whitespace-nowrap sm:px-5 sm:text-sm cursor-pointer ${
              category === tab.id
                ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#11201B] dark:text-[#34D399]'
                : 'text-[#425A51] dark:text-[#A9C0B6]'
            }`}
          >
            <span className="truncate">{tab.label}</span>
            <span className="ms-1.5 tabular-nums opacity-70">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
        <div className="relative sm:col-span-6">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A7269] dark:text-[#8BA69B]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.library.searchPlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-white pe-3.5 ps-10 text-sm text-[#0E1F19] placeholder:text-[#5A7269] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] dark:placeholder:text-[#8BA69B]"
          />
        </div>
        <select
          aria-label={t.common.grade}
          value={gradeFilter}
          onChange={(e) => setGradeFilter(e.target.value)}
          className="min-h-[44px] rounded-xl border border-[#D7E2DC] bg-white px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] sm:col-span-3"
        >
          <option value="all">{t.students.allGrades}</option>
          {GRADES.map((g) => (
            <option key={g} value={String(g)}>
              {t.common.grade} {g}
            </option>
          ))}
        </select>
        <select
          aria-label={t.common.subject}
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="min-h-[44px] rounded-xl border border-[#D7E2DC] bg-white px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] sm:col-span-3"
        >
          <option value="all">{t.library.filterAllSubjects}</option>
          {SUBJECT_IDS.map((sub) => (
            <option key={sub} value={sub}>
              {getSubjectLabel(t, sub)}
            </option>
          ))}
        </select>
      </div>

      {/* Resource Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#D7E2DC] bg-white px-6 py-12 text-center text-sm text-[#5A7269] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#8BA69B]">
          {t.library.noResources}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((res) => {
            const Icon = res.kind === 'pdf' ? BookOpen : res.kind === 'text' ? FileText : HelpCircle;
            const kindLabel =
              res.kind === 'pdf'
                ? `${t.library.kindPdf} · ${formatBytes(res.fileSize)}`
                : res.kind === 'text'
                  ? t.library.kindNote
                  : `${res.questions?.length ?? 0} ${t.library.questionsCount}`;
            const ctaLabel =
              res.kind === 'pdf'
                ? t.library.readPdf
                : res.kind === 'text'
                  ? t.library.readNote
                  : t.library.practiceNow;

            return (
              <article
                key={res.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D7E2DC] bg-white p-5 transition-colors hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#11201B] dark:hover:border-[#34D399]/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF1EE] text-[#065F46] dark:bg-[#182C25] dark:text-[#34D399]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        aria-label={t.common.rename}
                        onClick={() =>
                          requireUnlock(() => {
                            setRenaming(res);
                            setRenameText(res.title);
                          })
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[#5A7269] hover:bg-[#EBF1EE] hover:text-[#0E1F19] dark:text-[#8BA69B] dark:hover:bg-[#182C25] dark:hover:text-[#EDF4F0] cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={t.common.delete}
                        onClick={() =>
                          requireUnlock(async () => {
                            await onDeleteResource(res.id);
                            onNotify(t.common.deleted);
                          })
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[#5A7269] hover:bg-[#9F1239]/10 hover:text-[#9F1239] dark:text-[#8BA69B] dark:hover:text-[#FB7185] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-[#5A7269] dark:text-[#8BA69B]">
                    {t.common.grade} <span className="tabular-nums">{res.grade}</span> ·{' '}
                    {getSubjectLabel(t, res.subject)}
                  </p>
                  <h2
                    dir="auto"
                    className="mt-1 line-clamp-2 font-display text-base font-semibold leading-snug text-[#0E1F19] dark:text-[#EDF4F0]"
                  >
                    {res.title}
                  </h2>
                  <p className="mt-1.5 text-xs tabular-nums text-[#5A7269] dark:text-[#8BA69B]">
                    {kindLabel} · {t.library.offlineStored}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void handleOpenResource(res)}
                  className="mt-4 min-h-[42px] w-full rounded-xl bg-[#EBF1EE] px-4 text-xs font-semibold text-[#065F46] transition-colors hover:bg-[#DCE6E0] dark:bg-[#182C25] dark:text-[#34D399] dark:hover:bg-[#223B32] cursor-pointer"
                >
                  {ctaLabel}
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* Add Resource Modal */}
      <ModalSheet
        open={addMode !== null}
        onClose={() => setAddMode(null)}
        title={
          addMode === 'pdf'
            ? t.library.uploadPdf
            : addMode === 'text'
              ? t.library.addSummaryNote
              : t.library.addQuestionSet
        }
        maxWidthClass="sm:max-w-xl"
        closeLabel={t.common.close}
      >
        <form onSubmit={(e) => void handleSaveResource(e)} className="space-y-4">
          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {t.library.resourceTitle} *
            </span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.library.resourceTitlePlaceholder}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.common.grade}
              </span>
              <select
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value) as GradeLevel)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {t.common.grade} {g}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.common.subject}
              </span>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value as SubjectId)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              >
                {SUBJECT_IDS.map((sub) => (
                  <option key={sub} value={sub}>
                    {getSubjectLabel(t, sub)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {addMode === 'pdf' && (
            <div>
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.library.choosePdf} *
              </span>
              <label className="mt-1 flex min-h-[88px] flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-[#9DB5AA] bg-[#F4F7F5] px-4 py-4 text-center transition-colors hover:bg-[#EBF1EE] dark:border-[#325246] dark:bg-[#182C25] dark:hover:bg-[#1F372E] cursor-pointer">
                <Upload className="h-5 w-5 text-[#065F46] dark:text-[#34D399]" />
                <span className="text-xs font-medium text-[#0E1F19] dark:text-[#EDF4F0]">
                  {pdfFile ? `${pdfFile.name} (${formatBytes(pdfFile.size)})` : t.library.choosePdf}
                </span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={(e) => {
                    const f = e.target.files?.[0] ?? null;
                    if (f && !f.name.toLowerCase().endsWith('.pdf') && f.type !== 'application/pdf') {
                      setFormError(t.library.pdfOnlyError);
                      setPdfFile(null);
                      return;
                    }
                    setFormError('');
                    setPdfFile(f);
                    if (f && !title.trim()) {
                      setTitle(f.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' '));
                    }
                  }}
                  className="hidden"
                />
              </label>
            </div>
          )}

          {addMode === 'text' && (
            <label className="block">
              <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                {t.library.summaryBody} *
              </span>
              <textarea
                rows={7}
                required
                value={summaryText}
                onChange={(e) => setSummaryText(e.target.value)}
                placeholder={t.library.summaryBodyPlaceholder}
                className="mt-1 w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] p-3.5 text-sm leading-relaxed text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
          )}

          {addMode === 'qa' && (
            <div className="space-y-3">
              {qaDrafts.map((draft, idx) => (
                <div
                  key={draft.id}
                  className="space-y-2 rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] p-3.5 dark:border-[#223B32] dark:bg-[#182C25]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]">
                      {t.library.questionLabel} {idx + 1}
                    </span>
                    {qaDrafts.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setQaDrafts((list) => list.filter((x) => x.id !== draft.id))}
                        aria-label={t.common.delete}
                        className="text-xs text-[#9F1239] hover:underline dark:text-[#FB7185] cursor-pointer"
                      >
                        {t.common.delete}
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    required
                    value={draft.question}
                    onChange={(e) =>
                      setQaDrafts((list) =>
                        list.map((x) => (x.id === draft.id ? { ...x, question: e.target.value } : x))
                      )
                    }
                    placeholder={t.library.questionPlaceholder}
                    className="min-h-[42px] w-full rounded-xl border border-[#D7E2DC] bg-white px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0]"
                  />
                  <input
                    type="text"
                    value={draft.answer}
                    onChange={(e) =>
                      setQaDrafts((list) =>
                        list.map((x) => (x.id === draft.id ? { ...x, answer: e.target.value } : x))
                      )
                    }
                    placeholder={t.library.answerPlaceholder}
                    className="min-h-[42px] w-full rounded-xl border border-[#D7E2DC] bg-white px-3 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0]"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setQaDrafts((list) => [...list, { id: createId('q'), question: '', answer: '' }])
                }
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#EBF1EE] px-3.5 text-xs font-semibold text-[#065F46] dark:bg-[#182C25] dark:text-[#34D399] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{t.library.addAnotherQuestion}</span>
              </button>
            </div>
          )}

          {formError && <p className="text-xs font-medium text-[#9F1239] dark:text-[#FB7185]">{formError}</p>}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAddMode(null)}
              className="min-h-[44px] rounded-xl px-4 text-sm font-medium text-[#425A51] hover:bg-[#EBF1EE] dark:text-[#A9C0B6] dark:hover:bg-[#182C25] cursor-pointer"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="min-h-[44px] rounded-xl bg-[#065F46] px-5 text-sm font-medium text-white hover:bg-[#044E3A] disabled:opacity-50 dark:bg-[#10B981] dark:text-[#052017] cursor-pointer"
            >
              {t.common.save}
            </button>
          </div>
        </form>
      </ModalSheet>

      {/* Rename Modal */}
      <ModalSheet
        open={!!renaming}
        onClose={() => setRenaming(null)}
        title={t.library.renameResource}
        maxWidthClass="sm:max-w-sm"
        closeLabel={t.common.close}
      >
        <form onSubmit={handleRenameSubmit} className="space-y-4">
          <label className="block">
            <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
              {t.library.newTitle}
            </span>
            <input
              type="text"
              required
              autoFocus
              value={renameText}
              onChange={(e) => setRenameText(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            />
          </label>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setRenaming(null)}
              className="min-h-[42px] rounded-xl px-4 text-sm font-medium text-[#425A51] dark:text-[#A9C0B6] cursor-pointer"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              className="min-h-[42px] rounded-xl bg-[#065F46] px-5 text-sm font-medium text-white dark:bg-[#10B981] dark:text-[#052017] cursor-pointer"
            >
              {t.common.save}
            </button>
          </div>
        </form>
      </ModalSheet>

      {/* Note Reader Modal */}
      <ModalSheet
        open={!!readingNote}
        onClose={() => setReadingNote(null)}
        title={readingNote?.title ?? ''}
        subtitle={
          readingNote
            ? `${t.common.grade} ${readingNote.grade} · ${getSubjectLabel(t, readingNote.subject)}`
            : ''
        }
        maxWidthClass="sm:max-w-2xl"
        closeLabel={t.common.close}
      >
        <div
          dir="auto"
          className="whitespace-pre-wrap text-[15px] leading-8 text-[#0E1F19] dark:text-[#EDF4F0]"
        >
          {readingNote?.textContent}
        </div>
      </ModalSheet>

      {/* Practice Q&A Modal */}
      <ModalSheet
        open={!!practicing}
        onClose={() => setPracticing(null)}
        title={practicing?.title ?? ''}
        subtitle={
          practicing
            ? `${t.common.grade} ${practicing.grade} · ${getSubjectLabel(t, practicing.subject)}`
            : ''
        }
        maxWidthClass="sm:max-w-2xl"
        closeLabel={t.common.close}
      >
        {practicing && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3ECE7] pb-3 dark:border-[#1E352D]">
              <span className="text-xs font-semibold tabular-nums text-[#065F46] dark:text-[#34D399]">
                {checkedIds.size} / {practicing.questions?.length ?? 0} {t.library.markedCorrect}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const allIds = (practicing.questions ?? []).map((q) => q.id);
                    if (revealedIds.size === allIds.length) {
                      setRevealedIds(new Set());
                    } else {
                      setRevealedIds(new Set(allIds));
                    }
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#EBF1EE] px-3 text-xs font-medium text-[#0E1F19] dark:bg-[#182C25] dark:text-[#EDF4F0] cursor-pointer"
                >
                  {revealedIds.size === (practicing.questions?.length ?? 0) ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>{t.library.hideAll}</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>{t.library.revealAll}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRevealedIds(new Set());
                    setCheckedIds(new Set());
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-xl px-2.5 text-xs font-medium text-[#5A7269] hover:bg-[#EBF1EE] dark:text-[#8BA69B] dark:hover:bg-[#182C25] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.library.resetPractice}</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {(practicing.questions ?? []).map((item, idx) => {
                const isRevealed = revealedIds.has(item.id);
                const isChecked = checkedIds.has(item.id);
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] p-4 dark:border-[#223B32] dark:bg-[#182C25]"
                  >
                    <p className="text-xs font-semibold tabular-nums text-[#5A7269] dark:text-[#8BA69B]">
                      {String(idx + 1).padStart(2, '0')}.
                    </p>
                    <p
                      dir="auto"
                      className="mt-1 text-sm font-medium leading-7 text-[#0E1F19] dark:text-[#EDF4F0]"
                    >
                      {item.question}
                    </p>
                    {isRevealed && item.answer && (
                      <div
                        dir="auto"
                        className="mt-3 rounded-xl bg-white p-3 text-sm leading-7 text-[#065F46] dark:bg-[#11201B] dark:text-[#34D399]"
                      >
                        <span className="font-semibold">{t.library.answerLabel}: </span>
                        {item.answer}
                      </div>
                    )}
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {item.answer && (
                        <button
                          type="button"
                          onClick={() => toggleReveal(item.id)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#D7E2DC] bg-white px-3 text-xs font-medium text-[#0E1F19] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] cursor-pointer"
                        >
                          {isRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                          <span>{isRevealed ? t.library.hideAnswer : t.library.showAnswer}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleCheck(item.id)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-medium transition-colors cursor-pointer ${
                          isChecked
                            ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#052017]'
                            : 'bg-[#E3ECE7] text-[#425A51] dark:bg-[#223B32] dark:text-[#A9C0B6]'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>{t.library.selfCheck}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </ModalSheet>

      {/* In-App PDF Reader */}
      <PdfReaderModal
        open={pdfViewer.open}
        title={pdfViewer.title}
        fileName={pdfViewer.fileName}
        blob={pdfViewer.blob}
        missingFile={pdfViewer.missing}
        onClose={() => setPdfViewer((prev) => ({ ...prev, open: false }))}
        t={t}
      />
    </div>
  );
};
