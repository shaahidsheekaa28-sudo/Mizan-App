import type { Language } from '../types';

export type ToolId =
  | 'khatm_calc'
  | 'quran_quiz'
  | 'hifz_test'
  | 'hifz_plan'
  | 'kids_quran'
  | 'names_99';

export interface NameOfAllah {
  number: number;
  arabic: string;
  translit: string;
  meaningEn: string;
  meaningAr: string;
}

export interface QuranQuizItem {
  id: string;
  questionAr: string;
  questionEn: string;
  options: { ar: string; en: string }[];
  correctIndex: number;
  noteAr: string;
  noteEn: string;
}

export interface HifzTestPrompt {
  id: string;
  surahNumber: number;
  surahAr: string;
  surahEn: string;
  juz: number;
  promptAyah: string;
  continuation: string;
  ayahRange: string;
}

export interface ArabicLetterItem {
  letter: string;
  nameAr: string;
  nameEn: string;
  fatha: string;
  kasra: string;
  damma: string;
}

export interface ShortSurahLesson {
  id: string;
  number: number;
  nameAr: string;
  nameEn: string;
  ayahs: string[];
  meaningEn: string;
}

export interface ToolsUIText {
  hubTitle: string;
  hubSubtitle: string;
  backToTools: string;
  backToApp: string;
  tools: Record<ToolId, { title: string; subtitle: string }>;
  common: {
    search: string;
    reset: string;
    next: string;
    previous: string;
    score: string;
    bestScore: string;
    memorized: string;
    markLearned: string;
    days: string;
    weeks: string;
    pages: string;
    pagesPerDay: string;
    finishDate: string;
    perPrayer: string;
    startPage: string;
    totalPages: string;
    revealAnswer: string;
    hideAnswer: string;
    correct: string;
    needsReview: string;
    randomQuestion: string;
    allJuz: string;
    tryAgain: string;
  };
  khatm: {
    modeByDays: string;
    modeByPages: string;
    targetDays: string;
    dailyPagesInput: string;
    remainingPages: string;
    juzPerDay: string;
    prayersBreakdown: string;
    prayers: string[];
  };
  plan: {
    scopeFull: string;
    scopeJuz30: string;
    scopeJuz29_30: string;
    scopeJuz1_5: string;
    newPerDay: string;
    daysPerWeek: string;
    progressLabel: string;
    dayLabel: string;
    newTask: string;
    revisionTask: string;
  };
  kids: {
    tabAlphabet: string;
    tabHarakat: string;
    tabSurahs: string;
    tabManners: string;
    manners: { titleAr: string; titleEn: string }[];
  };
  names: {
    gridView: string;
    listView: string;
    memorizedCount: string;
  };
}

