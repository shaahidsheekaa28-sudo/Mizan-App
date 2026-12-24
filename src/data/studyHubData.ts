import type { Language } from '../types';

export type StudyHubItemId =
  | 'interactive_demo'
  | 'national_exams'
  | 'free_notes'
  | 'exercise_solver'
  | 'study_planner'
  | 'my_progress'
  | 'pricing'
  | 'help_guide';

export const STUDY_HUB_ORDER: StudyHubItemId[] = [
  'interactive_demo',
  'national_exams',
  'free_notes',
  'exercise_solver',
  'study_planner',
  'my_progress',
  'pricing',
  'help_guide',
];

export const STUDY_HUB_BADGES: Partial<Record<StudyHubItemId, { label: string; tone: 'free' | 'esslce' }>> = {
  interactive_demo: { label: 'FREE', tone: 'free' },
  national_exams: { label: 'ESSLCE', tone: 'esslce' },
};

export const ESSCLCE_STORAGE_KEY = 'mizan_esslce_stats_v1';
export const NOTES_BOOKMARK_KEY = 'mizan_free_notes_bookmarks_v1';
export const STUDY_PLANNER_KEY = 'mizan_study_planner_v1';

export interface StudyHubText {
  menuTitle: string;
  menuSubtitle: string;
  openMenu: string;
  closeMenu: string;
  backToApp: string;
  offlineBadge: string;
  items: Record<StudyHubItemId, { label: string; subtitle: string }>;
  solver: {
    tabLinear: string;
    tabQuadratic: string;
    tabPhysics: string;
    tabPercent: string;
    tabExamples: string;
    solveBtn: string;
    stepsTitle: string;
    resultLabel: string;
    resetBtn: string;
    searchExamples: string;
  };
  exams: {
    allSubjects: string;
    startExam: string;
    submitExam: string;
    retakeExam: string;
    bestScore: string;
    attempts: string;
    timeLeft: string;
    explanation: string;
  };
  notes: {
    searchPlaceholder: string;
    allSubjects: string;
    savedOnly: string;
    bookmark: string;
    bookmarked: string;
    openPdfLibrary: string;
  };
  planner: {
    addTask: string;
    taskPlaceholder: string;
    subjectLabel: string;
    dayLabel: string;
    minutesLabel: string;
    priorityLabel: string;
    emptyState: string;
    clearDone: string;
    completedLabel: string;
  };
  progress: {
    overallTitle: string;
    esslceBest: string;
    tasksDone: string;
    notesSaved: string;
    namesMemorized: string;
    kidsSurahs: string;
    quizBest: string;
    hifzLogsTotal: string;
    avgScoreLabel: string;
    openSection: string;
  };
  pricing: {
    monthly: string;
    annual: string;
    saveBadge: string;
    popularBadge: string;
    contactNote: string;
  };
  help: {
    searchPlaceholder: string;
    quickStartTitle: string;
    faqTitle: string;
  };
  demo: {
    trySolver: string;
    tryExam: string;
    tryNotes: string;
    tryPlanner: string;
    scorePreviewTitle: string;
  };
}

