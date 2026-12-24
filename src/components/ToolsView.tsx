import React from 'react';
import {
  ArrowLeft,
  BookCheck,
  Calculator,
  CalendarCheck2,
  ChevronRight,
  HelpCircle,
  Smile,
  Sparkles,
} from 'lucide-react';
import { TOOLS_TEXTS, type ToolId } from '../data/quranToolsData';
import type { Language } from '../types';
import { HifzPlanTool } from './tools/HifzPlanTool';
import { HifzTestTool } from './tools/HifzTestTool';
import { KhatmCalculator } from './tools/KhatmCalculator';
import { KidsQuranTool } from './tools/KidsQuranTool';
import { NamesOfAllahTool } from './tools/NamesOfAllahTool';
import { QuranQuizTool } from './tools/QuranQuizTool';

interface ToolsViewProps {
  lang: Language;
  hijriOffset: number;
  activeTool: ToolId | null;
  onSelectTool: (tool: ToolId | null) => void;
  onClose: () => void;
}

const TOOL_ITEMS: {
  id: ToolId;
  icon: React.FC<{ className?: string }>;
  tone: string;
}[] = [
  {
    id: 'khatm_calc',
    icon: Calculator,
    tone: 'bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]',
  },
  {
    id: 'quran_quiz',
    icon: HelpCircle,
    tone: 'bg-[#FEF3C7] text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]',
  },
  {
    id: 'hifz_test',
    icon: BookCheck,
    tone: 'bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]',
  },
  {
    id: 'hifz_plan',
    icon: CalendarCheck2,
    tone: 'bg-[#FEF3C7] text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]',
  },
  {
    id: 'kids_quran',
    icon: Smile,
    tone: 'bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]',
  },
  {
    id: 'names_99',
    icon: Sparkles,
    tone: 'bg-[#FEF3C7] text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]',
  },
];

export const ToolsView: React.FC<ToolsViewProps> = ({
  lang,
  hijriOffset,
  activeTool,
  onSelectTool,
  onClose,
}) => {
  const tt = TOOLS_TEXTS[lang];

  return (
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => (activeTool ? onSelectTool(null) : onClose())}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#EBF1EE] px-3 text-xs font-semibold text-[#065F46] transition-colors hover:bg-[#DCE6E0] dark:bg-[#182C25] dark:text-[#34D399] dark:hover:bg-[#223B32] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{activeTool ? tt.backToTools : tt.backToApp}</span>
          </button>

          <h1
            dir="auto"
            className="font-display text-2xl font-semibold tracking-tight text-[#0E1F19] dark:text-[#EDF4F0]"
          >
            {activeTool ? tt.tools[activeTool].title : tt.hubTitle}
          </h1>
          <p className="text-sm text-[#5A7269] dark:text-[#8BA69B]">
            {activeTool ? tt.tools[activeTool].subtitle : tt.hubSubtitle}
          </p>
        </div>
      </div>

      {/* Hub Grid */}
      {!activeTool && (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOL_ITEMS.map(({ id, icon: Icon, tone }) => {
            const meta = tt.tools[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTool(id)}
                className="group flex flex-col justify-between rounded-3xl border border-[#D7E2DC] bg-white p-5 text-start transition-all hover:border-[#065F46]/45 hover:shadow-sm active:scale-[0.99] dark:border-[#223B32] dark:bg-[#11201B] dark:hover:border-[#34D399]/40 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tone}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <ChevronRight className="h-5 w-5 text-[#789087] transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5 dark:text-[#8BA69B]" />
                </div>

                <div className="mt-4">
                  <h2
                    dir="rtl"
                    className="font-serif text-xl font-bold text-[#0E1F19] dark:text-[#EDF4F0]"
                  >
                    {meta.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#5A7269] dark:text-[#8BA69B]">
                    {meta.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Tool Renderer */}
      {activeTool === 'khatm_calc' && (
        <KhatmCalculator lang={lang} hijriOffset={hijriOffset} />
      )}
      {activeTool === 'quran_quiz' && <QuranQuizTool lang={lang} />}
      {activeTool === 'hifz_test' && <HifzTestTool lang={lang} />}
      {activeTool === 'hifz_plan' && (
        <HifzPlanTool lang={lang} hijriOffset={hijriOffset} />
      )}
      {activeTool === 'kids_quran' && <KidsQuranTool lang={lang} />}
      {activeTool === 'names_99' && <NamesOfAllahTool lang={lang} />}
    </div>
  );
};