export const TOOLS_TEXTS: Record<Language, ToolsUIText> = {
  om: {
    hubTitle: 'Tools — Meeshaalee (أدوات)',
    hubSubtitle: 'Meeshaalee Qur’aanaa fi Hifzii interneetii malee (offline) hojjetan',
    backToTools: 'Gara Tools deebi’i',
    backToApp: 'Duubatti deebi’i',
    tools: {
      khatm_calc: { title: 'حاسبة ختم القرآن', subtitle: 'Shallaggii Xumura Qur’aanaa' },
      quran_quiz: { title: 'اختبار القرآن', subtitle: 'Gaaffii fi Qormaata Qur’aanaa' },
      hifz_test: { title: 'اختبار الحفظ', subtitle: 'Qormaata Hifzii fi Muraja’aa' },
      hifz_plan: { title: 'خطة حفظ القرآن الكريم', subtitle: 'Karoora Hifzii Qur’aanaa' },
      kids_quran: { title: 'تعليم القرآن للأطفال', subtitle: 'Barnoota Qur’aanaa Daa’immanii' },
      names_99: { title: 'أسماء الله الحسنى', subtitle: 'Maqaalee Rabbii 99' },
    },
    common: {
      search: 'Barbaadi...',
      reset: 'Irra deebi’i',
      next: 'Itti aanu',
      previous: 'Kan darbe',
      score: 'Qabxii',
      bestScore: 'Qabxii Olaanaa',
      memorized: 'Hifzameera',
      markLearned: 'Baradheera',
      days: 'guyyoota',
      weeks: 'torbanoota',
      pages: 'fuula',
      pagesPerDay: 'Fuula guyyaatti',
      finishDate: 'Guyyaa Xumuraa (tilmaama)',
      perPrayer: 'Salaata tokkotti',
      startPage: 'Fuula jalqabaa',
      totalPages: 'Walumaa gala fuula',
      revealAnswer: 'Deebii agarsiisi',
      hideAnswer: 'Deebii dhoksi',
      correct: 'Sirrii dha',
      needsReview: 'Irra deebiin barbaachisa',
      randomQuestion: 'Gaaffii tasaa baasi',
      allJuz: 'Juzii hunda',
      tryAgain: 'Irra deebi’i yaali',
    },
    khatm: {
      modeByDays: 'Guyyootaan shallagi',
      modeByPages: 'Fuula guyyaatti',
      targetDays: 'Lakkoofsa guyyootaa',
      dailyPagesInput: 'Fuula guyyaatti dubbifamu',
      remainingPages: 'Fuula hafe',
      juzPerDay: 'Juzii guyyaatti',
      prayersBreakdown: 'Salaata 5n irratti qoodinsa',
      prayers: ['Fajrii', 'Zuhrii', 'Asrii', 'Magribaa', 'Ishaa’ii'],
    },
    plan: {
      scopeFull: 'Qur’aana Guutuu (604 fuula)',
      scopeJuz30: 'Juzii 30 (23 fuula)',
      scopeJuz29_30: 'Juzii 29–30 (43 fuula)',
      scopeJuz1_5: 'Juzii 1–5 (101 fuula)',
      newPerDay: 'Fuula haaraa guyyaatti',
      daysPerWeek: 'Guyyoota torbanitti',
      progressLabel: 'Adeemsa Karooraa',
      dayLabel: 'Guyyaa',
      newTask: 'Hifzii haaraa',
      revisionTask: 'Muraja’aa',
    },
    kids: {
      tabAlphabet: 'Qubee Arabaa (28)',
      tabHarakat: 'Harakat',
      tabSurahs: 'Suuraalee Gabaabaa',
      tabManners: 'Naamusa Qur’aanaa',
      manners: [
        { titleAr: 'الوضوء قبل لمس المصحف', titleEn: 'Wuduu’a gochuu Qur’aana qabachuu dura' },
        { titleAr: 'قول أعوذ بالله وبسم الله', titleEn: 'A’uuzu fi Bismillaah jedhanii jalqabuu' },
        { titleAr: 'الاستماع والإنصات عند التلاوة', titleEn: 'Yeroo dubbifamu callisanii dhaggeeffachuu' },
        { titleAr: 'وضع المصحف في مكان طاهر مرتفع', titleEn: 'Qur’aana iddoo qulqulluu fi ol’aanaa kaa’uu' },
        { titleAr: 'الترتيل وتحسين الصوت بالقرآن', titleEn: 'Suuta, tartiilaan fi sagalee bareedaan dubbisuu' },
        { titleAr: 'العمل بما في القرآن الكريم', titleEn: 'Waan Qur’aanichi jedhu hojii irra oolchuu' },
      ],
    },
    names: {
      gridView: 'Kaardii',
      listView: 'Tarree',
      memorizedCount: 'Hifzame',
    },
  },
  ar: {
    hubTitle: 'الأدوات (Tools)',
    hubSubtitle: 'أدوات القرآن الكريم والحفظ تعمل بالكامل دون إنترنت',
    backToTools: 'العودة إلى الأدوات',
    backToApp: 'رجوع',
    tools: {
      khatm_calc: { title: 'حاسبة ختم القرآن', subtitle: 'احسب وردك اليومي وتاريخ الختم' },
      quran_quiz: { title: 'اختبار القرآن', subtitle: 'أسئلة متنوعة في معلومات القرآن' },
      hifz_test: { title: 'اختبار الحفظ', subtitle: 'اختبر حفظك بأسئلة عشوائية' },
      hifz_plan: { title: 'خطة حفظ القرآن الكريم', subtitle: 'جدول يومي تفاعلي مع المراجعة' },
      kids_quran: { title: 'تعليم القرآن للأطفال', subtitle: 'الحروف والحركات وقصار السور' },
      names_99: { title: 'أسماء الله الحسنى', subtitle: 'الأسماء التسعة والتسعون مع المعاني' },
    },
    common: {
      search: 'ابحث...',
      reset: 'إعادة ضبط',
      next: 'التالي',
      previous: 'السابق',
      score: 'النتيجة',
      bestScore: 'أفضل نتيجة',
      memorized: 'تم الحفظ',
      markLearned: 'تم التعلّم',
      days: 'أيام',
      weeks: 'أسابيع',
      pages: 'صفحة',
      pagesPerDay: 'صفحات يومياً',
      finishDate: 'تاريخ الختم المتوقع',
      perPrayer: 'بعد كل صلاة',
      startPage: 'صفحة البداية',
      totalPages: 'إجمالي الصفحات',
      revealAnswer: 'إظهار التكملة / الإجابة',
      hideAnswer: 'إخفاء الإجابة',
      correct: 'صحيح / متقن',
      needsReview: 'يحتاج مراجعة',
      randomQuestion: 'سؤال عشوائي جديد',
      allJuz: 'جميع الأجزاء',
      tryAgain: 'إعادة المحاولة',
    },
    khatm: {
      modeByDays: 'حسب عدد الأيام',
      modeByPages: 'حسب الصفحات اليومية',
      targetDays: 'عدد الأيام لختم القرآن',
      dailyPagesInput: 'عدد الصفحات يومياً',
      remainingPages: 'الصفحات المتبقية',
      juzPerDay: 'أجزاء يومياً',
      prayersBreakdown: 'التوزيع على الصلوات الخمس',
      prayers: ['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء'],
    },
    plan: {
      scopeFull: 'القرآن كاملاً (604 صفحات)',
      scopeJuz30: 'جزء عمّ (23 صفحة)',
      scopeJuz29_30: 'جزآ تبارك وعمّ (43 صفحة)',
      scopeJuz1_5: 'الأجزاء 1–5 (101 صفحة)',
      newPerDay: 'الحفظ الجديد يومياً',
      daysPerWeek: 'أيام الحفظ أسبوعياً',
      progressLabel: 'نسبة إنجاز الخطة',
      dayLabel: 'اليوم',
      newTask: 'حفظ جديد',
      revisionTask: 'مراجعة',
    },
    kids: {
      tabAlphabet: 'الحروف الهجائية (28)',
      tabHarakat: 'الحركات',
      tabSurahs: 'قصار السور',
      tabManners: 'آداب القرآن',
      manners: [
        { titleAr: 'الوضوء قبل لمس المصحف', titleEn: 'الوضوء قبل مسّ المصحف' },
        { titleAr: 'الاستعاذة والبسملة', titleEn: 'قول أعوذ بالله وبسم الله عند البدء' },
        { titleAr: 'الاستماع والإنصات', titleEn: 'الإنصات بأدب عند تلاوة القرآن' },
        { titleAr: 'حفظ المصحف في مكان طاهر', titleEn: 'وضع المصحف في مكان نظيف ومرتفع' },
        { titleAr: 'الترتيل والتدبر', titleEn: 'القراءة بهدوء وترتيل وصوت حسن' },
        { titleAr: 'العمل بالقرآن الكريم', titleEn: 'تطبيق تعاليم القرآن في حياتنا' },
      ],
    },
    names: {
      gridView: 'بطاقات',
      listView: 'قائمة',
      memorizedCount: 'المحفوظ',
    },
  },
  en: {
    hubTitle: 'Tools (أدوات)',
    hubSubtitle: 'Offline Quran learning, planning, and memorization tools',
    backToTools: 'Back to Tools',
    backToApp: 'Back',
    tools: {
      khatm_calc: { title: 'Quran Completion Calculator', subtitle: 'حاسبة ختم القرآن' },
      quran_quiz: { title: 'Quran Quiz & Test', subtitle: 'اختبار القرآن' },
      hifz_test: { title: 'Memorization Test', subtitle: 'اختبار الحفظ' },
      hifz_plan: { title: 'Quran Memorization Plan', subtitle: 'خطة حفظ القرآن الكريم' },
      kids_quran: { title: 'Quran Lessons for Kids', subtitle: 'تعليم القرآن للأطفال' },
      names_99: { title: '99 Names of Allah', subtitle: 'أسماء الله الحسنى' },
    },
    common: {
      search: 'Search...',
      reset: 'Reset',
      next: 'Next',
      previous: 'Previous',
      score: 'Score',
      bestScore: 'Best Score',
      memorized: 'Memorized',
      markLearned: 'Learned',
      days: 'days',
      weeks: 'weeks',
      pages: 'pages',
      pagesPerDay: 'Pages / day',
      finishDate: 'Estimated finish date',
      perPrayer: 'Per daily prayer',
      startPage: 'Start page',
      totalPages: 'Total pages',
      revealAnswer: 'Show continuation',
      hideAnswer: 'Hide answer',
      correct: 'Correct',
      needsReview: 'Needs review',
      randomQuestion: 'Random prompt',
      allJuz: 'All Juz',
      tryAgain: 'Try again',
    },
    khatm: {
      modeByDays: 'By target days',
      modeByPages: 'By pages per day',
      targetDays: 'Target days to finish',
      dailyPagesInput: 'Pages read per day',
      remainingPages: 'Remaining pages',
      juzPerDay: 'Juz per day',
      prayersBreakdown: 'Split across 5 daily prayers',
      prayers: ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'],
    },
    plan: {
      scopeFull: 'Full Quran (604 pages)',
      scopeJuz30: 'Juz 30 / Amma (23 pages)',
      scopeJuz29_30: 'Juz 29–30 (43 pages)',
      scopeJuz1_5: 'Juz 1–5 (101 pages)',
      newPerDay: 'New pages per day',
      daysPerWeek: 'Study days / week',
      progressLabel: 'Plan progress',
      dayLabel: 'Day',
      newTask: 'New Hifz',
      revisionTask: 'Revision',
    },
    kids: {
      tabAlphabet: 'Arabic Alphabet (28)',
      tabHarakat: 'Vowels (Harakat)',
      tabSurahs: 'Short Surahs',
      tabManners: 'Quran Manners',
      manners: [
        { titleAr: 'الوضوء قبل لمس المصحف', titleEn: 'Be clean and perform Wudu before holding the Mushaf' },
        { titleAr: 'الاستعاذة والبسملة', titleEn: 'Begin with A’udhu billah and Bismillah' },
        { titleAr: 'الاستماع والإنصات', titleEn: 'Listen quietly and respectfully when recited' },
        { titleAr: 'حفظ المصحف في مكان طاهر', titleEn: 'Keep the Quran in a clean, elevated place' },
        { titleAr: 'الترتيل والتدبر', titleEn: 'Recite slowly, clearly, and with a calm voice' },
        { titleAr: 'العمل بالقرآن الكريم', titleEn: 'Practice good deeds taught by the Quran' },
      ],
    },
    names: {
      gridView: 'Cards',
      listView: 'List',
      memorizedCount: 'Memorized',
    },
  },
  am: {
    hubTitle: 'መሳሪያዎች — Tools (أدوات)',
    hubSubtitle: 'ያለ ኢንተርኔት (Offline) የሚሰሩ የቁርኣን መሳሪያዎች',
    backToTools: 'ወደ መሳሪያዎች ተመለስ',
    backToApp: 'ተመለስ',
    tools: {
      khatm_calc: { title: 'حاسبة ختم القرآن', subtitle: 'የቁርኣን ማጠናቀቂያ ስሌት' },
      quran_quiz: { title: 'اختبار القرآن', subtitle: 'የቁርኣን ጥያቄና መልስ' },
      hifz_test: { title: 'اختبار الحفظ', subtitle: 'የሂፍዝ ፈተና' },
      hifz_plan: { title: 'خطة حفظ القرآن الكريم', subtitle: 'የቁርኣን ሂፍዝ እቅድ' },
      kids_quran: { title: 'تعليم القرآن للأطفال', subtitle: 'የህፃናት ቁርኣን ትምህርት' },
      names_99: { title: 'أسماء الله الحسنى', subtitle: 'የአላህ 99 ስሞች' },
    },
    common: {
      search: 'ፈልግ...',
      reset: 'እንደገና ጀምር',
      next: 'ቀጣይ',
      previous: 'ቀዳሚ',
      score: 'ውጤት',
      bestScore: 'ምርጥ ውጤት',
      memorized: 'ተሸምድዷል',
      markLearned: 'ተምሬያለሁ',
      days: 'ቀናት',
      weeks: 'ሳምንታት',
      pages: 'ገጽ',
      pagesPerDay: 'በቀን ገጾች',
      finishDate: 'የማጠናቀቂያ ቀን',
      perPrayer: 'በየሶላቱ',
      startPage: 'መነሻ ገጽ',
      totalPages: 'ጠቅላላ ገጾች',
      revealAnswer: 'መልስ / ቀጣይ አሳይ',
      hideAnswer: 'መልስ ደብቅ',
      correct: 'ትክክል',
      needsReview: 'ክለሳ ያስፈልጋል',
      randomQuestion: 'የዘፈቀደ ጥያቄ',
      allJuz: 'ሁሉም ጁዝ',
      tryAgain: 'እንደገና ሞክር',
    },
    khatm: {
      modeByDays: 'በቀናት ብዛት',
      modeByPages: 'በቀን ገጾች',
      targetDays: 'የማጠናቀቂያ ቀናት',
      dailyPagesInput: 'በቀን የሚነበቡ ገጾች',
      remainingPages: 'የቀሩ ገጾች',
      juzPerDay: 'ጁዝ በቀን',
      prayersBreakdown: 'በ5ቱ ሶላቶች ክፍፍል',
      prayers: ['ፈጅር', 'ዙህር', 'አስር', 'መግሪብ', 'ኢሻ'],
    },
    plan: {
      scopeFull: 'ሙሉ ቁርኣን (604 ገጽ)',
      scopeJuz30: 'ጁዝ 30 (23 ገጽ)',
      scopeJuz29_30: 'ጁዝ 29–30 (43 ገጽ)',
      scopeJuz1_5: 'ጁዝ 1–5 (101 ገጽ)',
      newPerDay: 'አዲስ ገጾች በቀን',
      daysPerWeek: 'ቀናት በሳምንት',
      progressLabel: 'የእቅድ እድገት',
      dayLabel: 'ቀን',
      newTask: 'አዲስ ሂፍዝ',
      revisionTask: 'ሙራጃዓ',
    },
    kids: {
      tabAlphabet: 'የአረብኛ ፊደላት (28)',
      tabHarakat: 'ሀረካት',
      tabSurahs: 'አጫጭር ሱራዎች',
      tabManners: 'የቁርኣን ስነ-ምግባር',
      manners: [
        { titleAr: 'الوضوء قبل لمس المصحف', titleEn: 'ሙስሐፍን ከመንካት በፊት ውዱዕ ማድረግ' },
        { titleAr: 'الاستعاذة والبسملة', titleEn: 'በአኡዙ እና በቢስሚላህ መጀመር' },
        { titleAr: 'الاستماع والإنصات', titleEn: 'ሲቀራ በዝምታ እና በክብር ማዳመጥ' },
        { titleAr: 'حفظ المصحف في مكان طاهر', titleEn: 'ቁርኣንን በንፁህ እና ከፍ ባለ ቦታ ማስቀመጥ' },
        { titleAr: 'الترتيل والتدبر', titleEn: 'በተረጋጋ እና ውብ ድምፅ መቅራት' },
        { titleAr: 'العمل بالقرآن الكريم', titleEn: 'በቁርኣን ትምህርት መስራት' },
      ],
    },
    names: {
      gridView: 'ካርዶች',
      listView: 'ዝርዝር',
      memorizedCount: 'የተሸመደደ',
    },
  },
};

