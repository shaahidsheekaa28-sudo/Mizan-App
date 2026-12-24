import React, { useEffect } from 'react';
import {
  BadgeHelp,
  BookMarked,
  Calculator,
  CalendarCheck2,
  ClipboardCheck,
  CreditCard,
  PlayCircle,
  TrendingUp,
  WifiOff,
  X,
} from 'lucide-react';
import {
  STUDY_HUB_BADGES,
  STUDY_HUB_ORDER,
  STUDY_HUB_TEXTS,
  type StudyHubItemId,
} from '../data/studyHubData';
import type { Language } from '../types';

interface StudyMenuDrawerProps {
  open: boolean;
  lang: Language;
  activeItem: StudyHubItemId;
  onSelect: (id: StudyHubItemId) => void;
  onClose: () => void;
}

export const STUDY_ITEM_ICONS: Record<StudyHubItemId, React.FC<{ className?: string }>> = {
  interactive_demo: PlayCircle,
  national_exams: ClipboardCheck,
  free_notes: BookMarked,
  exercise_solver: Calculator,
  study_planner: CalendarCheck2,
  my_progress: TrendingUp,
  pricing: CreditCard,
  help_guide: BadgeHelp,
};

export const StudyMenuDrawer: React.FC<StudyMenuDrawerProps> = ({
  open,
  lang,
  activeItem,
  onSelect,
  onClose,
}) => {
  const st = STUDY_HUB_TEXTS[lang];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label={st.menuTitle}>
      {/* Scrim Backdrop */}
      <div
        className="fixed inset-0 bg-[#0A1411]/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-[min(320px,88vw)] flex-col border-e border-[#D7E2DC] bg-white shadow-2xl dark:border-[#223B32] dark:bg-[#11201B]">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#EBF1EE] px-4 py-4 dark:border-[#1C322A]">
          <div className="min-w-0">
            <h2 className="font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
              {st.menuTitle}
            </h2>
            <p className="mt-0.5 text-xs text-[#5A7269] dark:text-[#8BA69B]">
              {st.menuSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={st.closeMenu}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#425A51] transition-colors hover:bg-[#EBF1EE] dark:text-[#A9C0B6] dark:hover:bg-[#182C25] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 8 Navigation Menu Items */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3" aria-label={st.menuTitle}>
          {STUDY_HUB_ORDER.map((id) => {
            const Icon = STUDY_ITEM_ICONS[id];
            const meta = st.items[id];
            const badge = STUDY_HUB_BADGES[id];
            const isActive = activeItem === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onSelect(id);
                  onClose();
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex min-h-[48px] w-full items-center justify-between gap-2.5 rounded-2xl px-3 py-2.5 text-start transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#D6EFE5] text-[#044E3A] shadow-xs dark:bg-[#143B2E] dark:text-[#34D399]'
                    : 'text-[#0E1F19] hover:bg-[#F4F7F5] dark:text-[#EDF4F0] dark:hover:bg-[#182C25]'
                }`}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                        : 'bg-[#EBF1EE] text-[#065F46] group-hover:bg-[#DCE6E0] dark:bg-[#182C25] dark:text-[#34D399]'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">
                      {meta.label}
                    </span>
                    <span
                      className={`block truncate text-[11px] ${
                        isActive
                          ? 'text-[#044E3A]/80 dark:text-[#6EE7B7]/85'
                          : 'text-[#5A7269] dark:text-[#8BA69B]'
                      }`}
                    >
                      {meta.subtitle}
                    </span>
                  </span>
                </span>

                {badge && (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide whitespace-nowrap ${
                      badge.tone === 'free'
                        ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                        : 'bg-[#FEF3C7] text-[#875F10] ring-1 ring-[#D97706]/25 dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                    }`}
                  >
                    {badge.label}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer Offline Assurance */}
        <div className="border-t border-[#EBF1EE] px-4 py-3 dark:border-[#1C322A]">
          <div className="flex items-center gap-2 rounded-xl bg-[#F4F7F5] px-3 py-2 text-xs font-medium text-[#425A51] dark:bg-[#0D1A15] dark:text-[#A9C0B6]">
            <WifiOff className="h-3.5 w-3.5 shrink-0 text-[#065F46] dark:text-[#34D399]" />
            <span>{st.offlineBadge}</span>
          </div>
        </div>
      </aside>
    </div>
  );
};
