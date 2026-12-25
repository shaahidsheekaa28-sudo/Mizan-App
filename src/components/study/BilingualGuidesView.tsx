import React, { useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Calculator,
  Check,
  Copy,
  Download,
  FileCode2,
  FlaskConical,
  HelpCircle,
  Languages,
  ListChecks,
  ListTree,
  Scale,
  Sigma,
  Trash2,
  Upload,
} from 'lucide-react';
import { MathTex } from '../MathTex';
import { WorkedExamplesPanel } from './WorkedExamplesPanel';
import { BilingualQuizPanel } from './BilingualQuizPanel';
import {
  BILINGUAL_STUDY_GUIDES,
  CUSTOM_EXAMPLES_STORAGE_KEY,
  CUSTOM_GUIDES_STORAGE_KEY,
  CUSTOM_QUIZZES_STORAGE_KEY,
  downloadGuideJson,
  guideSlug,
  guideToMarkdown,
  isValidBilingualGuide,
  isValidBilingualQuiz,
  isValidWorkedExamplesDataset,
  type BilingualQuizDataset,
  type BilingualStudyGuide,
  type BilingualText,
  type WorkedExamplesDataset,
} from '../../data/bilingualGuides';
import { WORKED_EXAMPLES_DATASETS } from '../../data/bilingualWorkedExamples';
import { BILINGUAL_QUIZ_DATASETS } from '../../data/bilingualQuizzes';
import type { Language } from '../../types';

interface BilingualGuidesViewProps {
  lang?: Language;
}

type DisplayLang = 'both' | 'en' | 'om';
type ModuleTab = 'module' | 'examples' | 'quiz';
type ViewMode = 'study' | 'markdown';

function loadList<T>(key: string, guard: (x: unknown) => x is T): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(guard) : [];
  } catch {
    return [];
  }
}