export const NAMES_OF_ALLAH: NameOfAllah[] = [
  { number: 1, arabic: 'الرَّحْمَنُ', translit: 'Ar-Rahman', meaningEn: 'The Most Merciful', meaningAr: 'ذو الرحمة الواسعة لجميع خلقه' },
  { number: 2, arabic: 'الرَّحِيمُ', translit: 'Ar-Rahim', meaningEn: 'The Bestower of Mercy', meaningAr: 'المختص برحمته للمؤمنين' },
  { number: 3, arabic: 'الْمَلِكُ', translit: 'Al-Malik', meaningEn: 'The Sovereign King', meaningAr: 'المالك لجميع المخلوقات المتصرف فيها' },
  { number: 4, arabic: 'الْقُدُّوسُ', translit: 'Al-Quddus', meaningEn: 'The Pure & Holy', meaningAr: 'المنزّه عن كل نقص وعيب' },
  { number: 5, arabic: 'السَّلَامُ', translit: 'As-Salam', meaningEn: 'The Source of Peace', meaningAr: 'السالم من كل نقص وواهب الأمان' },
  { number: 6, arabic: 'الْمُؤْمِنُ', translit: 'Al-Mu’min', meaningEn: 'The Giver of Security', meaningAr: 'المصدق لرسله والمؤمّن لعباده' },
  { number: 7, arabic: 'الْمُهَيْمِنُ', translit: 'Al-Muhaymin', meaningEn: 'The Guardian', meaningAr: 'الرقيب الشاهد المطلع على كل شيء' },
  { number: 8, arabic: 'الْعَزِيزُ', translit: 'Al-Aziz', meaningEn: 'The Almighty', meaningAr: 'القوي الغالب الذي لا يُغلب' },
  { number: 9, arabic: 'الْجَبَّارُ', translit: 'Al-Jabbar', meaningEn: 'The Compeller & Restorer', meaningAr: 'الذي يجبر القلوب ويقهر الجبابرة' },
  { number: 10, arabic: 'الْمُتَكَبِّرُ', translit: 'Al-Mutakabbir', meaningEn: 'The Supreme', meaningAr: 'المتعالي عن صفات الخلق والنقص' },
  { number: 11, arabic: 'الْخَالِقُ', translit: 'Al-Khaliq', meaningEn: 'The Creator', meaningAr: 'الموجد للأشياء من العدم' },
  { number: 12, arabic: 'الْبَارِئُ', translit: 'Al-Bari', meaningEn: 'The Evolver', meaningAr: 'خالق الخلق بريئاً من التفاوت' },
  { number: 13, arabic: 'الْمُصَوِّرُ', translit: 'Al-Musawwir', meaningEn: 'The Fashioner', meaningAr: 'الذي صوّر المخلوقات كيف يشاء' },
  { number: 14, arabic: 'الْغَفَّارُ', translit: 'Al-Ghaffar', meaningEn: 'The Perpetual Forgiver', meaningAr: 'الكثير المغفرة لذنوب عباده' },
  { number: 15, arabic: 'الْقَهَّارُ', translit: 'Al-Qahhar', meaningEn: 'The All-Prevailing', meaningAr: 'الذي خضع له كل شيء' },
  { number: 16, arabic: 'الْوَهَّابُ', translit: 'Al-Wahhab', meaningEn: 'The Supreme Bestower', meaningAr: 'كثير العطاء والهبات بلا مقابل' },
  { number: 17, arabic: 'الرَّزَّاقُ', translit: 'Ar-Razzaq', meaningEn: 'The Provider', meaningAr: 'الذي يرزق جميع الخلائق' },
  { number: 18, arabic: 'الْفَتَّاحُ', translit: 'Al-Fattah', meaningEn: 'The Opener & Judge', meaningAr: 'الذي يفتح أبواب الرحمة والخير' },
  { number: 19, arabic: 'الْعَلِيمُ', translit: 'Al-Alim', meaningEn: 'The All-Knowing', meaningAr: 'المحيط علمه بكل شيء' },
  { number: 20, arabic: 'الْقَابِضُ', translit: 'Al-Qabid', meaningEn: 'The Withholder', meaningAr: 'الذي يقبض الرزق والأرواح بحكمته' },
  { number: 21, arabic: 'الْبَاسِطُ', translit: 'Al-Basit', meaningEn: 'The Extender', meaningAr: 'الذي يبسط الرزق والرحمة لعباده' },
  { number: 22, arabic: 'الْخَافِضُ', translit: 'Al-Khafid', meaningEn: 'The Abaser', meaningAr: 'الذي يخفض من يستحق بحكمته' },
  { number: 23, arabic: 'الرَّافِعُ', translit: 'Ar-Rafi', meaningEn: 'The Exalter', meaningAr: 'الذي يرفع المؤمنين وأهل العلم' },
  { number: 24, arabic: 'الْمُعِزُّ', translit: 'Al-Mu’izz', meaningEn: 'The Giver of Honor', meaningAr: 'الذي يهب العزة لمن يشاء' },
  { number: 25, arabic: 'الْمُذِلُّ', translit: 'Al-Mudhill', meaningEn: 'The Humiliator', meaningAr: 'الذي يذل المتكبرين بعدله' },
  { number: 26, arabic: 'السَّمِيعُ', translit: 'As-Sami', meaningEn: 'The All-Hearing', meaningAr: 'الذي يسمع جميع الأصوات' },
  { number: 27, arabic: 'الْبَصِيرُ', translit: 'Al-Basir', meaningEn: 'The All-Seeing', meaningAr: 'الذي يبصر كل شيء ظاهر وخفي' },
  { number: 28, arabic: 'الْحَكَمُ', translit: 'Al-Hakam', meaningEn: 'The Judge', meaningAr: 'الحاكم العدل الذي لا راد لحكمه' },
  { number: 29, arabic: 'الْعَدْلُ', translit: 'Al-Adl', meaningEn: 'The Utterly Just', meaningAr: 'المنزّه عن الظلم في قضائه' },
  { number: 30, arabic: 'اللَّطِيفُ', translit: 'Al-Latif', meaningEn: 'The Subtle & Gentle', meaningAr: 'الرفيق بعباده العالم بدقائق الأمور' },
  { number: 31, arabic: 'الْخَبِيرُ', translit: 'Al-Khabir', meaningEn: 'The All-Aware', meaningAr: 'العالم ببواطن الأمور وخفاياها' },
  { number: 32, arabic: 'الْحَلِيمُ', translit: 'Al-Halim', meaningEn: 'The Forbearing', meaningAr: 'الذي لا يعاجل العاصين بالعقوبة' },
  { number: 33, arabic: 'الْعَظِيمُ', translit: 'Al-Azim', meaningEn: 'The Magnificent', meaningAr: 'الذي له العظمة المطلقة' },
  { number: 34, arabic: 'الْغَفُورُ', translit: 'Al-Ghafur', meaningEn: 'The Great Forgiver', meaningAr: 'الذي يستر الذنوب ويعفو عنها' },
  { number: 35, arabic: 'الشَّكُورُ', translit: 'Ash-Shakur', meaningEn: 'The Most Appreciative', meaningAr: 'الذي يجازي على العمل القليل بالكثير' },
  { number: 36, arabic: 'الْعَلِيُّ', translit: 'Al-Ali', meaningEn: 'The Most High', meaningAr: 'المتعالي فوق خلقه بذاته وقدره' },
  { number: 37, arabic: 'الْكَبِيرُ', translit: 'Al-Kabir', meaningEn: 'The Greatest', meaningAr: 'الأكبر من كل شيء جلّ وعلا' },
  { number: 38, arabic: 'الْحَفِيظُ', translit: 'Al-Hafiz', meaningEn: 'The Preserver', meaningAr: 'الحافظ لجميع خلقه وأعمال عباده' },
  { number: 39, arabic: 'الْمُقِيتُ', translit: 'Al-Muqit', meaningEn: 'The Sustainer', meaningAr: 'الموصل إلى كل مخلوق قوته' },
  { number: 40, arabic: 'الْحَسِيبُ', translit: 'Al-Hasib', meaningEn: 'The Reckoner', meaningAr: 'الكافي لعباده المحاسب لهم' },
  { number: 41, arabic: 'الْجَلِيلُ', translit: 'Al-Jalil', meaningEn: 'The Majestic', meaningAr: 'المتصف بصفات الجلال والكمال' },
  { number: 42, arabic: 'الْكَرِيمُ', translit: 'Al-Karim', meaningEn: 'The Generous', meaningAr: 'الكثير الخير والعطاء والفضل' },
  { number: 43, arabic: 'الرَّقِيبُ', translit: 'Ar-Raqib', meaningEn: 'The Watchful', meaningAr: 'المراقب لأحوال العباد وأعمالهم' },
  { number: 44, arabic: 'الْمُجِيبُ', translit: 'Al-Mujib', meaningEn: 'The Responsive', meaningAr: 'الذي يجيب دعاء السائلين' },
  { number: 45, arabic: 'الْوَاسِعُ', translit: 'Al-Wasi', meaningEn: 'The All-Encompassing', meaningAr: 'الذي وسع علمه ورحمته كل شيء' },
  { number: 46, arabic: 'الْحَكِيمُ', translit: 'Al-Hakim', meaningEn: 'The All-Wise', meaningAr: 'الذي يضع كل شيء في موضعه' },
  { number: 47, arabic: 'الْوَدُودُ', translit: 'Al-Wadud', meaningEn: 'The Most Loving', meaningAr: 'المحب لعباده الصالحين المحبوب في قلوبهم' },
  { number: 48, arabic: 'الْمَجِيدُ', translit: 'Al-Majid', meaningEn: 'The Glorious', meaningAr: 'العظيم الشأن كثير الإحسان' },
  { number: 49, arabic: 'الْبَاعِثُ', translit: 'Al-Ba’ith', meaningEn: 'The Resurrector', meaningAr: 'الذي يبعث الخلق يوم القيامة' },
  { number: 50, arabic: 'الشَّهِيدُ', translit: 'Ash-Shahid', meaningEn: 'The Witness', meaningAr: 'المطلع على كل شيء لا يغيب عنه شيء' },
  { number: 51, arabic: 'الْحَقُّ', translit: 'Al-Haqq', meaningEn: 'The Truth', meaningAr: 'الموجود حقاً والثابت وعده' },
  { number: 52, arabic: 'الْوَكِيلُ', translit: 'Al-Wakil', meaningEn: 'The Trustee', meaningAr: 'الذي يتوكل عليه العباد في أمورهم' },
  { number: 53, arabic: 'الْقَوِيُّ', translit: 'Al-Qawiyy', meaningEn: 'The Most Strong', meaningAr: 'صاحب القوة الكاملة التي لا تضعف' },
  { number: 54, arabic: 'الْمَتِينُ', translit: 'Al-Matin', meaningEn: 'The Firm & Steadfast', meaningAr: 'الشديد القوة الذي لا يعجزه شيء' },
  { number: 55, arabic: 'الْوَلِيُّ', translit: 'Al-Waliyy', meaningEn: 'The Protecting Friend', meaningAr: 'الناصر والمعين للمؤمنين' },
  { number: 56, arabic: 'الْحَمِيدُ', translit: 'Al-Hamid', meaningEn: 'The Praiseworthy', meaningAr: 'المستحق للحمد والثناء في كل حال' },
  { number: 57, arabic: 'الْمُحْصِي', translit: 'Al-Muhsi', meaningEn: 'The All-Enumerating', meaningAr: 'الذي أحصى كل شيء عدداً' },
  { number: 58, arabic: 'الْمُبْدِئُ', translit: 'Al-Mubdi', meaningEn: 'The Originator', meaningAr: 'الذي أنشأ الخلق أول مرة' },
  { number: 59, arabic: 'الْمُعِيدُ', translit: 'Al-Mu’id', meaningEn: 'The Restorer', meaningAr: 'الذي يعيد الخلق بعد الموت' },
  { number: 60, arabic: 'الْمُحْيِي', translit: 'Al-Muhyi', meaningEn: 'The Giver of Life', meaningAr: 'واهب الحياة للعباد والأرض' },
  { number: 61, arabic: 'الْمُمِيتُ', translit: 'Al-Mumit', meaningEn: 'The Causer of Death', meaningAr: 'الذي يقدر الموت على الأحياء' },
  { number: 62, arabic: 'الْحَيُّ', translit: 'Al-Hayy', meaningEn: 'The Ever-Living', meaningAr: 'الذي لا يموت وله الحياة الكاملة' },
  { number: 63, arabic: 'الْقَيُّومُ', translit: 'Al-Qayyum', meaningEn: 'The Self-Sustaining', meaningAr: 'القائم بنفسه المقيم لغيره' },
  { number: 64, arabic: 'الْوَاجِدُ', translit: 'Al-Wajid', meaningEn: 'The Perceiver & Finder', meaningAr: 'الغني الذي لا يفتقر إلى شيء' },
  { number: 65, arabic: 'الْمَاجِدُ', translit: 'Al-Majid', meaningEn: 'The Noble & Illustrious', meaningAr: 'ذو المجد والكرم العظيم' },
  { number: 66, arabic: 'الْوَاحِدُ', translit: 'Al-Wahid', meaningEn: 'The One', meaningAr: 'المنفرد في ذاته وصفاته وأفعاله' },
  { number: 67, arabic: 'الأَحَدُ', translit: 'Al-Ahad', meaningEn: 'The Unique One', meaningAr: 'الذي لا شريك له ولا نظير' },
  { number: 68, arabic: 'الصَّمَدُ', translit: 'As-Samad', meaningEn: 'The Eternal Refuge', meaningAr: 'الذي تُقصد إليه جميع الحوائج' },
  { number: 69, arabic: 'الْقَادِرُ', translit: 'Al-Qadir', meaningEn: 'The Capable', meaningAr: 'صاحب القدرة المطلقة على كل شيء' },
  { number: 70, arabic: 'الْمُقْتَدِرُ', translit: 'Al-Muqtadir', meaningEn: 'The All-Powerful', meaningAr: 'العظيم القدرة النافذة مشيئته' },
  { number: 71, arabic: 'الْمُقَدِّمُ', translit: 'Al-Muqaddim', meaningEn: 'The Expediter', meaningAr: 'الذي يقدّم ما يشاء بحكمته' },
  { number: 72, arabic: 'الْمُؤَخِّرُ', translit: 'Al-Mu’akhkhir', meaningEn: 'The Delayer', meaningAr: 'الذي يؤخر ما يشاء بحكمته' },
  { number: 73, arabic: 'الأَوَّلُ', translit: 'Al-Awwal', meaningEn: 'The First', meaningAr: 'الذي ليس قبله شيء' },
  { number: 74, arabic: 'الآخِرُ', translit: 'Al-Akhir', meaningEn: 'The Last', meaningAr: 'الذي ليس بعده شيء' },
  { number: 75, arabic: 'الظَّاهِرُ', translit: 'Az-Zahir', meaningEn: 'The Manifest', meaningAr: 'العالي فوق كل شيء بدلائله' },
  { number: 76, arabic: 'الْبَاطِنُ', translit: 'Al-Batin', meaningEn: 'The Hidden', meaningAr: 'الأقرب الذي لا يُدرك بالأبصار' },
  { number: 77, arabic: 'الْوَالِي', translit: 'Al-Wali', meaningEn: 'The Governor', meaningAr: 'المتولي لأمور الخلق وتدبيرها' },
  { number: 78, arabic: 'الْمُتَعَالِي', translit: 'Al-Muta’ali', meaningEn: 'The Self-Exalted', meaningAr: 'المتنزّه عن صفات المخلوقين' },
  { number: 79, arabic: 'الْبَرُّ', translit: 'Al-Barr', meaningEn: 'The Source of Goodness', meaningAr: 'العطوف الرحيم كثير الإحسان' },
  { number: 80, arabic: 'التَّوَّابُ', translit: 'At-Tawwab', meaningEn: 'The Accepter of Repentance', meaningAr: 'الذي يوفق للتوبة ويقبلها' },
  { number: 81, arabic: 'الْمُنْتَقِمُ', translit: 'Al-Muntaqim', meaningEn: 'The Avenger', meaningAr: 'المعاقب للظالمين بعدله' },
  { number: 82, arabic: 'الْعَفُوُّ', translit: 'Al-Afuww', meaningEn: 'The Pardoner', meaningAr: 'الذي يمحو السيئات ويتجاوز عنها' },
  { number: 83, arabic: 'الرَّؤُوفُ', translit: 'Ar-Ra’uf', meaningEn: 'The Most Compassionate', meaningAr: 'الشديد الرحمة واللطف بعباده' },
  { number: 84, arabic: 'مَالِكُ الْمُلْكِ', translit: 'Malik-ul-Mulk', meaningEn: 'Owner of All Sovereignty', meaningAr: 'المتصرف في ملكه كيف يشاء' },
  { number: 85, arabic: 'ذُو الْجَلَالِ وَالإِكْرَامِ', translit: 'Dhul-Jalali wal-Ikram', meaningEn: 'Lord of Majesty & Honor', meaningAr: 'المستحق للتعظيم والإكرام' },
  { number: 86, arabic: 'الْمُقْسِطُ', translit: 'Al-Muqsit', meaningEn: 'The Equitable', meaningAr: 'العادل المنصف في حكمه' },
  { number: 87, arabic: 'الْجَامِعُ', translit: 'Al-Jami', meaningEn: 'The Gatherer', meaningAr: 'الذي يجمع الناس ليوم لا ريب فيه' },
  { number: 88, arabic: 'الْغَنِيُّ', translit: 'Al-Ghaniyy', meaningEn: 'The Self-Sufficient', meaningAr: 'المستغني عن جميع خلقه' },
  { number: 89, arabic: 'الْمُغْنِي', translit: 'Al-Mughni', meaningEn: 'The Enricher', meaningAr: 'الذي يغني من يشاء من عباده' },
  { number: 90, arabic: 'الْمَانِعُ', translit: 'Al-Mani', meaningEn: 'The Preventer', meaningAr: 'الذي يمنع الضر بحكمته' },
  { number: 91, arabic: 'الضَّارُّ', translit: 'Ad-Darr', meaningEn: 'The Distresser (by Wisdom)', meaningAr: 'لا يقع ضر إلا بإذنه ومشيئته' },
  { number: 92, arabic: 'النَّافِعُ', translit: 'An-Nafi', meaningEn: 'The Benefactor', meaningAr: 'لا يقع نفع إلا بفضله ومشيئته' },
  { number: 93, arabic: 'النُّورُ', translit: 'An-Nur', meaningEn: 'The Light', meaningAr: 'نور السماوات والأرض والهادي' },
  { number: 94, arabic: 'الْهَادِي', translit: 'Al-Hadi', meaningEn: 'The Guide', meaningAr: 'الذي يهدي القلوب إلى الحق' },
  { number: 95, arabic: 'الْبَدِيعُ', translit: 'Al-Badi', meaningEn: 'The Incomparable Originator', meaningAr: 'خالق الخلق على غير مثال سابق' },
  { number: 96, arabic: 'الْبَاقِي', translit: 'Al-Baqi', meaningEn: 'The Everlasting', meaningAr: 'الدائم الوجود الذي لا يفنى' },
  { number: 97, arabic: 'الْوَارِثُ', translit: 'Al-Warith', meaningEn: 'The Inheritor', meaningAr: 'الباقي بعد فناء الخلق أجمعين' },
  { number: 98, arabic: 'الرَّشِيدُ', translit: 'Ar-Rashid', meaningEn: 'The Guide to the Right Path', meaningAr: 'الذي يرشد خلقه إلى مصالحهم' },
  { number: 99, arabic: 'الصَّبُورُ', translit: 'As-Sabur', meaningEn: 'The Patient', meaningAr: 'الذي لا يعاجل بالجزاء ويحلم على عباده' },
];

