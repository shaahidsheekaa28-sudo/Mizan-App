import type { DayOfWeek, Language } from '../types';

export type CalendarSystem = 'hijri' | 'ethiopian' | 'gregorian';

export interface CalendarDate {
  year: number;
  month: number; // 1-based (1-12 for Hijri/Gregorian, 1-13 for Ethiopian)
  day: number; // 1-based
}

export interface AllCalendarDates {
  iso: string;
  jdn: number;
  dayOfWeek: DayOfWeek;
  weekdayIndex: number; // 0 = Sunday .. 6 = Saturday
  gregorian: CalendarDate;
  ethiopian: CalendarDate;
  hijri: CalendarDate;
}

const ETHIOPIC_EPOCH_JDN = 1723856; // Epoch constant for the Beyene–Kudlek Ethiopian JDN formula (Meskerem 1, 1 E.C. = JDN 1724221)

const WEEKDAY_MAP: DayOfWeek[] = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

export const GREGORIAN_MONTHS: Record<Language, string[]> = {
  om: [
    'Jaanaawarii',
    'Feburaawarii',
    'Maarchii',
    'Eepriilii',
    'Meeyii',
    'Juunii',
    'Juulaayii',
    'Oogastii',
    'Seepptembar',
    'Oktoobar',
    'Noovembar',
    'Diisembar',
  ],
  ar: [
    'يناير',
    'فبراير',
    'مارس',
    'أبريل',
    'مايو',
    'يونيو',
    'يوليو',
    'أغسطس',
    'سبتمبر',
    'أكتوبر',
    'نوفمبر',
    'ديسمبر',
  ],
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  am: [
    'ጃንዋሪ',
    'ፌብሩዋሪ',
    'ማርች',
    'ኤፕሪል',
    'ሜይ',
    'ጁን',
    'ጁላይ',
    'ኦገስት',
    'ሴፕቴምበር',
    'ኦክቶበር',
    'ኖቬምበር',
    'ዲሴምበር',
  ],
};

export const ETHIOPIAN_MONTHS: Record<Language, string[]> = {
  om: [
    'Fulbaana',
    'Onkololeessa',
    'Sadaasa',
    'Muddee',
    'Amajjii',
    'Guraandhala',
    'Bitootessa',
    'Ebla',
    'Caamsaa',
    'Waxabajjii',
    'Adoolessa',
    'Hagayya',
    'Qaammee',
  ],
  ar: [
    'مسكرم',
    'طقمت',
    'هدار',
    'تاحساس',
    'طر',
    'يكاطيت',
    'مقابت',
    'ميازيا',
    'قنبوت',
    'سني',
    'حملي',
    'نهاسي',
    'باقومي',
  ],
  en: [
    'Meskerem',
    'Tikimt',
    'Hidar',
    'Tahsas',
    'Tir',
    'Yekatit',
    'Megabit',
    'Miazia',
    'Ginbot',
    'Sene',
    'Hamle',
    'Nehase',
    'Pagume',
  ],
  am: [
    'መስከረም',
    'ጥቅምት',
    'ኅዳር',
    'ታኅሣሥ',
    'ጥር',
    'የካቲት',
    'መጋቢት',
    'ሚያዝያ',
    'ግንቦት',
    'ሰኔ',
    'ሐምሌ',
    'ነሐሴ',
    'ጳጉሜን',
  ],
};

export const HIJRI_MONTHS: Record<Language, string[]> = {
  om: [
    'Muharram',
    'Safar',
    "Rabii'ul Awwal",
    "Rabii'ul Aakhir",
    'Jumaadal Uulaa',
    'Jumaadal Aakhiraa',
    'Rajab',
    "Sha'abaan",
    'Ramadaan',
    'Shawwaal',
    "Zul-Qa'adaa",
    'Zul-Hijjaa',
  ],
  ar: [
    'محرم',
    'صفر',
    'ربيع الأول',
    'ربيع الآخر',
    'جمادى الأولى',
    'جمادى الآخرة',
    'رجب',
    'شعبان',
    'رمضان',
    'شوال',
    'ذو القعدة',
    'ذو الحجة',
  ],
  en: [
    'Muharram',
    'Safar',
    "Rabi' al-Awwal",
    "Rabi' al-Thani",
    'Jumada al-Ula',
    'Jumada al-Thani',
    'Rajab',
    "Sha'ban",
    'Ramadan',
    'Shawwal',
    "Dhu al-Qi'dah",
    'Dhu al-Hijjah',
  ],
  am: [
    'ሙሀረም',
    'ሰፈር',
    'ረቢዑል አወል',
    'ረቢዑል አኺር',
    'ጁማዳል ኡላ',
    'ጁማዳል አኺራ',
    'ረጀብ',
    'ሻዕባን',
    'ረመዳን',
    'ሻዋል',
    'ዙልቂዕዳ',
    'ዙልሂጃ',
  ],
};

