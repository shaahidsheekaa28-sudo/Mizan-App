import React, { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, FolderOpen, Languages, NotebookPen, Search } from 'lucide-react';
import {
  FREE_NOTES,
  NOTES_BOOKMARK_KEY,
  STUDY_HUB_TEXTS,
} from '../../data/studyHubData';
import type { Language } from '../../types';
import { BilingualGuidesView } from './BilingualGuidesView';

interface FreeNotesLibraryViewProps {
  lang: Language;
  onOpenPdfLibrary: () => void;
}

function loadBookmarks(): string[] {
  try {
    const raw = localStorage.getItem(NOTES_BOOKMARK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const FreeNotesLibraryView: React.FC<FreeNotesLibraryViewProps> = ({
  lang,
  onOpenPdfLibrary,
}) => {
  const st = STUDY_HUB_TEXTS[lang];
  const [viewTab, setViewTab] = useState<'guides' | 'notes'>('guides');
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('All');
  const [savedOnly, setSavedOnly] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>(loadBookmarks);

  const subjects = useMemo(
    () => ['All', ...Array.from(new Set(FREE_NOTES.map((n) => n.subject)))],
    []
  );

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(NOTES_BOOKMARK_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FREE_NOTES.filter((note) => {
      if (savedOnly && !bookmarks.includes(note.id)) return false;
      if (subject !== 'All' && note.subject !== subject) return false;
      if (!q) return true;
      return (
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        note.subject.toLowerCase().includes(q) ||
        note.points.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [query, subject, savedOnly, bookmarks]);

  return (
    <div className="space-y-4">
      <div className="inline-flex w-full flex-wrap items-center gap-1.5 rounded-2xl border border-[#D7E2DC] bg-white p-1.5 dark:border-[#223B32] dark:bg-[#11201B] sm:w-auto">
        <button
          type="button"
          onClick={() => setViewTab('guides')}
          className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-semibold whitespace-nowrap transition-colors sm:flex-initial cursor-pointer ${
            viewTab === 'guides'
              ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
              : 'text-[#425A51] hover:bg-[#F4F7F5] dark:text-[#A9C0B6] dark:hover:bg-[#182C25]'
          }`}
        >
          <Languages className="h-4 w-4" />
          Bilingual Guides (EN + OM)
        </button>
        <button
          type="button"
          onClick={() => setViewTab('notes')}
          className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-semibold whitespace-nowrap transition-colors sm:flex-initial cursor-pointer ${
            viewTab === 'notes'
              ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
              : 'text-[#425A51] hover:bg-[#F4F7F5] dark:text-[#A9C0B6] dark:hover:bg-[#182C25]'
          }`}
        >
          <NotebookPen className="h-4 w-4" />
          Quick Notes &amp; Formulas
        </button>
      </div>

      {viewTab === 'guides' ? (
        <BilingualGuidesView lang={lang} />
      ) : (
      <>
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A7269] dark:text-[#8BA69B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={st.notes.searchPlaceholder}
              className="min-h-[44px] w-full rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] ps-10 pe-4 text-sm text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border px-3.5 text-xs font-semibold cursor-pointer ${
                savedOnly
                  ? 'border-[#065F46] bg-[#ECFDF5] text-[#065F46] dark:border-[#34D399] dark:bg-[#0F2F25] dark:text-[#34D399]'
                  : 'border-[#D7E2DC] bg-[#F4F7F5] text-[#425A51] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#A9C0B6]'
              }`}
            >
              <BookmarkCheck className="h-4 w-4" />
              {st.notes.savedOnly} ({bookmarks.length})
            </button>
            <button
              type="button"
              onClick={onOpenPdfLibrary}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl bg-[#065F46] px-4 text-xs font-semibold text-white hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#04231A] cursor-pointer"
            >
              <FolderOpen className="h-4 w-4" />
              {st.notes.openPdfLibrary}
            </button>
          </div>
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {subjects.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSubject(s)}
              className={`min-h-[36px] shrink-0 rounded-xl px-3 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                subject === s
                  ? 'bg-[#FEF3C7] text-[#875F10] ring-1 ring-[#D97706]/30 dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                  : 'bg-[#F4F7F5] text-[#425A51] dark:bg-[#182C25] dark:text-[#A9C0B6]'
              }`}
            >
              {s === 'All' ? st.notes.allSubjects : s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {filtered.map((note) => {
          const isSaved = bookmarks.includes(note.id);
          return (
            <article
              key={note.id}
              className="flex flex-col rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                  <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                    {note.subject}
                  </span>
                  <span className="text-[#5A7269] dark:text-[#8BA69B]">{note.grade}</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleBookmark(note.id)}
                  aria-label={isSaved ? st.notes.bookmarked : st.notes.bookmark}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                    isSaved
                      ? 'bg-[#FEF3C7] text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                      : 'bg-[#F4F7F5] text-[#5A7269] hover:bg-[#E3ECE7] dark:bg-[#182C25] dark:text-[#8BA69B]'
                  }`}
                >
                  {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                </button>
              </div>

              <h3 dir="auto" className="mt-2 font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                {note.title}
              </h3>
              <p dir="auto" className="mt-1 text-xs text-[#5A7269] dark:text-[#8BA69B]">
                {note.summary}
              </p>

              {note.formula && (
                <div
                  dir="auto"
                  className="mt-3 rounded-xl bg-[#F4F7F5] px-3.5 py-2 text-center font-mono text-xs font-bold text-[#065F46] dark:bg-[#0D1A15] dark:text-[#6EE7B7] sm:text-sm"
                >
                  {note.formula}
                </div>
              )}

              <ul dir="auto" className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#425A51] dark:text-[#A9C0B6]">
                {note.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#065F46] dark:bg-[#34D399]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      </>
      )}
    </div>
  );
};
