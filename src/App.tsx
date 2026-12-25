import React, { useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  BookOpen,
  CalendarDays,
  FolderOpen,
  Globe,
  GraduationCap,
  Home,
  LayoutGrid,
  Lock,
  Menu,
  Moon,
  Settings,
  Sun,
  Unlock,
  Users,
  WifiOff,
} from 'lucide-react';
import { CalendarModal } from './components/CalendarModal';
import { EducationView, type EducationSubTab } from './components/EducationView';
import { HifzView } from './components/HifzView';
import { HomeDashboard } from './components/HomeDashboard';
import { LibraryView } from './components/LibraryView';
import { LoginScreen } from './components/LoginScreen';
import { ParentReportModal } from './components/ParentReportModal';
import { PinLockModal, type PinModalMode } from './components/PinLockModal';
import { SettingsBackupModal } from './components/SettingsBackupModal';
import { StudentsView, type StudentsSubTab } from './components/StudentsView';
import { StudyHubView } from './components/StudyHubView';
import { StudyMenuDrawer } from './components/StudyMenuDrawer';
import { ToolsView } from './components/ToolsView';
import { createImlaCurriculumResources, IMLA_MIGRATION_FLAG } from './data/imlaCurriculum';
import { TOOLS_TEXTS, type ToolId } from './data/quranToolsData';
import { STUDY_HUB_TEXTS, type StudyHubItemId } from './data/studyHubData';
import { createInitialSeed } from './data/sampleData';
import {
  createUserStudents,
  LEGACY_DEMO_STUDENT_IDS,
  LEGACY_DEMO_STUDENT_NAMES,
  STUDENTS_ROSTER_MIGRATION_FLAG,
} from './data/userStudents';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { CALENDAR_TEXTS, getSavedHijriOffset, saveHijriOffset } from './lib/calendar';
import { auth } from './lib/firebase';
import { saveUserProfile } from './lib/firebaseSync';
import {
  deleteLibraryFile,
  loadAppState,
  saveAppState,
  saveLibraryFile,
  type NoorState,
} from './lib/db';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from './lib/i18n';
import { buildParentReport, currentMonthISO, todayISO } from './lib/utils';
import type {
  AppSettings,
  AttendanceStatus,
  ExamScore,
  HifzLog,
  Language,
  LibraryResource,
  NavTab,
  Student,
  TimetableSlot,
} from './types';

const BRAND_ICON = '/pwa-192x192.png';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('noor_lang');
    if (saved === 'om' || saved === 'ar' || saved === 'en' || saved === 'am') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'om';
}