export interface CalendarUIText {
  title: string;
  subtitle: string;
  hijri: string;
  ethiopian: string;
  gregorian: string;
  hijriShort: string;
  ethiopianShort: string;
  gregorianShort: string;
  todayBtn: string;
  selectedDay: string;
  converterTitle: string;
  convertFrom: string;
  year: string;
  month: string;
  day: string;
  hijriAdjust: string;
  hijriAdjustHint: string;
  openCalendar: string;
  offlineReady: string;
  offlineReadyToast: string;
  offlineStatusTitle: string;
  offlineStatusDesc: string;
  onlineStatus: string;
  offlineStatus: string;
  eraHijri: string;
  eraEthiopian: string;
  eraGregorian: string;
}

export const CALENDAR_TEXTS: Record<Language, CalendarUIText> = {
  om: {
    title: 'Kaaleendara 3 (Hijrii, Itoophiyaa, Faranjii)',
    subtitle: 'Yeroo offline illee ni hojjeta — guyyaa jijjiiri fi waliin ilaali',
    hijri: 'Hijrii (Islaamaa)',
    ethiopian: 'Itoophiyaa',
    gregorian: 'Faranjii (Mil.)',
    hijriShort: 'Hijrii',
    ethiopianShort: 'Itoophiyaa',
    gregorianShort: 'Faranjii',
    todayBtn: "Har'a",
    selectedDay: 'Guyyaa Filatame',
    converterTitle: 'Jijjiiraa Guyyaa',
    convertFrom: 'Irraa jijjiiri',
    year: 'Waggaa',
    month: 'Ji’a',
    day: 'Guyyaa',
    hijriAdjust: 'Sirreeffama Ji’a Hijrii',
    hijriAdjustHint: 'Yoo ji’i naannoo keessanii guyyaa ±1 ykn ±2 garaagarummaa qabaate sirreessi.',
    openCalendar: 'Kaaleendara Bani',
    offlineReady: 'Offline hojjechuuf qophii dha',
    offlineReadyToast: 'Appichi amma interneetii malee (offline) hojjechuuf qophii ta’eera.',
    offlineStatusTitle: 'Haala Offline fi Kaaleendara',
    offlineStatusDesc: 'Ragaan barattootaa, Kitaabota PDF fi kaaleendaroonni 3n interneetii malee bilbila keessan irratti hojjetu.',
    onlineStatus: 'Interneetiin jira (Offline qophii)',
    offlineStatus: 'Haala Offline — Ragaan keessan ni hojjeta',
    eraHijri: 'H',
    eraEthiopian: 'B.A.',
    eraGregorian: '',
  },
  ar: {
    title: 'التقويم الثلاثي (هجري، إثيوبي، ميلادي)',
    subtitle: 'يعمل بالكامل دون إنترنت — تصفّح الأشهر وحوّل التواريخ',
    hijri: 'هجري (إسلامي)',
    ethiopian: 'إثيوبي',
    gregorian: 'ميلادي',
    hijriShort: 'هجري',
    ethiopianShort: 'إثيوبي',
    gregorianShort: 'ميلادي',
    todayBtn: 'اليوم',
    selectedDay: 'اليوم المحدد',
    converterTitle: 'محوّل التاريخ',
    convertFrom: 'تحويل من',
    year: 'السنة',
    month: 'الشهر',
    day: 'اليوم',
    hijriAdjust: 'تعديل رؤية الهلال (هجري)',
    hijriAdjustHint: 'اضبط التاريخ الهجري بمقدار ±1 أو ±2 يوم حسب رؤية الهلال المحلية.',
    openCalendar: 'فتح التقويم',
    offlineReady: 'جاهز للعمل بدون إنترنت',
    offlineReadyToast: 'تم حفظ التطبيق للعمل بالكامل دون إنترنت.',
    offlineStatusTitle: 'حالة العمل بدون إنترنت والتقويم',
    offlineStatusDesc: 'جميع بيانات الطلاب والمكتبة والتقاويم الثلاثة تعمل محلياً دون الحاجة إلى إنترنت.',
    onlineStatus: 'متصل (جاهز بدون إنترنت)',
    offlineStatus: 'وضع بدون إنترنت — التطبيق يعمل بشكل كامل',
    eraHijri: 'هـ',
    eraEthiopian: 'إث.',
    eraGregorian: 'م',
  },
  en: {
    title: 'Tri-Calendar (Hijri, Ethiopian, Gregorian)',
    subtitle: 'Works 100% offline — browse months and convert any date',
    hijri: 'Hijri (Islamic)',
    ethiopian: 'Ethiopian',
    gregorian: 'Gregorian',
    hijriShort: 'Hijri',
    ethiopianShort: 'Ethiopian',
    gregorianShort: 'Gregorian',
    todayBtn: 'Today',
    selectedDay: 'Selected Date',
    converterTitle: 'Date Converter',
    convertFrom: 'Convert from',
    year: 'Year',
    month: 'Month',
    day: 'Day',
    hijriAdjust: 'Hijri Moon-Sighting Offset',
    hijriAdjustHint: 'Adjust Hijri dates by ±1 or ±2 days to match your local moon sighting.',
    openCalendar: 'Open Calendar',
    offlineReady: 'Ready for offline use',
    offlineReadyToast: 'Mizan app is now cached and ready to work offline.',
    offlineStatusTitle: 'Offline Mode & Tri-Calendar',
    offlineStatusDesc: 'All student records, PDF library, and all 3 calendars run locally without internet.',
    onlineStatus: 'Online (Offline cache ready)',
    offlineStatus: 'Offline Mode — All features working locally',
    eraHijri: 'AH',
    eraEthiopian: 'E.C.',
    eraGregorian: '',
  },
  am: {
    title: 'የሶስት ቀን መቁጠሪያ (ሂጅሪ፣ ኢትዮጵያ፣ ፈረንጅ)',
    subtitle: 'ያለ ኢንተርኔት (Offline) ሙሉ በሙሉ ይሰራል',
    hijri: 'ሂጅሪ (እስላማዊ)',
    ethiopian: 'የኢትዮጵያ',
    gregorian: 'የፈረንጅ (ሚላዲ)',
    hijriShort: 'ሂጅሪ',
    ethiopianShort: 'ኢትዮጵያ',
    gregorianShort: 'ፈረንጅ',
    todayBtn: 'ዛሬ',
    selectedDay: 'የተመረጠ ቀን',
    converterTitle: 'ቀን መቀየሪያ',
    convertFrom: 'መነሻ ቀን መቁጠሪያ',
    year: 'ዓመት',
    month: 'ወር',
    day: 'ቀን',
    hijriAdjust: 'የሂጅሪ ጨረቃ እይታ ማስተካከያ',
    hijriAdjustHint: 'ከአካባቢዎ የጨረቃ እይታ ጋር ለማመሳሰል በ ±1 ወይም ±2 ቀን ያስተካክሉ።',
    openCalendar: 'ቀን መቁጠሪያ ክፈት',
    offlineReady: 'ያለ ኢንተርኔት ለመስራት ዝግጁ ነው',
    offlineReadyToast: 'መተግበሪያው ያለ ኢንተርኔት (Offline) ለመስራት ተዘጋጅቷል።',
    offlineStatusTitle: 'የኦፍላይን ሁኔታ እና ቀን መቁጠሪያ',
    offlineStatusDesc: 'ሁሉም የተማሪ መረጃዎች፣ መጽሐፍት እና ሶስቱም የቀን መቁጠሪያዎች ያለ ኢንተርኔት ይሰራሉ።',
    onlineStatus: 'ኦንላይን (ኦፍላይን ዝግጁ)',
    offlineStatus: 'ኦፍላይን — መተግበሪያው ያለ ኢንተርኔት እየሰራ ነው',
    eraHijri: 'ሂ',
    eraEthiopian: 'ዓ.ም',
    eraGregorian: '',
  },
};