export const QURAN_QUIZ_QUESTIONS: QuranQuizItem[] = [
  {
    id: 'qq1',
    questionAr: 'كم عدد سور القرآن الكريم؟',
    questionEn: 'How many Surahs are in the Holy Quran?',
    options: [
      { ar: '112 سورة', en: '112 Surahs' },
      { ar: '114 سورة', en: '114 Surahs' },
      { ar: '110 سور', en: '110 Surahs' },
      { ar: '120 سورة', en: '120 Surahs' },
    ],
    correctIndex: 1,
    noteAr: 'يتكوّن القرآن الكريم من 114 سورة و30 جزءاً.',
    noteEn: 'The Quran consists of 114 Surahs divided into 30 Juz.',
  },
  {
    id: 'qq2',
    questionAr: 'كم عدد أجزاء القرآن الكريم؟',
    questionEn: 'How many Juz are in the Quran?',
    options: [
      { ar: '20 جزءاً', en: '20 Juz' },
      { ar: '25 جزءاً', en: '25 Juz' },
      { ar: '30 جزءاً', en: '30 Juz' },
      { ar: '40 جزءاً', en: '40 Juz' },
    ],
    correctIndex: 2,
    noteAr: 'للقرآن الكريم 30 جزءاً و60 حزباً.',
    noteEn: 'There are 30 Juz and 60 Hizb in the Quran.',
  },
  {
    id: 'qq3',
    questionAr: 'ما هي أطول سورة في القرآن الكريم؟',
    questionEn: 'Which is the longest Surah in the Quran?',
    options: [
      { ar: 'سورة آل عمران', en: 'Surah Al-Imran' },
      { ar: 'سورة النساء', en: 'Surah An-Nisa' },
      { ar: 'سورة البقرة', en: 'Surah Al-Baqarah' },
      { ar: 'سورة الأعراف', en: 'Surah Al-A’raf' },
    ],
    correctIndex: 2,
    noteAr: 'سورة البقرة أطول سورة وفيها 286 آية.',
    noteEn: 'Surah Al-Baqarah is the longest with 286 Ayahs.',
  },
  {
    id: 'qq4',
    questionAr: 'ما هي أقصر سورة في القرآن الكريم؟',
    questionEn: 'Which is the shortest Surah in the Quran?',
    options: [
      { ar: 'سورة الإخلاص', en: 'Surah Al-Ikhlas' },
      { ar: 'سورة الكوثر', en: 'Surah Al-Kawthar' },
      { ar: 'سورة العصر', en: 'Surah Al-Asr' },
      { ar: 'سورة الناس', en: 'Surah An-Nas' },
    ],
    correctIndex: 1,
    noteAr: 'سورة الكوثر تتكون من 3 آيات قصيرة.',
    noteEn: 'Surah Al-Kawthar has 3 short Ayahs.',
  },
  {
    id: 'qq5',
    questionAr: 'ما هي السورة التي تسمّى «أم الكتاب»؟',
    questionEn: 'Which Surah is called "Umm al-Kitab" (Mother of the Book)?',
    options: [
      { ar: 'سورة يس', en: 'Surah Yasin' },
      { ar: 'سورة الفاتحة', en: 'Surah Al-Fatihah' },
      { ar: 'سورة الإخلاص', en: 'Surah Al-Ikhlas' },
      { ar: 'سورة الملك', en: 'Surah Al-Mulk' },
    ],
    correctIndex: 1,
    noteAr: 'سورة الفاتحة تُقرأ في كل ركعة من الصلاة.',
    noteEn: 'Surah Al-Fatihah is recited in every Rak’ah of prayer.',
  },
  {
    id: 'qq6',
    questionAr: 'ما هي السورة التي لا تبدأ بالبسملة؟',
    questionEn: 'Which Surah does NOT begin with Bismillah?',
    options: [
      { ar: 'سورة الأنفال', en: 'Surah Al-Anfal' },
      { ar: 'سورة التوبة', en: 'Surah At-Tawbah' },
      { ar: 'سورة النمل', en: 'Surah An-Naml' },
      { ar: 'سورة يونس', en: 'Surah Yunus' },
    ],
    correctIndex: 1,
    noteAr: 'سورة التوبة لا تبدأ بالبسملة، بينما وردت البسملة مرتين في سورة النمل.',
    noteEn: 'Surah At-Tawbah has no Bismillah at the start; Surah An-Naml contains it twice.',
  },
  {
    id: 'qq7',
    questionAr: 'كم عدد آيات سورة الفاتحة؟',
    questionEn: 'How many Ayahs are in Surah Al-Fatihah?',
    options: [
      { ar: '5 آيات', en: '5 Ayahs' },
      { ar: '6 آيات', en: '6 Ayahs' },
      { ar: '7 آيات', en: '7 Ayahs' },
      { ar: '8 آيات', en: '8 Ayahs' },
    ],
    correctIndex: 2,
    noteAr: 'سورة الفاتحة هي السبع المثاني.',
    noteEn: 'Surah Al-Fatihah consists of 7 Ayahs.',
  },
  {
    id: 'qq8',
    questionAr: 'في أي شهر نزل القرآن الكريم؟',
    questionEn: 'In which Islamic month was the Quran first revealed?',
    options: [
      { ar: 'شعبان', en: 'Sha’ban' },
      { ar: 'رمضان', en: 'Ramadan' },
      { ar: 'محرم', en: 'Muharram' },
      { ar: 'رجب', en: 'Rajab' },
    ],
    correctIndex: 1,
    noteAr: 'قال تعالى: ﴿شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ﴾.',
    noteEn: 'Surah Al-Baqarah (2:185) mentions Ramadan as the month of revelation.',
  },
  {
    id: 'qq9',
    questionAr: 'ما هي السورة التي تعدل ثلث القرآن؟',
    questionEn: 'Which Surah is equal in reward to one-third of the Quran?',
    options: [
      { ar: 'سورة الفلق', en: 'Surah Al-Falaq' },
      { ar: 'سورة الإخلاص', en: 'Surah Al-Ikhlas' },
      { ar: 'سورة الكافرون', en: 'Surah Al-Kafirun' },
      { ar: 'سورة القدر', en: 'Surah Al-Qadr' },
    ],
    correctIndex: 1,
    noteAr: 'ورد في الحديث الصحيح أن سورة الإخلاص تعدل ثلث القرآن.',
    noteEn: 'Prophetic hadith confirms Surah Al-Ikhlas equals one-third of the Quran.',
  },
  {
    id: 'qq10',
    questionAr: 'ما هي أعظم آية في القرآن الكريم؟',
    questionEn: 'Which is the greatest Ayah in the Quran?',
    options: [
      { ar: 'آية الدَّين', en: 'Ayah ad-Dayn' },
      { ar: 'آية الكرسي', en: 'Ayat al-Kursi' },
      { ar: 'آية النور', en: 'Ayah an-Nur' },
      { ar: 'أول آية في سورة الكهف', en: 'First Ayah of Al-Kahf' },
    ],
    correctIndex: 1,
    noteAr: 'آية الكرسي هي الآية 255 من سورة البقرة.',
    noteEn: 'Ayat al-Kursi is Surah Al-Baqarah, verse 255.',
  },
  {
    id: 'qq11',
    questionAr: 'في أي سورة توجد آية الكرسي؟',
    questionEn: 'In which Surah is Ayat al-Kursi located?',
    options: [
      { ar: 'سورة آل عمران', en: 'Al-Imran' },
      { ar: 'سورة البقرة', en: 'Al-Baqarah' },
      { ar: 'سورة المائدة', en: 'Al-Ma’idah' },
      { ar: 'سورة التوبة', en: 'At-Tawbah' },
    ],
    correctIndex: 1,
    noteAr: 'تقع في الجزء الثالث من سورة البقرة (الآية 255).',
    noteEn: 'Located in Juz 3, Surah Al-Baqarah (2:255).',
  },
  {
    id: 'qq12',
    questionAr: 'كم عدد صفحات مصحف المدينة القياسي؟',
    questionEn: 'How many pages are in the standard Madinah Mushaf?',
    options: [
      { ar: '504 صفحات', en: '504 pages' },
      { ar: '584 صفحة', en: '584 pages' },
      { ar: '604 صفحات', en: '604 pages' },
      { ar: '620 صفحة', en: '620 pages' },
    ],
    correctIndex: 2,
    noteAr: 'يتكون مصحف المدينة المنورة القياسي من 604 صفحات.',
    noteEn: 'The standard Madinah Mushaf has 604 pages.',
  },
];