export const STUDY_HUB_TEXTS: Record<Language, StudyHubText> = {
  om: {
    menuTitle: 'Menu Barnootaa',
    menuSubtitle: 'ESSLCE, Yaadannoo, Exercise Solver & Karoora',
    openMenu: 'Menu bani',
    closeMenu: 'Menu cufi',
    backToApp: 'Gara App deebi’i',
    offlineBadge: 'Offline Hojjeta',
    items: {
      interactive_demo: { label: 'Interactive Demo', subtitle: 'Shaakala bilisaa saffisaan yaali' },
      national_exams: { label: 'National Exams', subtitle: 'Qormaata Biyyaalessaa (ESSLCE)' },
      free_notes: { label: 'Free Notes Library', subtitle: 'Kuusaa yaadannoo fi foormulaa' },
      exercise_solver: { label: 'Exercise Solver', subtitle: 'Deebii tarkaanfii tarkaanfiin' },
      study_planner: { label: 'Study Planner', subtitle: 'Karoora qo’annaa torbanii' },
      my_progress: { label: 'My Progress', subtitle: 'Adeemsaa fi bu’aa qo’annaa' },
      pricing: { label: 'Pricing & Packages', subtitle: 'Gatii fi paakeejiiwwan' },
      help_guide: { label: 'Help & Guide', subtitle: 'Gargaarsaa fi qajeelfama' },
    },
    solver: {
      tabLinear: 'Linear (ax+b=c)',
      tabQuadratic: 'Quadratic',
      tabPhysics: 'Fiiziksii / Keemistirii',
      tabPercent: 'Dhibbeentaa & Ratio',
      tabExamples: 'Fakkeenyota',
      solveBtn: 'Furi (Solve)',
      stepsTitle: 'Tarkaanfiiwwan Furmaataa',
      resultLabel: 'Bu’aa',
      resetBtn: 'Haaromsi',
      searchExamples: 'Fakkeenya barbaadi...',
    },
    exams: {
      allSubjects: 'Gosa hunda',
      startExam: 'Qormaata jalqabi',
      submitExam: 'Xumuri & ilaali',
      retakeExam: 'Irra deebi’i',
      bestScore: 'Qabxii olaanaa',
      attempts: 'Yaalii',
      timeLeft: 'Yeroo hafe',
      explanation: 'Ibsa',
    },
    notes: {
      searchPlaceholder: 'Yaadannoo barbaadi...',
      allSubjects: 'Gosa hunda',
      savedOnly: 'Kan qusatame',
      bookmark: 'Qusadhu',
      bookmarked: 'Qusatameera',
      openPdfLibrary: 'Mana Kitaabaa PDF bani',
    },
    planner: {
      addTask: 'Hojii dabali',
      taskPlaceholder: 'Mata-duree qo’annaa barreessi...',
      subjectLabel: 'Gosa barnootaa',
      dayLabel: 'Guyyaa',
      minutesLabel: 'Daqiiqaa',
      priorityLabel: 'Dursa',
      emptyState: 'Karoorri qo’annaa hin jiru. Jalqabuuf armaan olitti dabali.',
      clearDone: 'Kan xumurame haqi',
      completedLabel: 'Xumurame',
    },
    progress: {
      overallTitle: 'Gabaasa Adeemsa Koo',
      esslceBest: 'Qabxii ESSLCE',
      tasksDone: 'Hojiiwwan Xumuraman',
      notesSaved: 'Yaadannoo Qusatame',
      namesMemorized: 'Maqaalee Rabbii 99',
      kidsSurahs: 'Suuraalee Daa’immanii',
      quizBest: 'Qormaata Qur’aanaa',
      hifzLogsTotal: 'Galmee Hifzii',
      avgScoreLabel: 'Giddu-galeessa Barnootaa',
      openSection: 'Bani',
    },
    pricing: {
      monthly: 'Ji’atti',
      annual: 'Waggaatti',
      saveBadge: '20% qusadhu',
      popularBadge: 'Filatamaa',
      contactNote: 'Paakeejiiwwan kunneen odeeffannoo qofaaf. Kaffaltiin karaa Markazaatiin gaggeeffama.',
    },
    help: {
      searchPlaceholder: 'Gaaffii barbaadi...',
      quickStartTitle: 'Akkaataa Itti Fayyadama Saffisaa',
      faqTitle: 'Gaaffiiwwan Yeroo Hedduu Gaafataman',
    },
    demo: {
      trySolver: 'Exercise Solver yaali',
      tryExam: 'Qormaata ESSLCE yaali',
      tryNotes: 'Yaadannoo ilaali',
      tryPlanner: 'Karoora qopheessi',
      scorePreviewTitle: 'Shallaggii Qabxii Yeroo Dhugaa (Live)',
    },
  },
  ar: {
    menuTitle: 'قائمة الدراسة',
    menuSubtitle: 'ESSLCE، الملخصات، حل التمارين والخطة',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    backToApp: 'العودة للتطبيق',
    offlineBadge: 'يعمل بدون إنترنت',
    items: {
      interactive_demo: { label: 'Interactive Demo', subtitle: 'تجربة تفاعلية مجانية' },
      national_exams: { label: 'National Exams', subtitle: 'الاختبارات الوطنية (ESSLCE)' },
      free_notes: { label: 'Free Notes Library', subtitle: 'مكتبة الملخصات والقوانين' },
      exercise_solver: { label: 'Exercise Solver', subtitle: 'حل التمارين خطوة بخطوة' },
      study_planner: { label: 'Study Planner', subtitle: 'مخطط الدراسة الأسبوعي' },
      my_progress: { label: 'My Progress', subtitle: 'متابعة التقدم والنتائج' },
      pricing: { label: 'Pricing & Packages', subtitle: 'الباقات والأسعار' },
      help_guide: { label: 'Help & Guide', subtitle: 'المساعدة والدليل' },
    },
    solver: {
      tabLinear: 'معادلة خطية',
      tabQuadratic: 'تربيعية',
      tabPhysics: 'فيزياء / كيمياء',
      tabPercent: 'نسبة وتناسب',
      tabExamples: 'أمثلة محلولة',
      solveBtn: 'حل الآن',
      stepsTitle: 'خطوات الحل',
      resultLabel: 'النتيجة',
      resetBtn: 'إعادة ضبط',
      searchExamples: 'ابحث في الأمثلة...',
    },
    exams: {
      allSubjects: 'جميع المواد',
      startExam: 'ابدأ الاختبار',
      submitExam: 'تسليم وعرض النتيجة',
      retakeExam: 'إعادة الاختبار',
      bestScore: 'أفضل نتيجة',
      attempts: 'المحاولات',
      timeLeft: 'الوقت المتبقي',
      explanation: 'الشرح',
    },
    notes: {
      searchPlaceholder: 'ابحث في الملخصات...',
      allSubjects: 'جميع المواد',
      savedOnly: 'المحفوظة فقط',
      bookmark: 'حفظ',
      bookmarked: 'محفوظ',
      openPdfLibrary: 'فتح مكتبة PDF',
    },
    planner: {
      addTask: 'إضافة مهمة',
      taskPlaceholder: 'اكتب موضوع المذاكرة...',
      subjectLabel: 'المادة',
      dayLabel: 'اليوم',
      minutesLabel: 'الدقائق',
      priorityLabel: 'الأولوية',
      emptyState: 'لا توجد مهام دراسية بعد. أضف أول مهمة بالأعلى.',
      clearDone: 'مسح المكتملة',
      completedLabel: 'مكتمل',
    },
    progress: {
      overallTitle: 'ملخص تقدمي الدراسي',
      esslceBest: 'نتيجة ESSLCE',
      tasksDone: 'المهام المكتملة',
      notesSaved: 'الملخصات المحفوظة',
      namesMemorized: 'أسماء الله الحسنى',
      kidsSurahs: 'سور الأطفال',
      quizBest: 'اختبار القرآن',
      hifzLogsTotal: 'سجلات الحفظ',
      avgScoreLabel: 'متوسط التعليم الحديث',
      openSection: 'فتح',
    },
    pricing: {
      monthly: 'شهرياً',
      annual: 'سنوياً',
      saveBadge: 'وفر 20%',
      popularBadge: 'الأكثر اختياراً',
      contactNote: 'هذه الباقات للعرض التوضيحي. يتم التفعيل عبر إدارة المركز.',
    },
    help: {
      searchPlaceholder: 'ابحث في المساعدة...',
      quickStartTitle: 'دليل البدء السريع',
      faqTitle: 'الأسئلة الشائعة',
    },
    demo: {
      trySolver: 'جرّب حل التمارين',
      tryExam: 'جرّب اختبار ESSLCE',
      tryNotes: 'تصفح الملخصات',
      tryPlanner: 'أنشئ خطتك',
      scorePreviewTitle: 'معاينة حساب الدرجات مباشرة',
    },
  },
  en: {
    menuTitle: 'Study Menu',
    menuSubtitle: 'ESSLCE, Notes, Exercise Solver & Planner',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    backToApp: 'Back to App',
    offlineBadge: 'Works Offline',
    items: {
      interactive_demo: { label: 'Interactive Demo', subtitle: 'Free interactive sandbox & tour' },
      national_exams: { label: 'National Exams', subtitle: 'ESSLCE practice bank with timer' },
      free_notes: { label: 'Free Notes Library', subtitle: 'Formula sheets & key summaries' },
      exercise_solver: { label: 'Exercise Solver', subtitle: 'Step-by-step offline solver' },
      study_planner: { label: 'Study Planner', subtitle: 'Weekly goals & study schedule' },
      my_progress: { label: 'My Progress', subtitle: 'Unified scores & milestones' },
      pricing: { label: 'Pricing & Packages', subtitle: 'Transparent Markaz plans' },
      help_guide: { label: 'Help & Guide', subtitle: 'Quick start & offline FAQs' },
    },
    solver: {
      tabLinear: 'Linear (ax+b=c)',
      tabQuadratic: 'Quadratic',
      tabPhysics: 'Physics & Chem',
      tabPercent: 'Percent & Ratio',
      tabExamples: 'Worked Examples',
      solveBtn: 'Solve Step-by-Step',
      stepsTitle: 'Solution Steps',
      resultLabel: 'Answer',
      resetBtn: 'Reset',
      searchExamples: 'Search worked examples...',
    },
    exams: {
      allSubjects: 'All subjects',
      startExam: 'Start exam',
      submitExam: 'Submit & grade',
      retakeExam: 'Retake exam',
      bestScore: 'Best score',
      attempts: 'Attempts',
      timeLeft: 'Time left',
      explanation: 'Explanation',
    },
    notes: {
      searchPlaceholder: 'Search notes or formulas...',
      allSubjects: 'All subjects',
      savedOnly: 'Bookmarked',
      bookmark: 'Save',
      bookmarked: 'Saved',
      openPdfLibrary: 'Open PDF Library',
    },
    planner: {
      addTask: 'Add task',
      taskPlaceholder: 'Write a study topic...',
      subjectLabel: 'Subject',
      dayLabel: 'Day',
      minutesLabel: 'Minutes',
      priorityLabel: 'Priority',
      emptyState: 'No study tasks yet. Add your first goal above.',
      clearDone: 'Clear completed',
      completedLabel: 'Done',
    },
    progress: {
      overallTitle: 'My Learning Progress',
      esslceBest: 'ESSLCE Best',
      tasksDone: 'Planner Tasks Done',
      notesSaved: 'Notes Saved',
      namesMemorized: '99 Names Memorized',
      kidsSurahs: 'Kids Surahs',
      quizBest: 'Quran Quiz Best',
      hifzLogsTotal: 'Hifz Entries',
      avgScoreLabel: 'Modern Ed Average',
      openSection: 'Open',
    },
    pricing: {
      monthly: 'Monthly',
      annual: 'Annual',
      saveBadge: 'Save 20%',
      popularBadge: 'Popular',
      contactNote: 'Packages are shown for reference. Enrollment is handled directly through the Markaz office.',
    },
    help: {
      searchPlaceholder: 'Search help topics...',
      quickStartTitle: 'Quick Start Guide',
      faqTitle: 'Frequently Asked Questions',
    },
    demo: {
      trySolver: 'Try Exercise Solver',
      tryExam: 'Try ESSLCE Exam',
      tryNotes: 'Browse Free Notes',
      tryPlanner: 'Open Study Planner',
      scorePreviewTitle: 'Live Grade Calculator Preview',
    },
  },
  am: {
    menuTitle: 'የጥናት ዝርዝር',
    menuSubtitle: 'ESSLCE፣ ማስታወሻዎች፣ መፍትሔ ሰጪና እቅድ',
    openMenu: 'ዝርዝር ክፈት',
    closeMenu: 'ዝርዝር ዝጋ',
    backToApp: 'ወደ መተግበሪያው ተመለስ',
    offlineBadge: 'ያለ ኢንተርኔት ይሰራል',
    items: {
      interactive_demo: { label: 'Interactive Demo', subtitle: 'ነፃ መለማመጃ እና ማሳያ' },
      national_exams: { label: 'National Exams', subtitle: 'ብሔራዊ ፈተናዎች (ESSLCE)' },
      free_notes: { label: 'Free Notes Library', subtitle: 'ነፃ ማስታወሻዎች እና ቀመሮች' },
      exercise_solver: { label: 'Exercise Solver', subtitle: 'ደረጃ በደረጃ መፍትሔ ሰጪ' },
      study_planner: { label: 'Study Planner', subtitle: 'ሳምንታዊ የጥናት እቅድ' },
      my_progress: { label: 'My Progress', subtitle: 'የጥናት እድገት እና ውጤት' },
      pricing: { label: 'Pricing & Packages', subtitle: 'ዋጋዎች እና ጥቅሎች' },
      help_guide: { label: 'Help & Guide', subtitle: 'እገዛ እና መመሪያ' },
    },
    solver: {
      tabLinear: 'Linear (ax+b=c)',
      tabQuadratic: 'Quadratic',
      tabPhysics: 'ፊዚክስ / ኬሚስትሪ',
      tabPercent: 'መቶኛ እና ሬሾ',
      tabExamples: 'የተሰሩ ምሳሌዎች',
      solveBtn: 'ፍታ',
      stepsTitle: 'የመፍትሔ ደረጃዎች',
      resultLabel: 'መልስ',
      resetBtn: 'አጽዳ',
      searchExamples: 'ምሳሌ ፈልግ...',
    },
    exams: {
      allSubjects: 'ሁሉም ትምህርቶች',
      startExam: 'ፈተና ጀምር',
      submitExam: 'አስረክብ እና እይ',
      retakeExam: 'እንደገና ሞክር',
      bestScore: 'ከፍተኛ ውጤት',
      attempts: 'ሙከራዎች',
      timeLeft: 'የቀረ ጊዜ',
      explanation: 'ማብራሪያ',
    },
    notes: {
      searchPlaceholder: 'ማስታወሻ ፈልግ...',
      allSubjects: 'ሁሉም ትምህርቶች',
      savedOnly: 'የተቀመጡ',
      bookmark: 'አስቀምጥ',
      bookmarked: 'ተቀምጧል',
      openPdfLibrary: 'የPDF ቤተ-መጽሐፍት ክፈት',
    },
    planner: {
      addTask: 'ተግባር ጨምር',
      taskPlaceholder: 'የሚጠና ርዕስ ይጻፉ...',
      subjectLabel: 'ትምህርት',
      dayLabel: 'ቀን',
      minutesLabel: 'ደቂቃ',
      priorityLabel: 'ቅድሚያ',
      emptyState: 'እስካሁን የጥናት እቅድ የለም። ከላይ የመጀመሪያውን ይጨምሩ።',
      clearDone: 'የተጠናቀቁ አጥፋ',
      completedLabel: 'ተጠናቋል',
    },
    progress: {
      overallTitle: 'የእኔ የጥናት እድገት',
      esslceBest: 'ESSLCE ውጤት',
      tasksDone: 'የተጠናቀቁ ተግባራት',
      notesSaved: 'የተቀመጡ ማስታወሻዎች',
      namesMemorized: '99 የአላህ ስሞች',
      kidsSurahs: 'የልጆች ሱራዎች',
      quizBest: 'የቁርአን ፈተና',
      hifzLogsTotal: 'የሂፍዝ መዝገቦች',
      avgScoreLabel: 'የትምህርት አማካይ',
      openSection: 'ክፈት',
    },
    pricing: {
      monthly: 'በወር',
      annual: 'በዓመት',
      saveBadge: '20% ይቆጥቡ',
      popularBadge: 'ተመራጭ',
      contactNote: 'ጥቅሎቹ ለመረጃ ብቻ ናቸው። ምዝገባ በመርከዙ ቢሮ በኩል ይፈጸማል።',
    },
    help: {
      searchPlaceholder: 'እገዛ ፈልግ...',
      quickStartTitle: 'ፈጣን አጀማመር መመሪያ',
      faqTitle: 'በተደጋጋሚ የሚጠየቁ ጥያቄዎች',
    },
    demo: {
      trySolver: 'መፍትሔ ሰጪን ሞክር',
      tryExam: 'ESSLCE ፈተና ሞክር',
      tryNotes: 'ማስታወሻዎችን እይ',
      tryPlanner: 'እቅድ አውጣ',
      scorePreviewTitle: 'ቀጥታ የውጤት ስሌት ማሳያ',
    },
  },
};