function getInitialDark(): boolean {
  try {
    const saved = localStorage.getItem('noor_theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  } catch {
    return false;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [isDark, setIsDark] = useState<boolean>(getInitialDark);
  const [state, setState] = useState<NoorState | null>(null);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [toolsOpen, setToolsOpen] = useState(false);
  const [activeTool, setActiveTool] = useState<ToolId | null>(null);
  const [studyHubOpen, setStudyHubOpen] = useState(false);
  const [menuDrawerOpen, setMenuDrawerOpen] = useState(false);
  const [studyHubItem, setStudyHubItem] = useState<StudyHubItemId>('exercise_solver');
  const [studentsSubTab, setStudentsSubTab] = useState<StudentsSubTab>('directory');
  const [educationSubTab, setEducationSubTab] = useState<EducationSubTab>('scores');
  const [addStudentTrigger, setAddStudentTrigger] = useState(0);

  const [isLocked, setIsLocked] = useState(false);
  const [pinModal, setPinModal] = useState<{ open: boolean; mode: PinModalMode }>({
    open: false,
    mode: 'unlock',
  });
  const pendingActionRef = useRef<(() => void) | null>(null);

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [hijriOffset, setHijriOffset] = useState<number>(getSavedHijriOffset);
  const [reportStudent, setReportStudent] = useState<Student | null>(null);
  const [toast, setToast] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);
  const [logoFallback, setLogoFallback] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [offlineBypass, setOfflineBypass] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('mizan_offline_bypass') === '1';
    } catch {
      return false;
    }
  });

  const isOnline = useOnlineStatus();
  const t = TRANSLATIONS[lang];

  // Track Firebase authentication state so signed-out users see LoginScreen first
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setAuthUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        void saveUserProfile(nextUser).catch(() => {
          // Non-blocking if offline or rules aren't published yet
        });
      } else {
        setSettingsOpen(false);
        setCalendarOpen(false);
        setMenuDrawerOpen(false);
      }
    });
    return unsub;
  }, []);

  // Sync HTML lang, dir (automatic RTL for Arabic), and theme-color
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('noor_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0A1411' : '#065F46');
    }
    try {
      localStorage.setItem('noor_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  // Close language dropdown on outside click or Escape
  useEffect(() => {
    if (!langMenuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [langMenuOpen]);

  // Load persisted IndexedDB state or seed on first run
  useEffect(() => {
    let active = true;
    const init = async () => {
      const existing = await loadAppState();
      if (existing && active) {
        let hydrated = existing;
        let changed = false;
        try {
          if (localStorage.getItem(IMLA_MIGRATION_FLAG) !== 'done') {
            const existingIds = new Set(hydrated.resources.map((r) => r.id));
            const additions = createImlaCurriculumResources(todayISO()).filter(
              (r) => !existingIds.has(r.id)
            );
            if (additions.length > 0) {
              hydrated = {
                ...hydrated,
                resources: [...hydrated.resources, ...additions],
              };
              changed = true;
            }
            localStorage.setItem(IMLA_MIGRATION_FLAG, 'done');
          }

          if (localStorage.getItem(STUDENTS_ROSTER_MIGRATION_FLAG) !== 'done') {
            const removedDemoIds = new Set<string>();
            const keptStudents = hydrated.students.filter((s) => {
              const isLegacyDemo =
                LEGACY_DEMO_STUDENT_IDS.has(s.id) && LEGACY_DEMO_STUDENT_NAMES.has(s.fullName);
              if (isLegacyDemo) {
                removedDemoIds.add(s.id);
                return false;
              }
              return true;
            });

            const keptIds = new Set(keptStudents.map((s) => s.id));
            const keptNames = new Set(keptStudents.map((s) => s.fullName.trim().toLowerCase()));
            const newRoster = createUserStudents(todayISO()).filter(
              (s) => !keptIds.has(s.id) && !keptNames.has(s.fullName.trim().toLowerCase())
            );

            if (removedDemoIds.size > 0 || newRoster.length > 0) {
              hydrated = {
                ...hydrated,
                students: [...keptStudents, ...newRoster],
                attendance: hydrated.attendance.filter((a) => !removedDemoIds.has(a.studentId)),
                fees: hydrated.fees.filter((f) => !removedDemoIds.has(f.studentId)),
                hifzLogs: hydrated.hifzLogs.filter((h) => !removedDemoIds.has(h.studentId)),
                scores: hydrated.scores.filter((sc) => !removedDemoIds.has(sc.studentId)),
              };
              changed = true;
            }
            localStorage.setItem(STUDENTS_ROSTER_MIGRATION_FLAG, 'done');
          }

          if (changed) {
            await saveAppState(hydrated);
          }
        } catch {
          // Ignore storage quota errors for migration flags
        }
        if (active) {
          setState(hydrated);
          setIsLocked(Boolean(hydrated.settings.pinEnabled && hydrated.settings.pinHash));
        }
        return;
      }
      const { state: seeded, pdfBlobs } = createInitialSeed();
      await Promise.all(
        Object.entries(pdfBlobs).map(([id, blob]) => saveLibraryFile(id, blob))
      );
      await saveAppState(seeded);
      try {
        localStorage.setItem(IMLA_MIGRATION_FLAG, 'done');
        localStorage.setItem(STUDENTS_ROSTER_MIGRATION_FLAG, 'done');
      } catch {
        // Ignore storage errors
      }
      if (active) {
        setState(seeded);
        setIsLocked(false);
      }
    };
    void init();
    return () => {
      active = false;
    };
  }, []);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2600);
  }, []);

  const handleChangeHijriOffset = useCallback((offset: number) => {
    const clamped = Math.max(-2, Math.min(2, Math.round(offset)));
    setHijriOffset(clamped);
    saveHijriOffset(clamped);
  }, []);

  useEffect(() => {
    const onOfflineReady = () => {
      notify(CALENDAR_TEXTS[lang].offlineReadyToast);
    };
    window.addEventListener('mizan-offline-ready', onOfflineReady);
    return () => window.removeEventListener('mizan-offline-ready', onOfflineReady);
  }, [lang, notify]);

  const updateState = useCallback((updater: (prev: NoorState) => NoorState) => {
    setState((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      void saveAppState(next);
      return next;
    });
  }, []);

  const requireUnlock = useCallback(
    (action: () => void) => {
      if (state?.settings.pinEnabled && isLocked) {
        pendingActionRef.current = action;
        setPinModal({ open: true, mode: 'unlock' });
        return;
      }
      action();
    },
    [state?.settings.pinEnabled, isLocked]
  );

  const handlePinToggleClick = () => {
    if (!state) return;
    if (!state.settings.pinEnabled) {
      setPinModal({ open: true, mode: 'setup' });
    } else if (isLocked) {
      setPinModal({ open: true, mode: 'unlock' });
    } else {
      setIsLocked(true);
      notify(t.security.pinLocked);
    }
  };

  const handlePinUpdated = (newHash: string, enabled: boolean) => {
    updateState((prev) => ({
      ...prev,
      settings: { ...prev.settings, pinHash: newHash, pinEnabled: enabled },
    }));
    setIsLocked(enabled);
    notify(enabled ? t.security.pinSaved : t.security.pinDisabled);
  };

  const handleNavigate = (tab: NavTab, sub?: string) => {
    setToolsOpen(false);
    setActiveTool(null);
    setStudyHubOpen(false);
    setActiveTab(tab);
    if (tab === 'students' && (sub === 'directory' || sub === 'attendance' || sub === 'fees')) {
      setStudentsSubTab(sub);
    }
    if (tab === 'education' && (sub === 'scores' || sub === 'timetable')) {
      setEducationSubTab(sub);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTools = (tool?: ToolId) => {
    setStudyHubOpen(false);
    setActiveTool(tool ?? null);
    setToolsOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStudyHub = (item?: StudyHubItemId) => {
    setToolsOpen(false);
    setActiveTool(null);
    if (item) setStudyHubItem(item);
    setStudyHubOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickAddStudent = () => {
    requireUnlock(() => {
      setActiveTab('students');
      setStudentsSubTab('directory');
      setAddStudentTrigger((n) => n + 1);
    });
  };

  // Data mutation handlers
  const handleSaveStudent = (student: Student) => {
    updateState((prev) => {
      const exists = prev.students.some((s) => s.id === student.id);
      return {
        ...prev,
        students: exists
          ? prev.students.map((s) => (s.id === student.id ? student : s))
          : [...prev.students, student],
      };
    });
  };

  const handleDeleteStudent = (studentId: string) => {
    updateState((prev) => ({
      ...prev,
      students: prev.students.filter((s) => s.id !== studentId),
      attendance: prev.attendance.filter((a) => a.studentId !== studentId),
      fees: prev.fees.filter((f) => f.studentId !== studentId),
      hifzLogs: prev.hifzLogs.filter((h) => h.studentId !== studentId),
      scores: prev.scores.filter((sc) => sc.studentId !== studentId),
    }));
  };

  const handleSetAttendance = (date: string, studentId: string, status: AttendanceStatus) => {
    const id = `${date}_${studentId}`;
    updateState((prev) => {
      const rest = prev.attendance.filter((a) => a.id !== id);
      return { ...prev, attendance: [...rest, { id, date, studentId, status }] };
    });
  };

  const handleMarkAllPresent = (date: string, studentIds: string[]) => {
    const idSet = new Set(studentIds);
    updateState((prev) => {
      const kept = prev.attendance.filter((a) => !(a.date === date && idSet.has(a.studentId)));
      const added = studentIds.map((studentId) => ({
        id: `${date}_${studentId}`,
        date,
        studentId,
        status: 'present' as AttendanceStatus,
      }));
      return { ...prev, attendance: [...kept, ...added] };
    });
  };

  const handleToggleFee = (month: string, studentId: string) => {
    const id = `${month}_${studentId}`;
    updateState((prev) => {
      const existing = prev.fees.find((f) => f.id === id);
      const nextStatus = existing?.status === 'paid' ? 'unpaid' : 'paid';
      const rest = prev.fees.filter((f) => f.id !== id);
      return {
        ...prev,
        fees: [
          ...rest,
          {
            id,
            month,
            studentId,
            status: nextStatus,
            amount: prev.settings.monthlyFeeAmount,
            updatedAt: todayISO(),
          },
        ],
      };
    });
  };

  const handleAddHifzLog = (log: HifzLog) => {
    updateState((prev) => ({ ...prev, hifzLogs: [log, ...prev.hifzLogs] }));
  };

  const handleDeleteHifzLog = (id: string) => {
    updateState((prev) => ({ ...prev, hifzLogs: prev.hifzLogs.filter((h) => h.id !== id) }));
  };

  const handleSaveScore = (score: ExamScore) => {
    updateState((prev) => {
      const rest = prev.scores.filter((s) => s.id !== score.id);
      return { ...prev, scores: [...rest, score] };
    });
  };

  const handleDeleteScore = (id: string) => {
    updateState((prev) => ({ ...prev, scores: prev.scores.filter((s) => s.id !== id) }));
  };

  const handleSaveSlot = (slot: TimetableSlot) => {
    updateState((prev) => {
      const exists = prev.timetable.some((s) => s.id === slot.id);
      return {
        ...prev,
        timetable: exists
          ? prev.timetable.map((s) => (s.id === slot.id ? slot : s))
          : [...prev.timetable, slot],
      };
    });
  };

  const handleDeleteSlot = (id: string) => {
    updateState((prev) => ({ ...prev, timetable: prev.timetable.filter((s) => s.id !== id) }));
  };

  const handleAddResource = async (resource: LibraryResource, fileBlob?: Blob) => {
    if (fileBlob) {
      await saveLibraryFile(resource.id, fileBlob);
    }
    updateState((prev) => ({ ...prev, resources: [resource, ...prev.resources] }));
  };

  const handleRenameResource = (id: string, newTitle: string) => {
    updateState((prev) => ({
      ...prev,
      resources: prev.resources.map((r) =>
        r.id === id ? { ...r, title: newTitle, updatedAt: todayISO() } : r
      ),
    }));
  };

  const handleDeleteResource = async (id: string) => {
    await deleteLibraryFile(id);
    updateState((prev) => ({ ...prev, resources: prev.resources.filter((r) => r.id !== id) }));
  };

  const handleUpdateSettings = (next: AppSettings) => {
    updateState((prev) => ({ ...prev, settings: next }));
  };

  const handleRestoreState = (restored: NoorState) => {
    setState(restored);
    void saveAppState(restored);
    setIsLocked(Boolean(restored.settings.pinEnabled && restored.settings.pinHash));
  };

  const navItems: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'students', label: t.nav.students, icon: Users },
    { id: 'hifz', label: t.nav.hifz, icon: BookOpen },
    { id: 'education', label: t.nav.education, icon: GraduationCap },
    { id: 'library', label: t.nav.library, icon: FolderOpen },
  ];

  const activeLangMeta = LANGUAGE_OPTIONS.find((l) => l.code === lang) ?? LANGUAGE_OPTIONS[0];

  const parentReportText =
    state && reportStudent
      ? buildParentReport({
          student: reportStudent,
          centerName: state.settings.centerName,
          month: currentMonthISO(),
          attendance: state.attendance,
          fee: state.fees.find(
            (f) => f.studentId === reportStudent.id && f.month === currentMonthISO()
          ),
          hifzLogs: state.hifzLogs,
          scores: state.scores,
          t,
          lang,
        })
      : '';

  if (!authReady) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#F4F7F5] text-[#0E1F19] dark:bg-[#0A1411] dark:text-[#EDF4F0]">
        <img
          src={logoFallback ? '/icon.svg' : BRAND_ICON}
          alt={t.appName}
          onError={() => setLogoFallback(true)}
          className="h-14 w-14 rounded-2xl object-cover shadow-md"
        />
        <p className="font-display text-sm font-medium text-[#5A7269] dark:text-[#8BA69B]">
          {t.common.loading}
        </p>
      </div>
    );
  }

  if (!authUser && !offlineBypass) {
    return (
      <LoginScreen
        lang={lang}
        isDark={isDark}
        onChangeLang={setLang}
        onToggleTheme={() => setIsDark((d) => !d)}
        onSignedIn={(user) => {
          try {
            sessionStorage.removeItem('mizan_offline_bypass');
          } catch {
            // ignore
          }
          setOfflineBypass(false);
          setAuthUser(user);
          setActiveTab('home');
          setToolsOpen(false);
          setStudyHubOpen(false);
        }}
        onContinueOffline={() => {
          try {
            sessionStorage.setItem('mizan_offline_bypass', '1');
          } catch {
            // ignore
          }
          setOfflineBypass(true);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F7F5] text-[#0E1F19] dark:bg-[#0A1411] dark:text-[#EDF4F0]">
      {/* Compact Sticky Top App Bar (52px mobile, 64px desktop) */}
      <header className="sticky top-0 z-30 border-b border-[#D7E2DC] bg-white/95 backdrop-blur-md dark:border-[#1E352D] dark:bg-[#11201B]/95">
        <div className="mx-auto flex h-[52px] max-w-6xl items-center justify-between gap-4 px-3 sm:px-5 lg:h-16 lg:gap-8 lg:px-6">
          {/* Zone 1: Menu Drawer Button + Single-line Brand Wordmark */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMenuDrawerOpen(true)}
              aria-label={STUDY_HUB_TEXTS[lang].openMenu}
              title={STUDY_HUB_TEXTS[lang].menuTitle}
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                studyHubOpen
                  ? 'bg-[#D6EFE5] text-[#044E3A] dark:bg-[#143B2E] dark:text-[#34D399]'
                  : 'text-[#425A51] hover:bg-[#EBF1EE] dark:text-[#A9C0B6] dark:hover:bg-[#182C25]'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="flex shrink-0 items-center gap-2.5 whitespace-nowrap cursor-pointer"
            >
              {!logoFallback ? (
                <img
                  src={BRAND_ICON}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFallback(true)}
                  className="h-8 w-8 rounded-lg object-cover"
                />
              ) : (
                <img
                  src="/icon.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-8 w-8 rounded-lg"
                />
              )}
              <span className="font-display text-base font-semibold tracking-tight text-[#0E1F19] whitespace-nowrap sm:text-lg dark:text-[#EDF4F0]">
                {t.appName}
              </span>
            </button>
          </div>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {navItems.map((item) => {
              const active = !toolsOpen && !studyHubOpen && activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex h-16 items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#065F46] dark:text-[#34D399]'
                      : 'text-[#425A51] hover:text-[#0E1F19] dark:text-[#A9C0B6] dark:hover:text-[#EDF4F0]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#065F46] dark:bg-[#34D399]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Compact Language Switcher, PIN Lock, Theme & Settings */}
          <div className="flex shrink-0 items-center gap-1">
            {/* 4-Language Switcher */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((o) => !o)}
                aria-haspopup="menu"
                aria-expanded={langMenuOpen}
                aria-label={t.common.language}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-2.5 text-xs font-semibold text-[#0E1F19] transition-colors hover:bg-[#E3ECE7] dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] dark:hover:bg-[#223B32] whitespace-nowrap cursor-pointer"
              >
                <Globe className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" />
                <span>{activeLangMeta.short}</span>
              </button>
              {langMenuOpen && (
                <div
                  role="menu"
                  className="absolute end-0 mt-2 w-44 overflow-hidden rounded-2xl border border-[#D7E2DC] bg-white p-1.5 shadow-xl dark:border-[#223B32] dark:bg-[#11201B] animate-fade-in"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={opt.code === lang}
                      onClick={() => {
                        setLang(opt.code);
                        setLangMenuOpen(false);
                      }}
                      className={`flex min-h-[42px] w-full items-center justify-between rounded-xl px-3 text-sm font-medium transition-colors cursor-pointer ${
                        opt.code === lang
                          ? 'bg-[#D6EFE5] text-[#044E3A] dark:bg-[#143B2E] dark:text-[#34D399]'
                          : 'text-[#0E1F19] hover:bg-[#F4F7F5] dark:text-[#EDF4F0] dark:hover:bg-[#182C25]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="text-[11px] opacity-70">{opt.short}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Islamic Tools (أدوات) Button */}
            <button
              type="button"
              onClick={() => handleOpenTools()}
              aria-label={TOOLS_TEXTS[lang].hubTitle}
              title={TOOLS_TEXTS[lang].hubTitle}
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                toolsOpen
                  ? 'bg-[#D6EFE5] text-[#044E3A] dark:bg-[#143B2E] dark:text-[#34D399]'
                  : 'text-[#425A51] hover:bg-[#EBF1EE] dark:text-[#A9C0B6] dark:hover:bg-[#182C25]'
              }`}
            >
              <LayoutGrid className="h-4.5 w-4.5 text-[#065F46] dark:text-[#34D399]" />
            </button>

            {/* Tri-Calendar Button (Hijri · Ethiopian · Gregorian) */}
            <button
              type="button"
              onClick={() => setCalendarOpen(true)}
              aria-label={CALENDAR_TEXTS[lang].openCalendar}
              title={CALENDAR_TEXTS[lang].title}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[#425A51] transition-colors hover:bg-[#EBF1EE] dark:text-[#A9C0B6] dark:hover:bg-[#182C25] cursor-pointer"
            >
              <CalendarDays className="h-4.5 w-4.5 text-[#065F46] dark:text-[#34D399]" />
            </button>

            {/* Teacher PIN Lock Toggle */}
            <button
              type="button"
              onClick={handlePinToggleClick}
              aria-label={t.security.pinLock}
              title={
                !state?.settings.pinEnabled
                  ? t.security.enablePin
                  : isLocked
                    ? `${t.security.pinLocked} — ${t.security.unlock}`
                    : `${t.security.pinUnlocked} — ${t.security.lockNow}`
              }
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                isLocked
                  ? 'bg-[#925E08]/15 text-[#875F10] dark:bg-[#E2B857]/20 dark:text-[#E2B857]'
                  : 'text-[#425A51] hover:bg-[#EBF1EE] dark:text-[#A9C0B6] dark:hover:bg-[#182C25]'
              }`}
            >
              {isLocked ? <Lock className="h-4.5 w-4.5" /> : <Unlock className="h-4.5 w-4.5" />}
            </button>

            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? t.common.lightMode : t.common.darkMode}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[#425A51] transition-colors hover:bg-[#EBF1EE] dark:text-[#A9C0B6] dark:hover:bg-[#182C25] cursor-pointer"
            >
              {isDark ? <Sun className="h-4.5 w-4.5 text-[#E2B857]" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            {/* Backup & Settings Button */}
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={t.common.settings}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[#425A51] transition-colors hover:bg-[#EBF1EE] dark:text-[#A9C0B6] dark:hover:bg-[#182C25] cursor-pointer"
            >
              <Settings className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="mx-auto max-w-6xl px-3.5 pb-24 pt-5 sm:px-5 lg:px-6 lg:pb-12 lg:pt-7">
        {/* Quiet inline notice when Teacher PIN Lock is engaged */}
        {isLocked && state?.settings.pinEnabled && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D7E2DC] bg-white px-4 py-2.5 text-xs dark:border-[#223B32] dark:bg-[#11201B]">
            <span className="flex items-center gap-2 text-[#425A51] dark:text-[#A9C0B6]">
              <Lock className="h-3.5 w-3.5 shrink-0 text-[#875F10] dark:text-[#E2B857]" />
              <span>{t.common.lockedBanner}</span>
            </span>
            <button
              type="button"
              onClick={() => setPinModal({ open: true, mode: 'unlock' })}
              className="font-semibold text-[#065F46] hover:underline dark:text-[#34D399] whitespace-nowrap cursor-pointer"
            >
              {t.common.unlockToEdit}
            </button>
          </div>
        )}

        {!state ? (
          <div className="py-20 text-center text-sm text-[#5A7269] dark:text-[#8BA69B]">
            {t.common.loading}
          </div>
        ) : (
          <>
            {studyHubOpen ? (
              <StudyHubView
                lang={lang}
                state={state}
                activeItem={studyHubItem}
                onSelectItem={setStudyHubItem}
                onOpenDrawer={() => setMenuDrawerOpen(true)}
                onOpenPdfLibrary={() => handleNavigate('library')}
                onClose={() => setStudyHubOpen(false)}
              />
            ) : toolsOpen ? (
              <ToolsView
                lang={lang}
                hijriOffset={hijriOffset}
                activeTool={activeTool}
                onSelectTool={setActiveTool}
                onClose={() => {
                  setToolsOpen(false);
                  setActiveTool(null);
                }}
              />
            ) : (
              <>
            {activeTab === 'home' && (
              <HomeDashboard
                state={state}
                lang={lang}
                t={t}
                hijriOffset={hijriOffset}
                onOpenCalendar={() => setCalendarOpen(true)}
                onOpenTools={handleOpenTools}
                onOpenStudyHub={handleOpenStudyHub}
                onNavigate={handleNavigate}
                onQuickAddStudent={handleQuickAddStudent}
              />
            )}
            {activeTab === 'students' && (
              <StudentsView
                state={state}
                lang={lang}
                t={t}
                hijriOffset={hijriOffset}
                activeSubTab={studentsSubTab}
                onChangeSubTab={setStudentsSubTab}
                openAddTrigger={addStudentTrigger}
                onSaveStudent={handleSaveStudent}
                onDeleteStudent={handleDeleteStudent}
                onSetAttendance={handleSetAttendance}
                onMarkAllPresent={handleMarkAllPresent}
                onToggleFee={handleToggleFee}
                onOpenParentReport={setReportStudent}
                requireUnlock={requireUnlock}
                onNotify={notify}
              />
            )}
            {activeTab === 'hifz' && (
              <HifzView
                state={state}
                lang={lang}
                t={t}
                hijriOffset={hijriOffset}
                onAddLog={handleAddHifzLog}
                onDeleteLog={handleDeleteHifzLog}
                onOpenTools={handleOpenTools}
                requireUnlock={requireUnlock}
                onNotify={notify}
              />
            )}
            {activeTab === 'education' && (
              <EducationView
                state={state}
                t={t}
                activeSubTab={educationSubTab}
                onChangeSubTab={setEducationSubTab}
                onSaveScore={handleSaveScore}
                onDeleteScore={handleDeleteScore}
                onSaveSlot={handleSaveSlot}
                onDeleteSlot={handleDeleteSlot}
                onOpenParentReport={setReportStudent}
                requireUnlock={requireUnlock}
                onNotify={notify}
              />
            )}
            {activeTab === 'library' && (
              <LibraryView
                state={state}
                t={t}
                onAddResource={handleAddResource}
                onRenameResource={handleRenameResource}
                onDeleteResource={handleDeleteResource}
                requireUnlock={requireUnlock}
                onNotify={notify}
              />
            )}
              </>
            )}
          </>
        )}
      </main>

      {/* Mobile / Tablet 5-Tab Material Design 3 Bottom Navigation Bar (58px + safe area) */}
      <nav
        aria-label="Bottom navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[#D7E2DC] bg-white/95 pb-safe backdrop-blur-md dark:border-[#1E352D] dark:bg-[#11201B]/95 lg:hidden"
      >
        <div className="mx-auto grid h-[58px] max-w-xl grid-cols-5 items-center px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = !toolsOpen && !studyHubOpen && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className="flex h-full min-w-0 flex-col items-center justify-center gap-0.5 px-0.5 cursor-pointer"
              >
                <span
                  className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                    active
                      ? 'bg-[#D6EFE5] text-[#044E3A] dark:bg-[#143B2E] dark:text-[#34D399]'
                      : 'text-[#425A51] dark:text-[#A9C0B6]'
                  }`}
                >
                  <Icon className="h-[19px] w-[19px]" />
                </span>
                <span
                  className={`max-w-full truncate text-[10px] leading-tight whitespace-nowrap ${
                    active
                      ? 'font-semibold text-[#065F46] dark:text-[#34D399]'
                      : 'font-medium text-[#5A7269] dark:text-[#8BA69B]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Offline Connectivity Notice (only shown when disconnected) */}
      {!isOnline && (
        <div className="fixed bottom-16 start-3 z-40 inline-flex items-center gap-2 rounded-xl bg-[#925E08] px-3 py-2 text-xs font-medium text-white shadow-lg lg:bottom-4">
          <WifiOff className="h-3.5 w-3.5 shrink-0" />
          <span>{t.common.offlineNotice}</span>
        </div>
      )}

      {/* Slide-out Study Navigation Menu Drawer */}
      <StudyMenuDrawer
        open={menuDrawerOpen}
        lang={lang}
        activeItem={studyHubItem}
        onSelect={(id) => handleOpenStudyHub(id)}
        onClose={() => setMenuDrawerOpen(false)}
      />

      {/* Action Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 end-3 z-50 rounded-xl bg-[#0E1F19] px-4 py-2.5 text-xs font-medium text-white shadow-xl dark:bg-[#EDF4F0] dark:text-[#0A1411] lg:bottom-5 lg:end-5 animate-fade-in"
        >
          {toast}
        </div>
      )}

      {/* Modals */}
      {state && (
        <>
          <SettingsBackupModal
            open={settingsOpen}
            onClose={() => setSettingsOpen(false)}
            state={state}
            lang={lang}
            isOnline={isOnline}
            isLocked={isLocked}
            isDark={isDark}
            onToggleTheme={() => setIsDark((d) => !d)}
            onOpenCalendar={() => setCalendarOpen(true)}
            onUpdateSettings={handleUpdateSettings}
            onRestoreState={handleRestoreState}
            onOpenPinModal={(mode) => setPinModal({ open: true, mode })}
            onLockNow={() => {
              setIsLocked(true);
              notify(t.security.pinLocked);
            }}
            onNotify={notify}
            requireUnlock={requireUnlock}
            t={t}
          />

          <CalendarModal
            open={calendarOpen}
            onClose={() => setCalendarOpen(false)}
            lang={lang}
            t={t}
            hijriOffset={hijriOffset}
            onChangeHijriOffset={handleChangeHijriOffset}
          />

          <ParentReportModal
            open={!!reportStudent}
            student={reportStudent}
            reportText={parentReportText}
            onClose={() => setReportStudent(null)}
            onCopied={() => notify(t.common.copied)}
            t={t}
          />

          <PinLockModal
            open={pinModal.open}
            mode={pinModal.mode}
            existingPinHash={state.settings.pinHash}
            onClose={() => {
              setPinModal((prev) => ({ ...prev, open: false }));
              pendingActionRef.current = null;
            }}
            onUnlocked={() => {
              setIsLocked(false);
              notify(t.security.pinUnlocked);
              const pending = pendingActionRef.current;
              pendingActionRef.current = null;
              if (pending) pending();
            }}
            onPinUpdated={handlePinUpdated}
            t={t}
          />
        </>
      )}
    </div>
  );
}