export const HIFZ_TEST_PROMPTS: HifzTestPrompt[] = [
  {
    id: 'ht1',
    surahNumber: 1,
    surahAr: 'الفاتحة',
    surahEn: 'Al-Fatihah',
    juz: 1,
    promptAyah: '﴿الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ﴾',
    continuation: 'الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
    ayahRange: '2–5',
  },
  {
    id: 'ht2',
    surahNumber: 2,
    surahAr: 'البقرة',
    surahEn: 'Al-Baqarah',
    juz: 3,
    promptAyah: '﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ﴾',
    continuation: 'لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ...',
    ayahRange: '255',
  },
  {
    id: 'ht3',
    surahNumber: 67,
    surahAr: 'الملك',
    surahEn: 'Al-Mulk',
    juz: 29,
    promptAyah: '﴿تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ﴾',
    continuation: 'الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ',
    ayahRange: '1–2',
  },
  {
    id: 'ht4',
    surahNumber: 78,
    surahAr: 'النبأ',
    surahEn: 'An-Naba',
    juz: 30,
    promptAyah: '﴿عَمَّ يَتَسَاءَلُونَ﴾',
    continuation: 'عَنِ النَّبَإِ الْعَظِيمِ ۝ الَّذِي هُمْ فِيهِ مُخْتَلِفُونَ ۝ كَلَّا سَيَعْلَمُونَ',
    ayahRange: '1–4',
  },
  {
    id: 'ht5',
    surahNumber: 87,
    surahAr: 'الأعلى',
    surahEn: 'Al-A’la',
    juz: 30,
    promptAyah: '﴿سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى﴾',
    continuation: 'الَّذِي خَلَقَ فَسَوَّىٰ ۝ وَالَّذِي قَدَّرَ فَهَدَىٰ ۝ وَالَّذِي أَخْرَجَ الْمَرْعَىٰ',
    ayahRange: '1–4',
  },
  {
    id: 'ht6',
    surahNumber: 93,
    surahAr: 'الضحى',
    surahEn: 'Ad-Duha',
    juz: 30,
    promptAyah: '﴿وَالضُّحَىٰ ۝ وَاللَّيْلِ إِذَا سَجَىٰ﴾',
    continuation: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ ۝ وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ',
    ayahRange: '1–4',
  },
  {
    id: 'ht7',
    surahNumber: 94,
    surahAr: 'الشرح',
    surahEn: 'Ash-Sharh',
    juz: 30,
    promptAyah: '﴿أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ﴾',
    continuation: 'وَوَضَعْنَا عَنكَ وِزْرَكَ ۝ الَّذِي أَنقَضَ ظَهْرَكَ ۝ وَرَفَعْنَا لَكَ ذِكْرَكَ',
    ayahRange: '1–4',
  },
  {
    id: 'ht8',
    surahNumber: 97,
    surahAr: 'القدر',
    surahEn: 'Al-Qadr',
    juz: 30,
    promptAyah: '﴿إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ﴾',
    continuation: 'وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ ۝ لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ',
    ayahRange: '1–3',
  },
  {
    id: 'ht9',
    surahNumber: 103,
    surahAr: 'العصر',
    surahEn: 'Al-Asr',
    juz: 30,
    promptAyah: '﴿وَالْعَصْرِ﴾',
    continuation: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
    ayahRange: '1–3',
  },
  {
    id: 'ht10',
    surahNumber: 108,
    surahAr: 'الكوثر',
    surahEn: 'Al-Kawthar',
    juz: 30,
    promptAyah: '﴿إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ﴾',
    continuation: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ ۝ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
    ayahRange: '1–3',
  },
  {
    id: 'ht11',
    surahNumber: 112,
    surahAr: 'الإخلاص',
    surahEn: 'Al-Ikhlas',
    juz: 30,
    promptAyah: '﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾',
    continuation: 'اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    ayahRange: '1–4',
  },
  {
    id: 'ht12',
    surahNumber: 113,
    surahAr: 'الفلق',
    surahEn: 'Al-Falaq',
    juz: 30,
    promptAyah: '﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ﴾',
    continuation: 'مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ',
    ayahRange: '1–3',
  },
  {
    id: 'ht13',
    surahNumber: 114,
    surahAr: 'الناس',
    surahEn: 'An-Nas',
    juz: 30,
    promptAyah: '﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ﴾',
    continuation: 'مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',
    ayahRange: '1–4',
  },
];