export type ExamSubject = 'Mathematics' | 'Physics' | 'Chemistry' | 'Biology' | 'English' | 'Civics & History';

export interface EsslceQuestion {
  id: string;
  subject: ExamSubject;
  year: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const ESSLCE_SUBJECTS: ExamSubject[] = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Civics & History',
];

export const ESSLCE_QUESTIONS: EsslceQuestion[] = [
  {
    id: 'm1',
    subject: 'Mathematics',
    year: 'ESSLCE Practice',
    question: 'If f(x) = 3x² - 6x + 5, what is the minimum value of f(x)?',
    options: ['1', '2', '3', '5'],
    correctIndex: 1,
    explanation: 'Vertex occurs at x = -b/(2a) = 6/6 = 1. Substituting x = 1 gives f(1) = 3 - 6 + 5 = 2.',
  },
  {
    id: 'm2',
    subject: 'Mathematics',
    year: 'ESSLCE Practice',
    question: 'What is the derivative of g(x) = 4x³ - 5x + 7 with respect to x?',
    options: ['12x² - 5', '12x² + 7', '4x² - 5', '12x³ - 5'],
    correctIndex: 0,
    explanation: 'Using the power rule: d/dx(4x³) = 12x², d/dx(-5x) = -5, and d/dx(7) = 0.',
  },
  {
    id: 'm3',
    subject: 'Mathematics',
    year: 'ESSLCE Practice',
    question: 'The sum of the first 10 terms of the arithmetic sequence 3, 7, 11, ... is:',
    options: ['180', '200', '210', '220'],
    correctIndex: 2,
    explanation: 'a₁ = 3, d = 4, n = 10. S₁₀ = (10/2)[2(3) + 9(4)] = 5(6 + 36) = 5 × 42 = 210.',
  },
  {
    id: 'p1',
    subject: 'Physics',
    year: 'ESSLCE Practice',
    question: 'A car accelerates uniformly from rest to 20 m/s in 4 seconds. What distance does it cover?',
    options: ['20 m', '40 m', '60 m', '80 m'],
    correctIndex: 1,
    explanation: 'a = (20 - 0)/4 = 5 m/s². Distance s = ½at² = ½ × 5 × 4² = 40 m.',
  },
  {
    id: 'p2',
    subject: 'Physics',
    year: 'ESSLCE Practice',
    question: 'Three resistors of 6 Ω each are connected in parallel. What is their equivalent resistance?',
    options: ['2 Ω', '3 Ω', '6 Ω', '18 Ω'],
    correctIndex: 0,
    explanation: '1/Req = 1/6 + 1/6 + 1/6 = 3/6 = 1/2, so Req = 2 Ω.',
  },
  {
    id: 'p3',
    subject: 'Physics',
    year: 'ESSLCE Practice',
    question: 'According to Newton’s Second Law, a net force of 24 N acting on a 6 kg mass produces an acceleration of:',
    options: ['2 m/s²', '4 m/s²', '6 m/s²', '144 m/s²'],
    correctIndex: 1,
    explanation: 'F = ma → a = F/m = 24 / 6 = 4 m/s².',
  },
  {
    id: 'c1',
    subject: 'Chemistry',
    year: 'ESSLCE Practice',
    question: 'What is the pH of a 0.01 M solution of HCl (a strong acid)?',
    options: ['1', '2', '3', '12'],
    correctIndex: 1,
    explanation: 'HCl dissociates completely, so [H⁺] = 10⁻² M. pH = -log(10⁻²) = 2.',
  },
  {
    id: 'c2',
    subject: 'Chemistry',
    year: 'ESSLCE Practice',
    question: 'How many moles of O₂ are required to completely burn 2 moles of H₂ (2H₂ + O₂ → 2H₂O)?',
    options: ['0.5 mol', '1 mol', '2 mol', '4 mol'],
    correctIndex: 1,
    explanation: 'The balanced mole ratio H₂ : O₂ is 2 : 1, so 2 moles of H₂ need 1 mole of O₂.',
  },
  {
    id: 'c3',
    subject: 'Chemistry',
    year: 'ESSLCE Practice',
    question: 'Which subatomic particle determines the atomic number of an element?',
    options: ['Neutron', 'Proton', 'Electron shell', 'Positron'],
    correctIndex: 1,
    explanation: 'The atomic number Z equals the number of protons in the nucleus.',
  },
  {
    id: 'b1',
    subject: 'Biology',
    year: 'ESSLCE Practice',
    question: 'During which stage of cellular respiration is the largest amount of ATP produced?',
    options: ['Glycolysis', 'Krebs cycle', 'Electron transport chain', 'Fermentation'],
    correctIndex: 2,
    explanation: 'Oxidative phosphorylation along the electron transport chain generates ~32–34 ATP per glucose.',
  },
  {
    id: 'b2',
    subject: 'Biology',
    year: 'ESSLCE Practice',
    question: 'In DNA, which nitrogenous base always pairs with Guanine (G)?',
    options: ['Adenine (A)', 'Thymine (T)', 'Cytosine (C)', 'Uracil (U)'],
    correctIndex: 2,
    explanation: 'By Chargaff’s rule, Guanine pairs with Cytosine via three hydrogen bonds.',
  },
  {
    id: 'b3',
    subject: 'Biology',
    year: 'ESSLCE Practice',
    question: 'Which plant tissue is responsible for transporting water and minerals upward from the roots?',
    options: ['Phloem', 'Xylem', 'Epidermis', 'Pith'],
    correctIndex: 1,
    explanation: 'Xylem vessels carry water and dissolved minerals from roots to leaves.',
  },
  {
    id: 'e1',
    subject: 'English',
    year: 'ESSLCE Practice',
    question: 'Choose the correct form: "If she ______ harder, she would have passed the exam."',
    options: ['studies', 'studied', 'had studied', 'will study'],
    correctIndex: 2,
    explanation: 'Third conditional uses: If + past perfect (had studied), ... would have + past participle.',
  },
  {
    id: 'e2',
    subject: 'English',
    year: 'ESSLCE Practice',
    question: 'Which word is closest in meaning to "METICULOUS"?',
    options: ['Careless', 'Very careful and precise', 'Rapid', 'Temporary'],
    correctIndex: 1,
    explanation: 'Meticulous means showing great attention to detail; very careful and precise.',
  },
  {
    id: 'e3',
    subject: 'English',
    year: 'ESSLCE Practice',
    question: 'Identify the passive voice of: "The teacher explained the lesson clearly."',
    options: [
      'The lesson explained clearly by the teacher.',
      'The lesson was clearly explained by the teacher.',
      'The lesson is clearly explained by the teacher.',
      'The teacher was explaining the lesson clearly.',
    ],
    correctIndex: 1,
    explanation: 'Past simple active ("explained") becomes "was/were + past participle" ("was clearly explained").',
  },
  {
    id: 'h1',
    subject: 'Civics & History',
    year: 'ESSLCE Practice',
    question: 'Which historical city in eastern Ethiopia is famous for its walled Jugol and Islamic scholarship?',
    options: ['Axum', 'Harar', 'Gondar', 'Lalibela'],
    correctIndex: 1,
    explanation: 'Harar Jugol is renowned as a historic center of Islamic learning, trade, and architecture.',
  },
  {
    id: 'h2',
    subject: 'Civics & History',
    year: 'ESSLCE Practice',
    question: 'What principle ensures that no branch of government becomes too powerful?',
    options: ['Separation of powers', 'Centralization', 'Monarchy', 'Isolationism'],
    correctIndex: 0,
    explanation: 'Separation of powers divides authority among executive, legislative, and judicial branches.',
  },
  {
    id: 'h3',
    subject: 'Civics & History',
    year: 'ESSLCE Practice',
    question: 'What does "rule of law" primarily mean in a democratic society?',
    options: [
      'Laws apply only to citizens',
      'Everyone is equal and accountable under the law',
      'Leaders may ignore laws in emergencies',
      'Judges write laws instead of parliament',
    ],
    correctIndex: 1,
    explanation: 'Rule of law guarantees that all individuals and institutions are subject to the law equally.',
  },
];