export const HIJRI_OFFSET_KEY = 'mizan_hijri_offset';

export function getSavedHijriOffset(): number {
  try {
    const raw = localStorage.getItem(HIJRI_OFFSET_KEY);
    if (raw === null) return 0;
    const n = Number(raw);
    if (Number.isInteger(n) && n >= -2 && n <= 2) return n;
  } catch {
    // ignore storage access issues
  }
  return 0;
}

export function saveHijriOffset(offset: number): void {
  try {
    const clamped = Math.max(-2, Math.min(2, Math.round(offset)));
    localStorage.setItem(HIJRI_OFFSET_KEY, String(clamped));
  } catch {
    // ignore
  }
}

/* ─────────────────────────── JDN Core Math ─────────────────────────── */

export function gregorianToJdn(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

export function jdnToGregorian(jdn: number): CalendarDate {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = 100 * b + d - 4800 + Math.floor(m / 10);
  return { year, month, day };
}

export function ethiopianToJdn(year: number, month: number, day: number): number {
  return (
    ETHIOPIC_EPOCH_JDN +
    365 +
    365 * (year - 1) +
    Math.floor(year / 4) +
    30 * month +
    day -
    31
  );
}

export function jdnToEthiopian(jdn: number): CalendarDate {
  const r = (jdn - ETHIOPIC_EPOCH_JDN) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  const year =
    4 * Math.floor((jdn - ETHIOPIC_EPOCH_JDN) / 1461) +
    Math.floor(r / 365) -
    Math.floor(r / 1460);
  const month = Math.floor(n / 30) + 1;
  const day = (n % 30) + 1;
  return { year, month, day };
}

// Kuwaiti / Civil Tabular Islamic Calendar (epoch 16 July 622 CE Julian -> JDN 1948440)
export function hijriToJdn(year: number, month: number, day: number, offset = 0): number {
  const base =
    day +
    Math.ceil(29.5 * (month - 1)) +
    (year - 1) * 354 +
    Math.floor((3 + 11 * year) / 30) +
    1948440 -
    1;
  return base - offset;
}

export function jdnToHijri(jdn: number, offset = 0): CalendarDate {
  const jd = jdn + offset;
  let l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) +
    Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l =
    l -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l) / 709);
  const day = l - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return { year, month, day };
}