export const ARABIC_ALPHABET: ArabicLetterItem[] = [
  { letter: 'أ', nameAr: 'ألف', nameEn: 'Alif', fatha: 'أَ', kasra: 'إِ', damma: 'أُ' },
  { letter: 'ب', nameAr: 'باء', nameEn: 'Ba', fatha: 'بَ', kasra: 'بِ', damma: 'بُ' },
  { letter: 'ت', nameAr: 'تاء', nameEn: 'Ta', fatha: 'تَ', kasra: 'تِ', damma: 'تُ' },
  { letter: 'ث', nameAr: 'ثاء', nameEn: 'Tha', fatha: 'ثَ', kasra: 'ثِ', damma: 'ثُ' },
  { letter: 'ج', nameAr: 'جيم', nameEn: 'Jim', fatha: 'جَ', kasra: 'جِ', damma: 'جُ' },
  { letter: 'ح', nameAr: 'حاء', nameEn: 'Ha', fatha: 'حَ', kasra: 'حِ', damma: 'حُ' },
  { letter: 'خ', nameAr: 'خاء', nameEn: 'Kha', fatha: 'خَ', kasra: 'خِ', damma: 'خُ' },
  { letter: 'د', nameAr: 'دال', nameEn: 'Dal', fatha: 'دَ', kasra: 'دِ', damma: 'دُ' },
  { letter: 'ذ', nameAr: 'ذال', nameEn: 'Dhal', fatha: 'ذَ', kasra: 'ذِ', damma: 'ذُ' },
  { letter: 'ر', nameAr: 'راء', nameEn: 'Ra', fatha: 'رَ', kasra: 'رِ', damma: 'رُ' },
  { letter: 'ز', nameAr: 'زاي', nameEn: 'Zay', fatha: 'زَ', kasra: 'زِ', damma: 'زُ' },
  { letter: 'س', nameAr: 'سين', nameEn: 'Sin', fatha: 'سَ', kasra: 'سِ', damma: 'سُ' },
  { letter: 'ش', nameAr: 'شين', nameEn: 'Shin', fatha: 'شَ', kasra: 'شِ', damma: 'شُ' },
  { letter: 'ص', nameAr: 'صاد', nameEn: 'Sad', fatha: 'صَ', kasra: 'صِ', damma: 'صُ' },
  { letter: 'ض', nameAr: 'ضاد', nameEn: 'Dad', fatha: 'ضَ', kasra: 'ضِ', damma: 'ضُ' },
  { letter: 'ط', nameAr: 'طاء', nameEn: 'Taa', fatha: 'طَ', kasra: 'طِ', damma: 'طُ' },
  { letter: 'ظ', nameAr: 'ظاء', nameEn: 'Zaa', fatha: 'ظَ', kasra: 'ظِ', damma: 'ظُ' },
  { letter: 'ع', nameAr: 'عين', nameEn: 'Ayn', fatha: 'عَ', kasra: 'عِ', damma: 'عُ' },
  { letter: 'غ', nameAr: 'غين', nameEn: 'Ghayn', fatha: 'غَ', kasra: 'غِ', damma: 'غُ' },
  { letter: 'ف', nameAr: 'فاء', nameEn: 'Fa', fatha: 'فَ', kasra: 'فِ', damma: 'فُ' },
  { letter: 'ق', nameAr: 'قاف', nameEn: 'Qaf', fatha: 'قَ', kasra: 'قِ', damma: 'قُ' },
  { letter: 'ك', nameAr: 'كاف', nameEn: 'Kaf', fatha: 'كَ', kasra: 'كِ', damma: 'كُ' },
  { letter: 'ل', nameAr: 'لام', nameEn: 'Lam', fatha: 'لَ', kasra: 'لِ', damma: 'لُ' },
  { letter: 'م', nameAr: 'ميم', nameEn: 'Mim', fatha: 'مَ', kasra: 'مِ', damma: 'مُ' },
  { letter: 'ن', nameAr: 'نون', nameEn: 'Nun', fatha: 'نَ', kasra: 'نِ', damma: 'نُ' },
  { letter: 'هـ', nameAr: 'هاء', nameEn: 'Haa', fatha: 'هَ', kasra: 'هِ', damma: 'هُ' },
  { letter: 'و', nameAr: 'واو', nameEn: 'Waw', fatha: 'وَ', kasra: 'وِ', damma: 'وُ' },
  { letter: 'ي', nameAr: 'ياء', nameEn: 'Ya', fatha: 'يَ', kasra: 'يِ', damma: 'يُ' },
];