export interface FreeNoteItem {
  id: string;
  subject: string;
  grade: string;
  title: string;
  summary: string;
  points: string[];
  formula?: string;
}

export const FREE_NOTES: FreeNoteItem[] = [
  {
    id: 'n1',
    subject: 'Mathematics',
    grade: 'Grades 9–12',
    title: 'Quadratic Equations & Discriminant',
    summary: 'Complete rules for solving ax² + bx + c = 0 and classifying roots quickly.',
    formula: 'x = (-b ± √(b² - 4ac)) / (2a)',
    points: [
      'If Δ = b² - 4ac > 0: two distinct real roots.',
      'If Δ = 0: one repeated real root (-b / 2a).',
      'If Δ < 0: no real roots (two complex conjugate roots).',
      'Sum of roots = -b/a and Product of roots = c/a.',
    ],
  },
  {
    id: 'n2',
    subject: 'Mathematics',
    grade: 'Grades 11–12',
    title: 'Limits & Derivatives Essentials',
    summary: 'Core differentiation formulas tested frequently on ESSLCE.',
    formula: 'd/dx (xⁿ) = n·xⁿ⁻¹',
    points: [
      'Constant rule: d/dx(c) = 0.',
      'Product rule: (fg)′ = f′g + fg′.',
      'Chain rule: d/dx f(g(x)) = f′(g(x)) · g′(x).',
      'Local max/min occurs where f′(x) = 0 or undefined.',
    ],
  },
  {
    id: 'n3',
    subject: 'Physics',
    grade: 'Grades 9–12',
    title: 'Kinematics Equations (Constant Acceleration)',
    summary: 'The four SUVAT equations connecting displacement, velocity, acceleration, and time.',
    formula: 'v = u + at   |   s = ut + ½at²',
    points: [
      'v² = u² + 2as (no time needed).',
      's = ((u + v) / 2) · t (average velocity formula).',
      'Free fall near Earth uses g ≈ 9.8 m/s² (or 10 m/s² in quick exams).',
    ],
  },
  {
    id: 'n4',
    subject: 'Physics',
    grade: 'Grades 10–12',
    title: 'Electricity & Ohm’s Law',
    summary: 'Series vs. parallel resistor rules and electric power formulas.',
    formula: 'V = I·R   |   P = V·I = I²R',
    points: [
      'Series: Req = R₁ + R₂ + ... (current is same everywhere).',
      'Parallel: 1/Req = 1/R₁ + 1/R₂ + ... (voltage is same across branches).',
      'SI units: Voltage (V), Current (A), Resistance (Ω), Power (W).',
    ],
  },
  {
    id: 'n5',
    subject: 'Chemistry',
    grade: 'Grades 10–12',
    title: 'Moles, Molar Mass & Concentration',
    summary: 'Fast conversions between grams, moles, particles, and molarity.',
    formula: 'n = m / M   |   C = n / V (L)',
    points: [
      'Avogadro’s number: Nₐ = 6.022 × 10²³ particles/mol.',
      'Always convert solution volume from mL to L (÷ 1000).',
      'Dilution equation: M₁V₁ = M₂V₂.',
    ],
  },
  {
    id: 'n6',
    subject: 'Chemistry',
    grade: 'Grades 11–12',
    title: 'Acids, Bases & pH Scale',
    summary: 'Key definitions and strong acid/base pH calculations.',
    formula: 'pH = -log[H⁺]   |   pH + pOH = 14',
    points: [
      'pH < 7 is acidic, pH = 7 is neutral, pH > 7 is basic (at 25 °C).',
      'Each 1-unit change in pH equals a 10× change in [H⁺].',
      'Strong acids: HCl, HNO₃, H₂SO₄.',
    ],
  },
  {
    id: 'n7',
    subject: 'Biology',
    grade: 'Grades 9–12',
    title: 'Cell Division: Mitosis vs. Meiosis',
    summary: 'High-yield comparison of somatic growth and gamete formation.',
    points: [
      'Mitosis produces 2 identical diploid (2n) daughter cells.',
      'Meiosis produces 4 genetically diverse haploid (n) gametes.',
      'Crossing over happens in Prophase I of meiosis.',
    ],
  },
  {
    id: 'n8',
    subject: 'Biology',
    grade: 'Grades 10–12',
    title: 'Photosynthesis & Cellular Respiration',
    summary: 'Energy conversion equations linking chloroplasts and mitochondria.',
    formula: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
    points: [
      'Light-dependent reactions happen in thylakoids (produce ATP & NADPH).',
      'Calvin cycle happens in stroma (fixes CO₂ into glucose).',
      'Aerobic respiration reverses the equation to release usable ATP.',
    ],
  },
  {
    id: 'n9',
    subject: 'English',
    grade: 'Grades 7–12',
    title: 'All Four English Conditionals',
    summary: 'Zero, First, Second, and Third conditional structures with examples.',
    points: [
      'Zero (facts): If + present, present.',
      'First (real future): If + present, will + verb.',
      'Second (unreal present): If + past simple, would + verb.',
      'Third (unreal past): If + past perfect, would have + V3.',
    ],
  },
  {
    id: 'n10',
    subject: 'Arabic / Imla',
    grade: 'Markaz Level 2',
    title: 'الهمزة المتوسطة والمتطرفة (Hamza Rules)',
    summary: 'Strength order of Arabic vowel marks for accurate spelling in dictation.',
    formula: 'الكسرة > الضمة > الفتحة > السكون',
    points: [
      'تُكتب الهمزة المتوسطة على حرف يناسب أقوى الحركتين (حركتها وحركة ما قبلها).',
      'الكسرة تناسبها الياء (ئـ)، والضمة تناسبها الواو (ؤ)، والفتحة تناسبها الألف (أ).',
      'الهمزة المتطرفة تتبع حركة الحرف الذي قبلها فقط.',
    ],
  },
];