export function jdnToWeekdayIndex(jdn: number): number {
  // JDN 0 is Monday (1); so (jdn + 1) % 7 maps Sunday -> 0, Monday -> 1, ..., Saturday -> 6
  return ((jdn + 1) % 7 + 7) % 7;
}

export function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function isEthiopianLeapYear(year: number): boolean {
  return year % 4 === 3;
}

export function isHijriLeapYear(year: number): boolean {
  return ((11 * year + 14) % 30) < 11;
}

export function getDaysInMonth(system: CalendarSystem, year: number, month: number): number {
  if (system === 'gregorian') {
    if (month === 2) return isGregorianLeapYear(year) ? 29 : 28;
    if ([4, 6, 9, 11].includes(month)) return 30;
    return 31;
  }
  if (system === 'ethiopian') {
    if (month <= 12) return 30;
    return isEthiopianLeapYear(year) ? 6 : 5;
  }
  // Hijri: odd months 30, even months 29; month 12 is 30 in leap year
  if (month === 12) return isHijriLeapYear(year) ? 30 : 29;
  return month % 2 === 1 ? 30 : 29;
}

export function getMonthCount(system: CalendarSystem): number {
  return system === 'ethiopian' ? 13 : 12;
}

export function getMonthName(system: CalendarSystem, month: number, lang: Language): string {
  const idx = Math.max(0, month - 1);
  if (system === 'gregorian') return GREGORIAN_MONTHS[lang][idx] ?? '';
  if (system === 'ethiopian') return ETHIOPIAN_MONTHS[lang][idx] ?? '';
  return HIJRI_MONTHS[lang][idx] ?? '';
}

