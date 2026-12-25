import React, { useMemo, useState } from 'react';
import {
  Calculator,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  FileCode2,
} from 'lucide-react';
import { MathTex } from '../MathTex';
import {
  downloadJsonFile,
  examplesToMarkdown,
  guideSlug,
  type BilingualText,
  type WorkedExamplesDataset,
} from '../../data/bilingualGuides';

type DisplayLang = 'both' | 'en' | 'om';

interface WorkedExamplesPanelProps {
  dataset: WorkedExamplesDataset;
  displayLang: DisplayLang;
  onNotify?: (type: 'ok' | 'err', text: string) => void;
}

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

export const WorkedExamplesPanel: React.FC<WorkedExamplesPanelProps> = ({
  dataset,
  displayLang,
  onNotify,
}) => {
  const [sectionFilter, setSectionFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'study' | 'markdown'>('study');
  const [copied, setCopied] = useState(false);
  const [openIds, setOpenIds] = useState<string[]>(() =>
    dataset.examples.slice(0, 2).map((e) => e.id)
  );

  const sections = useMemo(
    () => ['All', ...Array.from(new Set(dataset.examples.map((e) => e.section)))],
    [dataset]
  );

  const filtered = useMemo(
    () =>
      sectionFilter === 'All'
        ? dataset.examples
        : dataset.examples.filter((e) => e.section === sectionFilter),
    [dataset, sectionFilter]
  );

  const markdown = useMemo(() => examplesToMarkdown(dataset), [dataset]);

  const filename = `${guideSlug(dataset)}_worked_examples.json`;

  const toggleOpen = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const expandAll = () => setOpenIds(filtered.map((e) => e.id));
  const collapseAll = () => setOpenIds([]);

  const handleDownload = () => {
    downloadJsonFile(dataset, filename);
    onNotify?.('ok', `Downloaded ${filename}`);
  };

  const handleCopyMd = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify?.('err', 'Clipboard access blocked. Please copy manually.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#065F46] dark:text-[#34D399]">
              <Calculator className="h-3.5 w-3.5" />
              <span>{dataset.examples_range}</span>
            </div>
            <h3 className="mt-1 font-display text-base font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
              Worked Examples with Unit Cancellation ({dataset.examples.length})
            </h3>
            <p className="text-xs text-[#5A7269] dark:text-[#8BA69B]">
              Step-by-step calculations showing explicit unit conversions and \cancel{'{}'} dimensional analysis.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode((v) => (v === 'study' ? 'markdown' : 'study'))}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-xs font-semibold text-[#0E1F19] hover:bg-[#E7EFEA] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] cursor-pointer"
            >
              <FileCode2 className="h-3.5 w-3.5" />
              {viewMode === 'study' ? 'Markdown Preview' : 'Interactive View'}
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

        {viewMode === 'study' && (
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6EEE9] pt-3 dark:border-[#1E352D]">
            <div className="flex flex-wrap items-center gap-1.5">
              {sections.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setSectionFilter(sec)}
                  className={`min-h-[32px] rounded-xl px-3 text-xs font-semibold cursor-pointer ${
                    sectionFilter === sec
                      ? 'bg-[#FEF3C7] text-[#875F10] ring-1 ring-[#D97706]/35 dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                      : 'bg-[#F4F7F5] text-[#425A51] dark:bg-[#182C25] dark:text-[#A9C0B6]'
                  }`}
                >
                  {sec === 'All' ? `All (${dataset.examples.length})` : `Sec ${sec}`}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={expandAll}
                className="font-semibold text-[#065F46] hover:underline dark:text-[#34D399] cursor-pointer"
              >
                Expand all
              </button>
              <span className="text-[#9CB2A8]">•</span>
              <button
                type="button"
                onClick={collapseAll}
                className="font-semibold text-[#5A7269] hover:underline dark:text-[#8BA69B] cursor-pointer"
              >
                Collapse all
              </button>
            </div>
          </div>
        )}
      </div>

      {viewMode === 'markdown' ? (
        <div className="rounded-3xl border border-[#D7E2DC] bg-white p-4 dark:border-[#223B32] dark:bg-[#11201B] sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h4 className="font-display text-sm font-bold text-[#0E1F19] dark:text-[#EDF4F0]">
              Markdown Preview ({dataset.examples_range})
            </h4>
            <button
              type="button"
              onClick={handleCopyMd}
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
            {markdown}
          </pre>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((ex) => {
            const isOpen = openIds.includes(ex.id);
            return (
              <article
                key={ex.id}
                className="overflow-hidden rounded-3xl border border-[#D7E2DC] bg-white dark:border-[#223B32] dark:bg-[#11201B]"
              >
                <button
                  type="button"
                  onClick={() => toggleOpen(ex.id)}
                  className="flex w-full items-start justify-between gap-3 p-4 text-start hover:bg-[#F9FCFA] dark:hover:bg-[#152620] sm:p-5 cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-lg bg-[#065F46] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-[#10B981] dark:text-[#04231A]">
                        Example {ex.example_number}
                      </span>
                      <span className="rounded-lg bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-semibold text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                        Sec {ex.section}
                      </span>
                      <span className="rounded-lg bg-[#FEF3C7] px-2 py-0.5 font-mono text-[11px] font-bold text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]">
                        {ex.final_answer}
                      </span>
                    </div>
                    <h4 className="font-display text-sm font-bold text-[#0E1F19] dark:text-[#EDF4F0] sm:text-base">
                      {displayLang === 'om' ? ex.topic.om : ex.topic.en}
                    </h4>
                    {displayLang === 'both' && (
                      <p className="text-xs font-medium text-[#875F10] dark:text-[#E2B857]">
                        {ex.topic.om}
                      </p>
                    )}
                  </div>
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F4F7F5] text-[#425A51] dark:bg-[#182C25] dark:text-[#A9C0B6]">
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="space-y-4 border-t border-[#E6EEE9] p-4 dark:border-[#1E352D] sm:p-5">
                    <div>
                      <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5A7269] dark:text-[#8BA69B]">
                        Problem
                      </p>
                      <BiText text={ex.problem} mode={displayLang} />
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <div className="rounded-2xl border border-[#E6EEE9] bg-[#F8FBF9] p-3.5 dark:border-[#1E352D] dark:bg-[#0D1A15]">
                        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#5A7269] dark:text-[#8BA69B]">
                          Given &amp; Unit Conversions
                        </p>
                        <ul className="space-y-1 font-mono text-xs text-[#183028] dark:text-[#D1E3DA]">
                          {ex.given.map((g, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#065F46] dark:bg-[#34D399]" />
                              <span>{g}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-[#E6EEE9] bg-[#F8FBF9] p-3.5 dark:border-[#1E352D] dark:bg-[#0D1A15]">
                        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#5A7269] dark:text-[#8BA69B]">
                          Formula
                        </p>
                        <div className="overflow-x-auto text-[#065F46] dark:text-[#6EE7B7]">
                          <MathTex latex={ex.formula} display={true} className="text-sm sm:text-base" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#5A7269] dark:text-[#8BA69B]">
                        Steps with Unit Cancellation
                      </p>
                      <ol className="space-y-2.5">
                        {ex.steps_with_unit_cancellation.map((st) => (
                          <li
                            key={st.step}
                            className="rounded-2xl border border-[#E6EEE9] bg-[#F8FBF9] p-3.5 dark:border-[#1E352D] dark:bg-[#0D1A15]"
                          >
                            <div className="flex items-start gap-2.5">
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#065F46] text-[11px] font-bold text-white dark:bg-[#10B981] dark:text-[#04231A]">
                                {st.step}
                              </span>
                              <BiText text={st.explanation} mode={displayLang} className="flex-1" />
                            </div>
                            <div className="mt-2.5 overflow-x-auto rounded-xl bg-white px-3 py-2.5 text-[#0E1F19] ring-1 ring-[#E2EAE5] dark:bg-[#11201B] dark:text-[#EDF4F0] dark:ring-[#223B32]">
                              <MathTex latex={st.equation} display={true} className="text-sm sm:text-base" />
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#065F46]/25 bg-[#ECFDF5] px-4 py-3 dark:border-[#34D399]/30 dark:bg-[#0F2F25]">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-[#6EE7B7]">
                        Final Answer
                      </span>
                      <span className="font-mono text-sm font-extrabold text-[#044E3A] dark:text-[#EDF4F0]">
                        {ex.final_answer}
                      </span>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