export interface WorkedExercise {
  id: string;
  subject: string;
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export const WORKED_EXERCISES: WorkedExercise[] = [
  {
    id: 'w1',
    subject: 'Mathematics',
    title: 'Solve Quadratic by Factoring',
    problem: 'Solve: x² - 7x + 12 = 0',
    steps: [
      'Find two numbers that multiply to +12 and add to -7 → (-3) and (-4).',
      'Factor the expression: (x - 3)(x - 4) = 0.',
      'Set each factor to zero: x - 3 = 0 or x - 4 = 0.',
    ],
    answer: 'x = 3 or x = 4',
  },
  {
    id: 'w2',
    subject: 'Mathematics',
    title: 'Percentage Discount Problem',
    problem: 'A textbook costs 450 ETB and has a 20% discount. What is the final price?',
    steps: [
      'Compute discount amount: 20% × 450 = 0.20 × 450 = 90 ETB.',
      'Subtract discount from original price: 450 - 90 = 360 ETB.',
    ],
    answer: '360 ETB',
  },
  {
    id: 'w3',
    subject: 'Physics',
    title: 'Force & Acceleration',
    problem: 'Find the force needed to accelerate a 12 kg object at 3.5 m/s².',
    steps: [
      'Use Newton’s Second Law: F = m × a.',
      'Substitute values: F = 12 kg × 3.5 m/s².',
    ],
    answer: 'F = 42 N',
  },
  {
    id: 'w4',
    subject: 'Chemistry',
    title: 'Calculating Moles from Mass',
    problem: 'How many moles are in 36 g of water (H₂O, molar mass = 18 g/mol)?',
    steps: [
      'Use formula n = mass / molar mass.',
      'Substitute values: n = 36 g / 18 g/mol.',
    ],
    answer: 'n = 2.0 mol',
  },
  {
    id: 'w5',
    subject: 'English',
    title: 'Direct to Reported Speech',
    problem: 'Convert: Ahmed said, "I am studying for the exam today."',
    steps: [
      'Change pronoun "I" → "he".',
      'Shift present continuous "am studying" → past continuous "was studying".',
      'Change time adverb "today" → "that day".',
    ],
    answer: 'Ahmed said (that) he was studying for the exam that day.',
  },
  {
    id: 'w6',
    subject: 'Biology',
    title: 'Monohybrid Cross Ratio',
    problem: 'Cross two heterozygous tall pea plants (Tt × Tt). What fraction is short (tt)?',
    steps: [
      'Punnett square gametes: T, t × T, t.',
      'Offspring genotypes: TT, Tt, Tt, tt (1 : 2 : 1).',
      'Only tt expresses the recessive short trait.',
    ],
    answer: '1/4 (25%) short',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyEtb: number;
  annualEtb: number;
  popular?: boolean;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Starter',
    tagline: 'Free offline core tools for every learner',
    monthlyEtb: 0,
    annualEtb: 0,
    features: [
      'Full offline Exercise Solver & calculators',
      'Free Notes Library & Formula Sheets',
      'Quran Tools & 99 Names of Allah',
      'Interactive Demo & Study Planner',
    ],
  },
  {
    id: 'pro',
    name: 'ESSLCE Pro',
    tagline: 'Built for focused Grades 9–12 exam prep',
    monthlyEtb: 199,
    annualEtb: 1900,
    popular: true,
    features: [
      'Everything in Starter',
      'Timed National Exam mock packs (ESSLCE)',
      'Detailed subject progress tracking',
      'Priority printed PDF summary bundles',
    ],
  },
  {
    id: 'markaz',
    name: 'Markaz & School',
    tagline: 'For learning centers, madrasas & classrooms',
    monthlyEtb: 750,
    annualEtb: 7200,
    features: [
      'Unlimited students, Hifz & Muraja’a logs',
      'Grades 1–10 exams, attendance & fee tracker',
      'Teacher PIN lock & offline JSON/CSV backup',
      'Tri-Calendar (Hijri, Ethiopian & Gregorian)',
    ],
  },
];

export interface HelpFaq {
  id: string;
  question: string;
  answer: string;
}

export const HELP_FAQS: HelpFaq[] = [
  {
    id: 'f1',
    question: 'Does the Study Hub work without internet?',
    answer: 'Yes. National Exams, Free Notes Library, Exercise Solver, Study Planner, My Progress, and all Quran Tools run 100% offline and save your progress locally on your device.',
  },
  {
    id: 'f2',
    question: 'How does the Exercise Solver work offline?',
    answer: 'It uses built-in mathematical, physics, chemistry, and percentage engines to display every step deterministically with zero internet connection.',
  },
  {
    id: 'f3',
    question: 'How can I switch between Hijri, Ethiopian, and Gregorian calendars?',
    answer: 'Tap the calendar icon in the top header anytime to open the Tri-Calendar grid, date converter, and ±2 day Hijri moon-sighting offset.',
  },
  {
    id: 'f4',
    question: 'How do I protect student records?',
    answer: 'Use the lock icon in the top bar to set a Teacher PIN. When locked, records remain readable while edits require the PIN. Use Settings to export a JSON backup regularly.',
  },
  {
    id: 'f5',
    question: 'Can I switch languages at any time?',
    answer: 'Yes! Use the language button in the top header to switch instantly between Afaan Oromoo, العربية (with full RTL layout), English, and አማርኛ.',
  },
];