export function getMonthNames(system: CalendarSystem, lang: Language): string[] {
  if (system === 'gregorian') return GREGORIAN_MONTHS[lang];
  if (system === 'ethiopian') return ETHIOPIAN_MONTHS[lang];
  return HIJRI_MONTHS[lang];
}

export function calendarToJdn(
  system: CalendarSystem,
  date: CalendarDate,
  hijriOffset = 0
): number {
  if (system === 'gregorian') return gregorianToJdn(date.year, date.month, date.day);
  if (system === 'ethiopian') return ethiopianToJdn(date.year, date.month, date.day);
  return hijriToJdn(date.year, date.month, date.day, hijriOffset);
}

export function jdnToISO(jdn: number): string {
  const g = jdnToGregorian(jdn);
  return `${g.year}-${String(g.month).padStart(2, '0')}-${String(g.day).padStart(2, '0')}`;
}

export function isoToJdn(iso: string): number {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    const now = new Date();
    return gregorianToJdn(now.getFullYear(), now.getMonth() + 1, now.getDate());
  }
  return gregorianToJdn(parts[0], parts[1], parts[2]);
}

export function jdnToAllDates(jdn: number, hijriOffset = 0): AllCalendarDates {
  const weekdayIndex = jdnToWeekdayIndex(jdn);
  const gregorian = jdnToGregorian(jdn);
  return {
    iso: jdnToISO(jdn),
    jdn,
    weekdayIndex,
    dayOfWeek: WEEKDAY_MAP[weekdayIndex],
    gregorian,
    ethiopian: jdnToEthiopian(jdn),
    hijri: jdnToHijri(jdn, hijriOffset),
  };
}

export function isoToAllDates(iso: string, hijriOffset = 0): AllCalendarDates {
  return jdnToAllDates(isoToJdn(iso), hijriOffset);
}

export function formatCalendarDate(
  system: CalendarSystem,
  date: CalendarDate,
  lang: Language,
  includeEra = true
): string {
  const monthName = getMonthName(system, date.month, lang);
  const text = CALENDAR_TEXTS[lang];
  if (system === 'hijri') {
    const era = includeEra && text.eraHijri ? ` ${text.eraHijri}` : '';
    return `${date.day} ${monthName} ${date.year}${era}`;
  }
  if (system === 'ethiopian') {
    const era = includeEra && text.eraEthiopian ? ` ${text.eraEthiopian}` : '';
    return `${monthName} ${date.day}, ${date.year}${era}`;
  }
  const era = includeEra && text.eraGregorian ? ` ${text.eraGregorian}` : '';
  return `${date.day} ${monthName} ${date.year}${era}`;
}

export interface CalendarGridCell {
  jdn: number;
  iso: string;
  primaryDay: number;
  hijriDay: number;
  ethiopianDay: number;
  gregorianDay: number;
  isToday: boolean;
}

export function buildMonthGrid(
  system: CalendarSystem,
  year: number,
  month: number,
  todayJdn: number,
  hijriOffset = 0
): { startOffset: number; cells: CalendarGridCell[] } {
  const daysCount = getDaysInMonth(system, year, month);
  const firstJdn = calendarToJdn(system, { year, month, day: 1 }, hijriOffset);
  // Start week on Monday (0 = Mon ... 6 = Sun) matching weekly timetable
  const firstWeekdaySun0 = jdnToWeekdayIndex(firstJdn);
  const startOffset = (firstWeekdaySun0 + 6) % 7;

  const cells: CalendarGridCell[] = [];
  for (let d = 1; d <= daysCount; d++) {
    const jdn = firstJdn + (d - 1);
    const all = jdnToAllDates(jdn, hijriOffset);
    cells.push({
      jdn,
      iso: all.iso,
      primaryDay: d,
      hijriDay: all.hijri.day,
      ethiopianDay: all.ethiopian.day,
      gregorianDay: all.gregorian.day,
      isToday: jdn === todayJdn,
    });
  }
  return { startOffset, cells };
}