export const KIDS_SHORT_SURAHS: ShortSurahLesson[] = [
  {
    id: 'ks_1',
    number: 1,
    nameAr: 'سورة الفاتحة',
    nameEn: 'Al-Fatihah',
    meaningEn: 'The Opening',
    ayahs: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      'الرَّحْمَٰنِ الرَّحِيمِ',
      'مَالِكِ يَوْمِ الدِّينِ',
      'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
      'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
      'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    ],
  },
  {
    id: 'ks_103',
    number: 103,
    nameAr: 'سورة العصر',
    nameEn: 'Al-Asr',
    meaningEn: 'The Time',
    ayahs: [
      'وَالْعَصْرِ',
      'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ',
      'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
    ],
  },
  {
    id: 'ks_108',
    number: 108,
    nameAr: 'سورة الكوثر',
    nameEn: 'Al-Kawthar',
    meaningEn: 'The Abundance',
    ayahs: [
      'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',
      'فَصَلِّ لِرَبِّكَ وَانْحَرْ',
      'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
    ],
  },
  {
    id: 'ks_112',
    number: 112,
    nameAr: 'سورة الإخلاص',
    nameEn: 'Al-Ikhlas',
    meaningEn: 'The Sincerity',
    ayahs: [
      'قُلْ هُوَ اللَّهُ أَحَدٌ',
      'اللَّهُ الصَّمَدُ',
      'لَمْ يَلِدْ وَلَمْ يُولَدْ',
      'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    ],
  },
  {
    id: 'ks_113',
    number: 113,
    nameAr: 'سورة الفلق',
    nameEn: 'Al-Falaq',
    meaningEn: 'The Daybreak',
    ayahs: [
      'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
      'مِن شَرِّ مَا خَلَقَ',
      'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ',
      'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ',
      'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    ],
  },
  {
    id: 'ks_114',
    number: 114,
    nameAr: 'سورة الناس',
    nameEn: 'An-Nas',
    meaningEn: 'Mankind',
    ayahs: [
      'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
      'مَلِكِ النَّاسِ',
      'إِلَٰهِ النَّاسِ',
      'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',
      'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ',
      'مِنَ الْجِنَّةِ وَالنَّاسِ',
    ],
  },
];
