import React from 'react';
import { ArrowLeft, Menu } from 'lucide-react';
import {
  STUDY_HUB_BADGES,
  STUDY_HUB_ORDER,
  STUDY_HUB_TEXTS,
  type StudyHubItemId,
} from '../data/studyHubData';
import type { NoorState } from '../lib/db';
import type { Language } from '../types';
import { ExerciseSolverView } from './study/ExerciseSolverView';
import { FreeNotesLibraryView } from './study/FreeNotesLibraryView';
import { InteractiveDemoView } from './study/InteractiveDemoView';
import { NationalExamsView } from './study/NationalExamsView';
import {
  HelpGuideView,
  MyProgressView,
  PricingView,
  StudyPlannerView,
} from './study/StudyHubSecondaryViews';
import { STUDY_ITEM_ICONS } from './StudyMenuDrawer';

interface StudyHubViewProps {
  lang: Language;
  state: NoorState | null;
  activeItem: StudyHubItemId;
  onSelectItem: (id: StudyHubItemId) => void;
  onOpenDrawer: () => void;
  onOpenPdfLibrary: () => void;
  onClose: () => void;
}

export const StudyHubView: React.FC<StudyHubViewProps> = ({
  lang,
  state,
  activeItem,
  onSelectItem,
  onOpenDrawer,
  onOpenPdfLibrary,
  onClose,
}) => {
  const st = STUDY_HUB_TEXTS[lang];
  const current = st.items[activeItem];
  const currentBadge = STUDY_HUB_BADGES[activeItem];

  return (
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#EBF1EE] px-3 text-xs font-semibold text-[#065F46] transition-colors hover:bg-[#DCE6E0] dark:bg-[#182C25] dark:text-[#34D399] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
              <span>{st.backToApp}</span>
            </button>
            <button
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#D7E2DC] bg-white px-3 text-xs font-semibold text-[#0E1F19] hover:bg-[#F4F7F5] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0] cursor-pointer"
            >
              <Menu className="h-3.5 w-3.5 text-[#065F46] dark:text-[#34D399]" />
              <span>{st.menuTitle}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-[#0E1F19] dark:text-[#EDF4F0]">
              {current.label}
            </h1>
            {currentBadge && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide ${
                  currentBadge.tone === 'free'
                    ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                    : 'bg-[#FEF3C7] text-[#875F10] ring-1 ring-[#D97706]/25 dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                }`}
              >
                {currentBadge.label}
              </span>
            )}
          </div>
          <p className="text-sm text-[#5A7269] dark:text-[#8BA69B]">{current.subtitle}</p>
        </div>
      </div>

      {/* Horizontal Quick-Switch Menu Strip */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {STUDY_HUB_ORDER.map((id) => {
          const Icon = STUDY_ITEM_ICONS[id];
          const active = activeItem === id;
          const badge = STUDY_HUB_BADGES[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectItem(id)}
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-2xl border px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'border-[#065F46] bg-[#D6EFE5] text-[#044E3A] dark:border-[#34D399] dark:bg-[#143B2E] dark:text-[#34D399]'
                  : 'border-[#D7E2DC] bg-white text-[#425A51] hover:bg-[#F4F7F5] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#A9C0B6]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{st.items[id].label}</span>
              {badge && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${
                    badge.tone === 'free'
                      ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                      : 'bg-[#FEF3C7] text-[#875F10] dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                  }`}
                >
                  {badge.label}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Section View */}
      {activeItem === 'interactive_demo' && (
        <InteractiveDemoView lang={lang} onSelectItem={onSelectItem} />
      )}
      {activeItem === 'national_exams' && <NationalExamsView lang={lang} />}
      {activeItem === 'free_notes' && (
        <FreeNotesLibraryView lang={lang} onOpenPdfLibrary={onOpenPdfLibrary} />
      )}
      {activeItem === 'exercise_solver' && <ExerciseSolverView lang={lang} />}
      {activeItem === 'study_planner' && <StudyPlannerView lang={lang} />}
      {activeItem === 'my_progress' && (
        <MyProgressView lang={lang} state={state} onSelectItem={onSelectItem} />
      )}
      {activeItem === 'pricing' && <PricingView lang={lang} />}
      {activeItem === 'help_guide' && <HelpGuideView lang={lang} />}
    </div>
  );
};