function saveList<T>(key: string, items: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

function formatSymbolTex(symbol: string): string | null {
  if (symbol === 'm_molality') return 'm_{\\text{molality}}';
  if (symbol === 'W_solvent') return 'W_{\\text{solvent}}';
  if (symbol === 'M1V1 = M2V2' || symbol === 'M1V1=M2V2') return 'M_1V_1 = M_2V_2';
  if (symbol === 'Eq.wt') return '\\text{Eq.wt}';
  if (symbol === 'MM') return 'MM';
  if (
    symbol === 'EO_x' ||
    symbol === 'HA' ||
    symbol === 'BOH' ||
    symbol === 'MX' ||
    symbol === 'pH' ||
    symbol === 'pOH' ||
    symbol === 'X' ||
    symbol === 'C = kP'
  ) {
    return symbol === 'C = kP' || symbol === 'EO_x' ? symbol : `\\text{${symbol}}`;
  }
  if (symbol.includes('ΔH_soln')) return '\\Delta H_{\\text{soln}}';
  if (symbol.includes('·')) return '\\text{MX}\\cdot n\\text{H}_2\\text{O}';
  if (symbol.includes('(') || symbol.includes('/')) return null;
  if (symbol.includes('^') || symbol.includes('_')) return symbol;
  return null;
}

const BilingualTextBlock: React.FC<{
  text: BilingualText;
  mode: DisplayLang;
  className?: string;
}> = ({ text, mode, className = '' }) => (
  <div className={`space-y-1.5 ${className}`}>
    {(mode === 'both' || mode === 'en') && (
      <p dir="ltr" className="text-[13px] leading-relaxed text-[#183028] dark:text-[#DCEBE4]">
        {mode === 'both' && (
          <span className="me-1.5 inline-block rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
            EN
          </span>
        )}
        {text.en}
      </p>
    )}
    {(mode === 'both' || mode === 'om') && (
      <p dir="ltr" className="text-[13px] leading-relaxed text-[#425A51] dark:text-[#A9C0B6]">
        {mode === 'both' && (
          <span className="me-1.5 inline-block rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]">
            OM
          </span>
        )}
        {text.om}
      </p>
    )}
  </div>
);

export const BilingualGuidesView: React.FC<BilingualGuidesViewProps> = ({ lang = 'en' }) => {
  const [customGuides, setCustomGuides] = useState<BilingualStudyGuide[]>(() =>
    loadList(CUSTOM_GUIDES_STORAGE_KEY, isValidBilingualGuide)
  );
  const [customExamples, setCustomExamples] = useState<WorkedExamplesDataset[]>(() =>
    loadList(CUSTOM_EXAMPLES_STORAGE_KEY, isValidWorkedExamplesDataset)
  );
  const [customQuizzes, setCustomQuizzes] = useState<BilingualQuizDataset[]>(() =>
    loadList(CUSTOM_QUIZZES_STORAGE_KEY, isValidBilingualQuiz)
  );

  // Default to Unit 3 (Important Inorganic Compounds)
  const [selectedSlug, setSelectedSlug] = useState<string>(guideSlug(BILINGUAL_STUDY_GUIDES[1]));
  const [moduleTab, setModuleTab] = useState<ModuleTab>('module');
  const [displayLang, setDisplayLang] = useState<DisplayLang>('both');
  const [viewMode, setViewMode] = useState<ViewMode>('study');
  const [sectionFilter, setSectionFilter] = useState<string>('All');
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const builtInSlugs = useMemo(
    () => new Set(BILINGUAL_STUDY_GUIDES.map((g) => guideSlug(g))),
    []
  );

  const allGuides = useMemo(() => [...BILINGUAL_STUDY_GUIDES, ...customGuides], [customGuides]);
  const allExamples = useMemo(
    () => [...WORKED_EXAMPLES_DATASETS, ...customExamples],
    [customExamples]
  );
  const allQuizzes = useMemo(
    () => [...BILINGUAL_QUIZ_DATASETS, ...customQuizzes],
    [customQuizzes]
  );

  const activeGuide = useMemo(
    () => allGuides.find((g) => guideSlug(g) === selectedSlug) || BILINGUAL_STUDY_GUIDES[1],
    [allGuides, selectedSlug]
  );

  const activeSlug = guideSlug(activeGuide);
  const activeExamples = useMemo(
    () => allExamples.find((d) => guideSlug(d) === activeSlug) || null,
    [allExamples, activeSlug]
  );
  const activeQuiz = useMemo(
    () => allQuizzes.find((q) => guideSlug(q) === activeSlug) || null,
    [allQuizzes, activeSlug]
  );

  const isCustomActive = !builtInSlugs.has(activeSlug);
  const markdownContent = useMemo(() => guideToMarkdown(activeGuide), [activeGuide]);

  const notify = (type: 'ok' | 'err', text: string) => {
    setStatusMsg({ type, text });
    if (type === 'ok') {
      setTimeout(() => setStatusMsg(null), 2800);
    }
  };

  const handleSelectUnit = (slug: string) => {
    setSelectedSlug(slug);
    setSectionFilter('All');
    setViewMode('study');
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdownContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      notify('err', 'Clipboard access blocked. Please select and copy manually.');
    }
  };

  const handleDownloadGuide = () => {
    downloadGuideJson(activeGuide);
    notify('ok', `Downloaded ${activeSlug}_complete_master.json`);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed: unknown = JSON.parse(String(reader.result || ''));
        if (isValidWorkedExamplesDataset(parsed)) {
          const slug = guideSlug(parsed);
          setCustomExamples((prev) => {
            const next = [...prev.filter((x) => guideSlug(x) !== slug), parsed];
            saveList(CUSTOM_EXAMPLES_STORAGE_KEY, next);
            return next;
          });
          if (allGuides.some((g) => guideSlug(g) === slug)) setSelectedSlug(slug);
          setModuleTab('examples');
          notify('ok', `Imported ${parsed.examples.length} worked examples for Unit ${parsed.unit.number}.`);
          return;
        }
        if (isValidBilingualQuiz(parsed)) {
          const slug = guideSlug(parsed);
          setCustomQuizzes((prev) => {
            const next = [...prev.filter((x) => guideSlug(x) !== slug), parsed];
            saveList(CUSTOM_QUIZZES_STORAGE_KEY, next);
            return next;
          });
          if (allGuides.some((g) => guideSlug(g) === slug)) setSelectedSlug(slug);
          setModuleTab('quiz');
          notify('ok', `Imported ${parsed.questions.length} MCQ quiz questions for Unit ${parsed.unit.number}.`);
          return;
        }
        if (isValidBilingualGuide(parsed)) {
          const slug = guideSlug(parsed);
          if (builtInSlugs.has(slug)) {
            setSelectedSlug(slug);
            setModuleTab('module');
            notify('ok', `Opened built-in master module for Unit ${parsed.unit.number}.`);
            return;
          }
          setCustomGuides((prev) => {
            const next = [...prev.filter((g) => guideSlug(g) !== slug), parsed];
            saveList(CUSTOM_GUIDES_STORAGE_KEY, next);
            return next;
          });
          setSelectedSlug(slug);
          setModuleTab('module');
          notify('ok', `Imported study module: Grade ${parsed.grade} ${parsed.subject} Unit ${parsed.unit.number}.`);
          return;
        }
        notify(
          'err',
          'Unrecognized JSON format. Import a Mizan Study Module, Worked Examples dataset, or Bilingual MCQ Quiz.'
        );
      } catch {
        notify('err', 'Could not parse JSON file. Check syntax and LaTeX escaping (use \\\\times).');
      }
    };
    reader.readAsText(file);
  };

  const handleDeleteCustom = (slug: string) => {
    setCustomGuides((prev) => {
      const next = prev.filter((g) => guideSlug(g) !== slug);
      saveList(CUSTOM_GUIDES_STORAGE_KEY, next);
      return next;
    });
    setSelectedSlug(guideSlug(BILINGUAL_STUDY_GUIDES[1]));
    notify('ok', 'Removed custom imported module.');
  };

  const matchesSection = (sec?: string) =>
    sectionFilter === 'All' || !sec || sec === sectionFilter;

  const filteredConcepts = activeGuide.concepts.filter((c) => matchesSection(c.section));
  const filteredDerivations = activeGuide.formula_derivations.filter((d) =>
    matchesSection(d.section)
  );
  const filteredUnitCancels = activeGuide.unit_cancellations.filter((u) =>
    matchesSection(u.section)
  );

  const uiTitle = lang === 'om' ? 'Qajeelfama Qo’annoo Afaan Lamaa' : 'Bilingual Study Modules';

  return (
    <div className="space-y-4">
      {/* Control Card */}
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#065F46] dark:text-[#34D399]">
              <FlaskConical className="h-3.5 w-3.5" />
              <span>{activeGuide.curriculum}</span>
              <span className="text-[#9CB2A8] dark:text-[#3E5C50]">•</span>
              <span>{uiTitle}</span>
            </div>
            <h2 className="mt-1 font-display text-lg font-bold text-[#0E1F19] dark:text-[#EDF4F0] sm:text-xl">
              Grade {activeGuide.grade} {activeGuide.subject} — Unit {activeGuide.unit.number}:{' '}
              {displayLang === 'om' ? activeGuide.unit.title.om : activeGuide.unit.title.en}
            </h2>
            {displayLang === 'both' && (
              <p className="text-xs font-medium text-[#875F10] dark:text-[#E2B857]">
                {activeGuide.unit.title.om}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadGuide}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl bg-[#065F46] px-4 text-xs font-semibold text-white hover:bg-[#044E3A] dark:bg-[#10B981] dark:text-[#04231A] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download Module .json
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-xs font-semibold text-[#0E1F19] hover:bg-[#E7EFEA] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              Import .json
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
        </div>

        {/* Unit Selector */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {allGuides.map((g) => {
            const slug = guideSlug(g);
            const active = slug === activeSlug;
            const isCustom = !builtInSlugs.has(slug);
            return (
              <div key={slug} className="inline-flex items-center">
                <button
                  type="button"
                  onClick={() => handleSelectUnit(slug)}
                  className={`min-h-[38px] rounded-xl px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isCustom ? 'rounded-e-none' : ''
                  } ${
                    active
                      ? 'bg-[#FEF3C7] text-[#875F10] ring-1 ring-[#D97706]/35 dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                      : 'bg-[#F4F7F5] text-[#425A51] hover:bg-[#E8F0EC] dark:bg-[#182C25] dark:text-[#A9C0B6]'
                  }`}
                >
                  Unit {g.unit.number}: {g.unit.title.en}
                </button>
                {isCustom && (
                  <button
                    type="button"
                    onClick={() => handleDeleteCustom(slug)}
                    aria-label="Remove imported module"
                    className={`flex min-h-[38px] items-center rounded-e-xl border-s border-[#D7E2DC] px-2 text-[#5A7269] hover:bg-red-50 hover:text-red-700 dark:border-[#223B32] dark:text-[#8BA69B] cursor-pointer ${
                      active ? 'bg-[#FEF3C7] dark:bg-[#3A2B0E]' : 'bg-[#F4F7F5] dark:bg-[#182C25]'
                    }`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Sub-Tab Bar + Language Switch */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E6EEE9] pt-3.5 dark:border-[#1E352D]">
          <div className="flex flex-wrap items-center gap-1 rounded-2xl bg-[#F4F7F5] p-1 dark:bg-[#0D1A15]">
            <button
              type="button"
              onClick={() => setModuleTab('module')}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold cursor-pointer ${
                moduleTab === 'module'
                  ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#182C25] dark:text-[#34D399]'
                  : 'text-[#5A7269] hover:text-[#0E1F19] dark:text-[#8BA69B]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Study Module
            </button>
            <button
              type="button"
              onClick={() => setModuleTab('examples')}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold cursor-pointer ${
                moduleTab === 'examples'
                  ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#182C25] dark:text-[#34D399]'
                  : 'text-[#5A7269] hover:text-[#0E1F19] dark:text-[#8BA69B]'
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              Worked Examples
              {activeExamples && (
                <span className="rounded-md bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-bold text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                  {activeExamples.examples.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setModuleTab('quiz')}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold cursor-pointer ${
                moduleTab === 'quiz'
                  ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#182C25] dark:text-[#34D399]'
                  : 'text-[#5A7269] hover:text-[#0E1F19] dark:text-[#8BA69B]'
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              MCQ Quiz
              {activeQuiz && (
                <span className="rounded-md bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-bold text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]">
                  {activeQuiz.questions.length}
                </span>
              )}
            </button>
          </div>

          <div className="inline-flex items-center gap-1 rounded-2xl bg-[#F4F7F5] p-1 dark:bg-[#0D1A15]">
            <Languages className="mx-1.5 h-3.5 w-3.5 text-[#5A7269] dark:text-[#8BA69B]" />
            {(['both', 'en', 'om'] as DisplayLang[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setDisplayLang(m)}
                className={`min-h-[32px] rounded-xl px-3 text-xs font-semibold cursor-pointer ${
                  displayLang === m
                    ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#182C25] dark:text-[#34D399]'
                    : 'text-[#5A7269] hover:text-[#0E1F19] dark:text-[#8BA69B]'
                }`}
              >
                {m === 'both' ? 'Both (EN+OM)' : m === 'en' ? 'EN' : 'OM'}
              </button>
            ))}
          </div>
        </div>

        {statusMsg && (
          <div
            role="status"
            className={`mt-3 rounded-2xl px-3.5 py-2 text-xs font-medium ${
              statusMsg.type === 'ok'
                ? 'bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F2F25] dark:text-[#6EE7B7]'
                : 'bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-200'
            }`}
          >
            {statusMsg.text}
          </div>
        )}
      </div>

      {/* Tab Body */}
      {moduleTab === 'examples' ? (
        activeExamples ? (
          <WorkedExamplesPanel dataset={activeExamples} displayLang={displayLang} onNotify={notify} />
        ) : (
          <div className="rounded-3xl border border-dashed border-[#C7D7CE] bg-white p-8 text-center dark:border-[#2A493D] dark:bg-[#11201B]">
            <Calculator className="mx-auto h-8 w-8 text-[#5A7269] dark:text-[#8BA69B]" />
            <h3 className="mt-2 font-display text-base font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
              No worked examples loaded for Unit {activeGuide.unit.number}
            </h3>
            <p className="mx-auto mt-1 max-w-md text-xs text-[#5A7269] dark:text-[#8BA69B]">
              Switch to Unit 3 to study Examples 3.1–3.15, or import a Mizan Worked Examples .json file for Unit {activeGuide.unit.number}.
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl bg-[#065F46] px-4 text-xs font-semibold text-white dark:bg-[#10B981] dark:text-[#04231A] cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              Import Worked Examples .json
            </button>
          </div>
        )
      ) : moduleTab === 'quiz' ? (
        activeQuiz ? (
          <BilingualQuizPanel quiz={activeQuiz} displayLang={displayLang} onNotify={notify} />
        ) : (
          <div className="rounded-3xl border border-dashed border-[#C7D7CE] bg-white p-8 text-center dark:border-[#2A493D] dark:bg-[#11201B]">
            <HelpCircle className="mx-auto h-8 w-8 text-[#5A7269] dark:text-[#8BA69B]" />
            <h3 className="mt-2 font-display text-base font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
              No MCQ quiz loaded for Unit {activeGuide.unit.number}
            </h3>
            <p className="mx-auto mt-1 max-w-md text-xs text-[#5A7269] dark:text-[#8BA69B]">
              Switch to Unit 2 to practice the 20-question bilingual quiz, or import a Mizan MCQ Quiz .json file for Unit {activeGuide.unit.number}.
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl bg-[#065F46] px-4 text-xs font-semibold text-white dark:bg-[#10B981] dark:text-[#04231A] cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              Import Quiz .json
            </button>
          </div>
        )
      ) : (
        /* Study Module View */
        <div className="space-y-5">
          {/* View Toggle & Section Filter */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#D7E2DC] bg-white px-4 py-3 dark:border-[#223B32] dark:bg-[#11201B]">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSectionFilter('All')}
                className={`min-h-[30px] rounded-xl px-2.5 text-xs font-semibold cursor-pointer ${
                  sectionFilter === 'All'
                    ? 'bg-[#FEF3C7] text-[#875F10] ring-1 ring-[#D97706]/35 dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                    : 'bg-[#F4F7F5] text-[#425A51] dark:bg-[#182C25] dark:text-[#A9C0B6]'
                }`}
              >
                All Sections
              </button>
              {activeGuide.sections_covered.map((s) => (
                <button
                  key={s.section}
                  type="button"
                  onClick={() => setSectionFilter(s.section)}
                  className={`min-h-[30px] rounded-xl px-2.5 text-xs font-semibold cursor-pointer ${
                    sectionFilter === s.section
                      ? 'bg-[#FEF3C7] text-[#875F10] ring-1 ring-[#D97706]/35 dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                      : 'bg-[#F4F7F5] text-[#425A51] dark:bg-[#182C25] dark:text-[#A9C0B6]'
                  }`}
                >
                  {s.section}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setViewMode((v) => (v === 'study' ? 'markdown' : 'study'))}
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-xs font-semibold text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] cursor-pointer"
            >
              <FileCode2 className="h-3.5 w-3.5" />
              {viewMode === 'study' ? 'Markdown Preview' : 'Study View'}
            </button>
          </div>

          {viewMode === 'markdown' ? (
            <div className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                  Markdown Preview ({activeSlug}_complete_master.md)
                </h3>
                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-xs font-semibold text-[#0E1F19] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#065F46] dark:text-[#34D399]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy Markdown'}
                </button>
              </div>
              <pre
                dir="ltr"
                className="max-h-[65vh] overflow-auto rounded-2xl border border-[#E2EAE5] bg-[#F7FAF8] p-4 font-mono text-xs leading-relaxed text-[#142820] whitespace-pre-wrap dark:border-[#1E352D] dark:bg-[#0A1411] dark:text-[#D1E3DA]"
              >
                {markdownContent}
              </pre>
            </div>
          ) : (
            <div className="space-y-6">
              {/* 1. Sections Covered */}
              {activeGuide.sections_covered.length > 0 && (
                <section className="space-y-3">
                  <div className="flex items-center gap-2 px-1">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#ECFDF5] text-xs font-bold text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                      1
                    </span>
                    <ListTree className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" />
                    <h3 className="font-display text-base font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                      Sections Covered ({activeGuide.sections_covered.length})
                    </h3>
                    {isCustomActive && (
                      <span className="rounded-lg bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-bold text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]">
                        Imported
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {activeGuide.sections_covered.map((s) => (
                      <button
                        key={s.section}
                        type="button"
                        onClick={() =>
                          setSectionFilter((prev) => (prev === s.section ? 'All' : s.section))
                        }
                        className={`rounded-2xl border p-3.5 text-start transition-colors cursor-pointer ${
                          sectionFilter === s.section
                            ? 'border-[#065F46] bg-[#ECFDF5] dark:border-[#34D399] dark:bg-[#0F2F25]'
                            : 'border-[#D7E2DC] bg-white hover:border-[#065F46]/40 dark:border-[#223B32] dark:bg-[#11201B]'
                        }`}
                      >
                        <span className="font-mono text-[11px] font-bold text-[#065F46] dark:text-[#34D399]">
                          Section {s.section}
                        </span>
                        <p className="mt-0.5 text-xs font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                          {displayLang === 'om' ? s.title.om : s.title.en}
                        </p>
                        {displayLang === 'both' && (
                          <p className="mt-0.5 text-[11px] text-[#875F10] dark:text-[#E2B857]">
                            {s.title.om}
                          </p>
                        )}
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* 2. Concepts */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 px-1">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#ECFDF5] text-xs font-bold text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                    2
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                    Concepts ({filteredConcepts.length})
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
                  {filteredConcepts.map((concept) => {
                    const symTex = formatSymbolTex(concept.symbol);
                    return (
                      <article
                        key={concept.id}
                        className="flex flex-col rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            {concept.section && (
                              <span className="mb-1 inline-block rounded-md bg-[#ECFDF5] px-2 py-0.5 font-mono text-[10px] font-bold text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                                Sec {concept.section}
                              </span>
                            )}
                            <h4 className="font-display text-base font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                              {displayLang === 'om' ? concept.name.om : concept.name.en}
                            </h4>
                            {displayLang === 'both' && concept.name.om !== concept.name.en && (
                              <p className="text-xs font-medium text-[#875F10] dark:text-[#E2B857]">
                                {concept.name.om}
                              </p>
                            )}
                          </div>
                          <span className="shrink-0 rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-2.5 py-1 text-xs font-bold text-[#065F46] dark:border-[#223B32] dark:bg-[#0D1A15] dark:text-[#34D399]">
                            {symTex ? (
                              <MathTex latex={symTex} display={false} />
                            ) : (
                              <span className="font-mono">{concept.symbol}</span>
                            )}
                          </span>
                        </div>

                        <BilingualTextBlock text={concept.definition} mode={displayLang} className="mt-3" />

                        <div className="mt-3.5 rounded-2xl border border-[#E2EAE5] bg-[#F7FAF8] px-3.5 py-3 text-[#065F46] dark:border-[#1E352D] dark:bg-[#0A1411] dark:text-[#6EE7B7]">
                          <MathTex latex={concept.formula} display={true} className="text-sm sm:text-base" />
                        </div>

                        {concept.applications.length > 0 && (
                          <div className="mt-3.5 space-y-2 border-t border-[#E6EEE9] pt-3 dark:border-[#1E352D]">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5A7269] dark:text-[#8BA69B]">
                              <ListChecks className="h-3.5 w-3.5" />
                              <span>Applications</span>
                            </div>
                            <ul className="space-y-2">
                              {concept.applications.map((app, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#065F46] dark:bg-[#34D399]" />
                                  <BilingualTextBlock text={app} mode={displayLang} className="flex-1" />
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* 3. Symbol Key */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 px-1">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#ECFDF5] text-xs font-bold text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                    3
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                    Symbol Key ({activeGuide.symbol_key.length})
                  </h3>
                </div>
                <div className="overflow-hidden rounded-3xl border border-[#D7E2DC] bg-white dark:border-[#223B32] dark:bg-[#11201B]">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] border-collapse text-start text-xs">
                      <thead>
                        <tr className="border-b border-[#E2EAE5] bg-[#F4F7F5] text-[11px] font-bold uppercase tracking-wider text-[#425A51] dark:border-[#1E352D] dark:bg-[#0D1A15] dark:text-[#8BA69B]">
                          <th className="px-4 py-3 text-start">Symbol</th>
                          <th className="px-4 py-3 text-start">Name</th>
                          <th className="px-4 py-3 text-start">Unit</th>
                          <th className="px-4 py-3 text-start">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EBF1EE] dark:divide-[#1A2F27]">
                        {activeGuide.symbol_key.map((item) => {
                          const tex = formatSymbolTex(item.symbol);
                          return (
                            <tr key={item.symbol} className="align-top hover:bg-[#F9FCFA] dark:hover:bg-[#152620]">
                              <td className="px-4 py-3 font-mono font-bold text-[#065F46] whitespace-nowrap dark:text-[#34D399]">
                                {tex ? <MathTex latex={tex} display={false} /> : item.symbol}
                              </td>
                              <td className="px-4 py-3 font-semibold text-[#0E1F19] whitespace-nowrap dark:text-[#EDF4F0]">
                                {item.name}
                              </td>
                              <td className="px-4 py-3 font-mono text-[#875F10] whitespace-nowrap dark:text-[#E2B857]">
                                {item.unit}
                              </td>
                              <td className="px-4 py-3">
                                <BilingualTextBlock text={item.description} mode={displayLang} />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* 4. Formula Derivations */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 px-1">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#ECFDF5] text-xs font-bold text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                    4
                  </span>
                  <Sigma className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" />
                  <h3 className="font-display text-base font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                    Formula Derivations ({filteredDerivations.length})
                  </h3>
                </div>
                <div className="space-y-3.5">
                  {filteredDerivations.map((deriv) => (
                    <article
                      key={deriv.id}
                      className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        {deriv.section && (
                          <span className="rounded-md bg-[#ECFDF5] px-2 py-0.5 font-mono text-[10px] font-bold text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                            Sec {deriv.section}
                          </span>
                        )}
                        <h4 className="font-display text-base font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                          {displayLang === 'om' ? deriv.title.om : deriv.title.en}
                        </h4>
                      </div>
                      {displayLang === 'both' && (
                        <p className="mt-0.5 text-xs font-medium text-[#875F10] dark:text-[#E2B857]">
                          {deriv.title.om}
                        </p>
                      )}
                      <ol className="mt-3.5 space-y-2.5">
                        {deriv.steps.map((step) => (
                          <li
                            key={step.step_number}
                            className="rounded-2xl border border-[#E6EEE9] bg-[#F8FBF9] p-3.5 dark:border-[#1E352D] dark:bg-[#0D1A15]"
                          >
                            <div className="flex items-start gap-2.5">
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#065F46] text-[11px] font-bold text-white dark:bg-[#10B981] dark:text-[#04231A]">
                                {step.step_number}
                              </span>
                              <BilingualTextBlock text={step.explanation} mode={displayLang} className="flex-1" />
                            </div>
                            <div className="mt-2.5 overflow-x-auto rounded-xl bg-white px-3 py-2.5 text-[#0E1F19] ring-1 ring-[#E2EAE5] dark:bg-[#11201B] dark:text-[#EDF4F0] dark:ring-[#223B32]">
                              <MathTex latex={step.equation} display={true} className="text-sm sm:text-base" />
                            </div>
                          </li>
                        ))}
                      </ol>
                    </article>
                  ))}
                </div>
              </section>

              {/* 5. Unit Cancellations */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 px-1">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#ECFDF5] text-xs font-bold text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                    5
                  </span>
                  <Scale className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" />
                  <h3 className="font-display text-base font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                    Unit Cancellations ({filteredUnitCancels.length})
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
                  {filteredUnitCancels.map((u) => (
                    <article
                      key={u.id}
                      className="flex flex-col rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          {u.section && (
                            <span className="mb-1 inline-block rounded-md bg-[#ECFDF5] px-2 py-0.5 font-mono text-[10px] font-bold text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                              Sec {u.section}
                            </span>
                          )}
                          <h4 className="font-display text-sm font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
                            {u.title}
                          </h4>
                        </div>
                        <span className="rounded-lg bg-[#FEF3C7] px-2.5 py-1 font-mono text-[11px] font-bold text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]">
                          → {u.resulting_unit}
                        </span>
                      </div>
                      <BilingualTextBlock text={u.explanation} mode={displayLang} className="mt-2.5" />
                      <div className="mt-3 overflow-x-auto rounded-2xl border border-[#E2EAE5] bg-[#F7FAF8] px-3 py-3 text-[#065F46] dark:border-[#1E352D] dark:bg-[#0A1411] dark:text-[#6EE7B7]">
                        <MathTex latex={u.equation} display={true} className="text-sm sm:text-base" />
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
