import type { DayOfWeek, Language, SubjectId } from '../types';

export const LANGUAGE_OPTIONS: { code: Language; short: string; label: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'om', short: 'OM', label: 'Afaan Oromoo', dir: 'ltr' },
  { code: 'ar', short: 'AR', label: 'العربية', dir: 'rtl' },
  { code: 'en', short: 'EN', label: 'English', dir: 'ltr' },
  { code: 'am', short: 'AM', label: 'አማርኛ', dir: 'ltr' },
];

export interface TranslationDict {
  appName: string;
  greeting: string;
  greetingSub: string;
  nav: {
    home: string;
    students: string;
    hifz: string;
    education: string;
    library: string;
  };
  common: {
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    rename: string;
    close: string;
    add: string;
    search: string;
    all: string;
    grade: string;
    gradeShort: string;
    subject: string;
    date: string;
    month: string;
    notes: string;
    actions: string;
    back: string;
    confirmDelete: string;
    yesDelete: string;
    noData: string;
    loading: string;
    saved: string;
    deleted: string;
    updated: string;
    copied: string;
    copy: string;
    download: string;
    open: string;
    yearsOld: string;
    total: string;
    average: string;
    today: string;
    offlineNotice: string;
    installApp: string;
    installIOS: string;
    installIOSTitle: string;
    installIOSStep1: string;
    installIOSStep2: string;
    installGuideTitle: string;
    installGuideDesc: string;
    settings: string;
    lightMode: string;
    darkMode: string;
    language: string;
    lockedBanner: string;
    unlockToEdit: string;
  };
  dashboard: {
    totalStudents: string;
    todayAttendance: string;
    hifzProgress: string;
    modernEduAvg: string;
    monthlyFees: string;
    registered: string;
    presentToday: string;
    juzAvg: string;
    logsThisWeek: string;
    classAverage: string;
    paidCount: string;
    unpaidCount: string;
    quickActions: string;
    addStudent: string;
    takeAttendance: string;
    logHifz: string;
    openLibrary: string;
    recentHifz: string;
    todaySchedule: string;
    noClassesToday: string;
    viewAll: string;
    viewSchedule: string;
    excellentRate: string;
    hifzGroupsOverview: string;
    studentsUnit: string;
  };
  students: {
    title: string;
    registerNew: string;
    editStudent: string;
    tabDirectory: string;
    tabAttendance: string;
    tabFees: string;
    fullName: string;
    fullNamePlaceholder: string;
    age: string;
    hifzGroup: string;
    parentPhone: string;
    parentPhonePlaceholder: string;
    filterGrade: string;
    filterGroup: string;
    filterFee: string;
    searchPlaceholder: string;
    allGrades: string;
    allGroups: string;
    allStatuses: string;
    present: string;
    absent: string;
    excused: string;
    unmarked: string;
    markAllPresent: string;
    paid: string;
    unpaid: string;
    toggleFee: string;
    sendToParent: string;
    parentReportTitle: string;
    shareWhatsApp: string;
    shareSMS: string;
    copyReport: string;
    profile: string;
    latestHifz: string;
    attendanceSummary: string;
    academicSummary: string;
    noStudentsMatch: string;
    noHifzYet: string;
    noScoresYet: string;
    feeMonthSummary: string;
    enrolled: string;
    phoneRequired: string;
    nameRequired: string;
    reportHeader: string;
    reportAttendance: string;
    reportHifz: string;
    reportEducation: string;
    reportFee: string;
    reportFooter: string;
  };
  hifz: {
    title: string;
    selectStudent: string;
    logProgress: string;
    typeNew: string;
    typeRevision: string;
    juz: string;
    surah: string;
    ayahFrom: string;
    ayahTo: string;
    pageFrom: string;
    pageTo: string;
    pages: string;
    invalidPageRange: string;
    ayahs: string;
    rating: string;
    excellent: string;
    good: string;
    needsRevision: string;
    notesPlaceholder: string;
    history: string;
    filterAll: string;
    noLogs: string;
    saveLog: string;
    newEntries: string;
    revisionEntries: string;
    highestJuz: string;
    juzProgress: string;
    invalidAyahRange: string;
  };
  education: {
    title: string;
    tabScores: string;
    tabTimetable: string;
    selectStudent: string;
    selectSubject: string;
    term: string;
    homework: string;
    midExam: string;
    finalExam: string;
    outOf20: string;
    outOf30: string;
    outOf50: string;
    outOf100: string;
    saveScore: string;
    scoreSaved: string;
    studentReportCard: string;
    overallAverage: string;
    subjectsGraded: string;
    allStudentsSummary: string;
    timetableTitle: string;
    addSlot: string;
    editSlot: string;
    day: string;
    startTime: string;
    endTime: string;
    classTitle: string;
    classTitlePlaceholder: string;
    category: string;
    catHifz: string;
    catModern: string;
    gradeOrGroup: string;
    gradeOrGroupPlaceholder: string;
    teacher: string;
    teacherPlaceholder: string;
    noSlotsForDay: string;
  };
  library: {
    title: string;
    subtitle: string;
    tabTextbooks: string;
    tabSummaries: string;
    tabQuestions: string;
    uploadPdf: string;
    addSummaryNote: string;
    addQuestionSet: string;
    resourceTitle: string;
    resourceTitlePlaceholder: string;
    choosePdf: string;
    pdfSelected: string;
    pdfOnlyError: string;
    summaryBody: string;
    summaryBodyPlaceholder: string;
    questionLabel: string;
    answerLabel: string;
    questionPlaceholder: string;
    answerPlaceholder: string;
    addAnotherQuestion: string;
    questionsCount: string;
    showAnswer: string;
    hideAnswer: string;
    revealAll: string;
    hideAll: string;
    readPdf: string;
    readNote: string;
    practiceNow: string;
    pageOf: string;
    zoomIn: string;
    zoomOut: string;
    prevPage: string;
    nextPage: string;
    pdfLoading: string;
    pdfError: string;
    offlineStored: string;
    studentFreeAccess: string;
    noResources: string;
    newTitle: string;
    renameResource: string;
    kindPdf: string;
    kindNote: string;
    kindPractice: string;
    searchPlaceholder: string;
    filterAllSubjects: string;
    selfCheck: string;
    markedCorrect: string;
    resetPractice: string;
    missingPdfFile: string;
  };
  security: {
    title: string;
    pinLock: string;
    pinLocked: string;
    pinUnlocked: string;
    pinDescription: string;
    enablePin: string;
    changePin: string;
    disablePin: string;
    lockNow: string;
    unlock: string;
    enterPin: string;
    setPinPrompt: string;
    confirmPinPrompt: string;
    pinMismatch: string;
    pinIncorrect: string;
    pinMustBe4: string;
    pinSaved: string;
    pinDisabled: string;
    teacherMode: string;
    studentReadOnly: string;
  };
  backup: {
    title: string;
    subtitle: string;
    centerSettings: string;
    centerName: string;
    monthlyFee: string;
    currency: string;
    saveSettings: string;
    jsonBackup: string;
    jsonBackupDesc: string;
    includePdfs: string;
    downloadBackup: string;
    restoreBackup: string;
    restoreDesc: string;
    restoreSuccess: string;
    restoreError: string;
    csvExports: string;
    csvExportsDesc: string;
    exportStudentsCsv: string;
    exportAttendanceCsv: string;
    exportHifzCsv: string;
    exportScoresCsv: string;
    exportFullReportCsv: string;
    storageTitle: string;
    storageDesc: string;
    recordsCount: string;
    pdfsStored: string;
    pwaSection: string;
    pwaDesc: string;
    pwaInstalled: string;
  };
  subjects: Record<SubjectId, string>;
  days: Record<DayOfWeek, string>;
  daysShort: Record<DayOfWeek, string>;
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  om: {
    appName: 'Mizan app (ميزان)',
    greeting: 'Assalaamu Aleeykum',
    greetingSub: 'Mizan app (ميزان) — Markaza Barnoota Qur’aanaa fi Ammayyaa',
    nav: {
      home: "Man'ee",
      students: 'Galmee',
      hifz: 'Hifzii',
      education: 'Barnoota',
      library: 'Kitaabota',
    },
    common: {
      save: 'Olkaa’i',
      cancel: 'Haqi',
      delete: 'Balleessi',
      edit: 'Gulaali',
      rename: 'Maqaa Jijjiiri',
      close: 'Cufi',
      add: 'Ida’i',
      search: 'Barbaadi',
      all: 'Hunda',
      grade: 'Kutaa',
      gradeShort: 'Kut.',
      subject: 'Gosa Barnootaa',
      date: 'Guyyaa',
      month: 'Ji’a',
      notes: 'Yaadannoo',
      actions: 'Gochaawwan',
      back: 'Deebi’i',
      confirmDelete: 'Kana balleessuu mirkaneessitaa?',
      yesDelete: 'Eeyyee, Balleessi',
      noData: 'Ragaan hin jiru',
      loading: 'Fe’amaa jira...',
      saved: 'Milkaa’inaan olkaa’ameera',
      deleted: 'Balleessameera',
      updated: 'Haaromsameera',
      copied: 'Garagalchameera',
      copy: 'Garagalchi',
      download: 'Buufadhu',
      open: 'Bani',
      yearsOld: 'waggaa',
      total: 'Ida’ama',
      average: 'Giddugaleessa',
      today: 'Har’a',
      offlineNotice: 'Interneetii malee — Ragaan kuusaa keessaa fayyadama',
      installApp: 'Appii Fe’i',
      installIOS: 'iPhone irratti Fe’i',
      installIOSTitle: 'iPhone / iPad irratti Fe’i',
      installIOSStep1: '1. Qabduu Qoodi (Share) Safari jala jiru tuqi.',
      installIOSStep2: '2. Gadi siiqiitii "Add to Home Screen" filadhu.',
      installGuideTitle: 'Appii Bilbila Irratti Fe’i',
      installGuideDesc: 'Baafata browser (⋮) baniitii "Add to Home screen" ykn "Install app" filadhu.',
      settings: 'Qindaa’ina',
      lightMode: 'Bifa Ifaa',
      darkMode: 'Bifa Dukkanaa',
      language: 'Afaan',
      lockedBanner: 'Haala barattootaa (cufamaa) — Kitaabota PDF bilisaan dubbisuu dandeessa.',
      unlockToEdit: 'Gulaaluuf PIN bani',
    },
    dashboard: {
      totalStudents: 'Barattoota Waliigalaa',
      todayAttendance: 'Hordoffii Har’aa',
      hifzProgress: 'Guddina Hifzii',
      modernEduAvg: 'Barnoota Ammayyaa',
      monthlyFees: 'Kaffaltii Ji’aa',
      registered: 'kan galmaa’an',
      presentToday: 'har’a argaman',
      juzAvg: 'Juz’ii giddugaleessa',
      logsThisWeek: 'galmee torban kanaa',
      classAverage: 'giddugaleessa qabxii',
      paidCount: 'kaffalan',
      unpaidCount: 'hin kaffalle',
      quickActions: 'Gochaawwan Saffisaa',
      addStudent: 'Barataa Galmeessi',
      takeAttendance: 'Maqaa Waami',
      logHifz: 'Hifzii Galmeessi',
      openLibrary: 'Kitaabota Bani',
      recentHifz: 'Galmee Hifzii Dhiyoo',
      todaySchedule: 'Sagantaa Har’aa',
      noClassesToday: 'Har’a dareen hin qabamne',
      viewAll: 'Hunda Ilaali',
      viewSchedule: 'Sagantaa Guutuu',
      excellentRate: 'baay’ee gaarii',
      hifzGroupsOverview: 'Gareewwan Hifzii (Halaqaa)',
      studentsUnit: 'barattoota',
    },
    students: {
      title: 'Galmee fi Bulchiinsa Barattootaa',
      registerNew: 'Barataa Haaraa',
      editStudent: 'Odeeffannoo Barataa Gulaali',
      tabDirectory: 'Barattoota',
      tabAttendance: 'Hordoffii',
      tabFees: 'Kaffaltii',
      fullName: 'Maqaa Guutuu',
      fullNamePlaceholder: 'fkn. Abdullaahii Hasan Muusaa',
      age: 'Umurii',
      hifzGroup: 'Garee Hifzii',
      parentPhone: 'Bilbila Maatii',
      parentPhonePlaceholder: '+251 911 000 000',
      filterGrade: 'Kutaa',
      filterGroup: 'Garee Hifzii',
      filterFee: 'Haala Kaffaltii',
      searchPlaceholder: 'Maqaa barataatiin barbaadi...',
      allGrades: 'Kutaa Hunda',
      allGroups: 'Garee Hunda',
      allStatuses: 'Haala Hunda',
      present: 'Argaman',
      absent: 'Hafan',
      excused: 'Hayyamaan',
      unmarked: 'Hin guutamne',
      markAllPresent: 'Hunda Argaman Jedhi',
      paid: 'Kaffalameera',
      unpaid: 'Hin Kaffalamne',
      toggleFee: 'Jijjiiri',
      sendToParent: 'Maatiif Ergi',
      parentReportTitle: 'Gabaasa Maatiif Ergamu',
      shareWhatsApp: 'WhatsApp’n Ergi',
      shareSMS: 'SMS’n Ergi',
      copyReport: 'Barreeffama Garagalchi',
      profile: 'Piroofaayilii Barataa',
      latestHifz: 'Hifzii Dhiyoo',
      attendanceSummary: 'Gabaaba Hordoffii',
      academicSummary: 'Bu’aa Barnootaa (1–10)',
      noStudentsMatch: 'Barataan ulaagaa kanaan walsimu hin argamne',
      noHifzYet: 'Galmeen hifzii ammaaf hin jiru',
      noScoresYet: 'Qabxiin qormaataa ammaaf hin galmoofne',
      feeMonthSummary: 'Cuunfaa kaffaltii ji’aa',
      enrolled: 'Guyyaa galmee',
      phoneRequired: 'Lakkoofsi bilbila maatii hin jiru',
      nameRequired: 'Maqaa guutuu galchi',
      reportHeader: 'Gabaasa Guddina Barataa',
      reportAttendance: 'Hordoffii Guyyaa',
      reportHifz: 'Qur’aana (Hifzii)',
      reportEducation: 'Barnoota Ammayyaa',
      reportFee: 'Kaffaltii Ji’aa',
      reportFooter: 'Jazaakumullaahu Kheeyran — Mizan app (ميزان)',
    },
    hifz: {
      title: 'Hordoffii Hifzii fi Muraaja’aa',
      selectStudent: 'Barataa Filadhu',
      logProgress: 'Guddina Guyyaa Galmeessi',
      typeNew: 'Hifzii Haaraa',
      typeRevision: 'Muraaja’aa (Irra Deebii)',
      juz: "Juz'ii",
      surah: 'Suuraa',
      ayahFrom: 'Aayaa Irraa',
      ayahTo: 'Aayaa Hanga',
      pageFrom: 'Fuula Irraa',
      pageTo: 'Fuula Hanga',
      pages: 'Fuula',
      invalidPageRange: 'Fuulli jalqabaa fuula xumuraa caaluu hin qabu.',
      ayahs: 'Aayaa',
      rating: 'Madaallii',
      excellent: 'Baay’ee Gaarii',
      good: 'Gaarii',
      needsRevision: 'Irra Deebii Barbaada',
      notesPlaceholder: 'Yaadannoo tajwiidaa ykn qajeelfama...',
      history: 'Seenaa Hifzii',
      filterAll: 'Hunda',
      noLogs: 'Barataa kanaaf galmeen hifzii hin jiru',
      saveLog: 'Galmee Hifzii Olkaa’i',
      newEntries: 'Hifzii Haaraa',
      revisionEntries: 'Muraaja’aa',
      highestJuz: "Juz'ii Ol’aanaa",
      juzProgress: "Hirmaannaa Juz'ii 30",
      invalidAyahRange: 'Lakkoofsi aayaa jalqabaa kan xumuraa caaluu hin qabu',
    },
    education: {
      title: 'Barnoota Ammayyaa (Kutaa 1–10)',
      tabScores: 'Qabxiiwwan',
      tabTimetable: 'Sagantaa Torbanii',
      selectStudent: 'Barataa Filadhu',
      selectSubject: 'Gosa Barnootaa',
      term: 'Seemisteera',
      homework: 'Hojii Manaa',
      midExam: 'Qormaata Walakkaa',
      finalExam: 'Qormaata Xumuraa',
      outOf20: '/ 20',
      outOf30: '/ 30',
      outOf50: '/ 50',
      outOf100: '/ 100',
      saveScore: 'Qabxii Olkaa’i',
      scoreSaved: 'Qabxiin olkaa’ameera',
      studentReportCard: 'Kaardii Qabxii Barataa',
      overallAverage: 'Giddugaleessa Waliigalaa',
      subjectsGraded: 'gosoota madaalaman',
      allStudentsSummary: 'Gabaaba Kutaa',
      timetableTitle: 'Sagantaa Barnootaa Torbanii',
      addSlot: 'Yeroo Ida’i',
      editSlot: 'Yeroo Gulaali',
      day: 'Guyyaa',
      startTime: 'Sa’aatii Jalqabaa',
      endTime: 'Sa’aatii Xumuraa',
      classTitle: 'Mata Duree Daree',
      classTitlePlaceholder: 'fkn. Herrega ykn Hifzii Haaraa',
      category: 'Ramaddii',
      catHifz: 'Hifzii Qur’aanaa',
      catModern: 'Kutaa 1–10',
      gradeOrGroup: 'Kutaa ykn Garee',
      gradeOrGroupPlaceholder: 'fkn. Kutaa 6 ykn Halaqaa An-Noor',
      teacher: 'Barsiisaa / Ustaaz',
      teacherPlaceholder: 'fkn. Ustaaz Kamaal',
      noSlotsForDay: 'Guyyaa kanaaf dareen hin galmoofne',
    },
    library: {
      title: 'Kitaabota PDF fi Galmee',
      subtitle: 'Meedhiyaa hunda bilbila irratti interneetii malee kuufameera',
      tabTextbooks: 'Kitaabota',
      tabSummaries: 'Cuunfaa',
      tabQuestions: 'Gaaffiiwwan',
      uploadPdf: 'PDF Olkaa’i',
      addSummaryNote: 'Cuunfaa Barreessi',
      addQuestionSet: 'Gaaffiiwwan Ida’i',
      resourceTitle: 'Mata Duree',
      resourceTitlePlaceholder: 'fkn. Herrega Kutaa 7 — Boqonnaa 1',
      choosePdf: 'Faayilii PDF Filadhu',
      pdfSelected: 'Filatameera',
      pdfOnlyError: 'Maaloo faayilii PDF qofa filadhu',
      summaryBody: 'Qabiyyee Cuunfaa',
      summaryBodyPlaceholder: 'Cuunfaa barnootaa gabaabaa asitti barreessi ykn maxxansi...',
      questionLabel: 'Gaaffii',
      answerLabel: 'Deebii',
      questionPlaceholder: 'Gaaffii shaakalaa barreessi...',
      answerPlaceholder: 'Deebii sirrii barreessi...',
      addAnotherQuestion: 'Gaaffii Biraa Ida’i',
      questionsCount: 'gaaffiiwwan',
      showAnswer: 'Deebii Agarsiisi',
      hideAnswer: 'Deebii Dhoksi',
      revealAll: 'Hunda Agarsiisi',
      hideAll: 'Hunda Dhoksi',
      readPdf: 'PDF Dubbisi',
      readNote: 'Dubbisi',
      practiceNow: 'Shaakali',
      pageOf: 'Fuula',
      zoomIn: 'Guddissi',
      zoomOut: 'Xiqqeessi',
      prevPage: 'Fuula Duraa',
      nextPage: 'Fuula Itti Aanu',
      pdfLoading: 'PDF banamaa jira...',
      pdfError: 'Faayiliin PDF kun banamuu hin dandeenye.',
      offlineStored: 'Kuusaa keessa',
      studentFreeAccess: 'Barattoonni bilisaan dubbisuu danda’u',
      noResources: 'Kutaa fi gosa barnootaa kanaaf meeshaan hin jiru',
      newTitle: 'Mata duree haaraa',
      renameResource: 'Maqaa Jijjiiri',
      kindPdf: 'PDF',
      kindNote: 'Yaadannoo',
      kindPractice: 'Shaakala',
      searchPlaceholder: 'Kitaaba ykn mata duree barbaadi...',
      filterAllSubjects: 'Gosa Hunda',
      selfCheck: 'Deebiseera',
      markedCorrect: 'sirrii',
      resetPractice: 'Irra Deebi’i',
      missingPdfFile: 'Faayiliin PDF kun kuusaa keessatti hin argamne (deebisii olkaa’i).',
    },
    security: {
      title: 'Nageenya PIN Barsiisaa',
      pinLock: 'Cufaa PIN Barsiisaa',
      pinLocked: 'Cufamaa',
      pinUnlocked: 'Banaa',
      pinDescription: 'Qabxii, hordoffii fi kaffaltii gulaaluu eeguuf lakkoofsa iccitii dijiitii 4 qindeessi. Barattoonni kitaabota PDF bilisaan dubbisuu danda’u.',
      enablePin: 'PIN Diijitii 4 Qindeessi',
      changePin: 'PIN Jijjiiri',
      disablePin: 'PIN Balleessi',
      lockNow: 'Amma Cufi',
      unlock: 'Bani',
      enterPin: 'PIN dijiitii 4 galchi',
      setPinPrompt: 'PIN haaraa (lakkoofsa 4) galchi',
      confirmPinPrompt: 'PIN irra deebi’ii mirkaneessi',
      pinMismatch: 'Lakkoofsi PIN wal hin simne',
      pinIncorrect: 'PIN dogoggoraa dha',
      pinMustBe4: 'Lakkoofsa dijiitii 4 qofa galchi',
      pinSaved: 'PIN barsiisaa qindaa’eera',
      pinDisabled: 'Cufaan PIN haqameera',
      teacherMode: 'Haala Barsiisaa',
      studentReadOnly: 'Haala Dubbisaa',
    },
    backup: {
      title: 'Kuusaa, Deebisuu fi Qindaa’ina',
      subtitle: 'Ragaan hundi bilbila kee irratti kuufama. Yeroo barbaadde baakkappii buufadhu.',
      centerSettings: 'Qindaa’ina Markazaa',
      centerName: 'Maqaa Markazaa',
      monthlyFee: 'Kaffaltii Ji’aa Idilee',
      currency: 'Maallaqa',
      saveSettings: 'Qindaa’ina Olkaa’i',
      jsonBackup: 'Baakkappii Guutuu (JSON)',
      jsonBackupDesc: 'Barattoota, hordoffii, kaffaltii, hifzii, qabxii, sagantaa fi qindaa’ina hunda faayilii tokkootti buufadhu.',
      includePdfs: 'PDFwwan xixiqqoo (< 4MB) keessatti dabali',
      downloadBackup: 'Baakkappii Buufadhu',
      restoreBackup: 'Baakkappii Irraa Deebisi',
      restoreDesc: 'Faayilii JSON duraan buufatte filachuun ragaa kee guutuu deebisi.',
      restoreSuccess: 'Ragaan hundi milkaa’inaan deebi’eera',
      restoreError: 'Faayiliin baakkappii sirrii miti',
      csvExports: 'Gabaasa CSV / Excel',
      csvExportsDesc: 'Gabaasa tarreeffamaa Excel ykn Google Sheets keessatti banamu buufadhu.',
      exportStudentsCsv: 'Barattoota fi Kaffaltii (CSV)',
      exportAttendanceCsv: 'Hordoffii Guyyaa (CSV)',
      exportHifzCsv: 'Galmee Hifzii (CSV)',
      exportScoresCsv: 'Qabxii Barnootaa (CSV)',
      exportFullReportCsv: 'Gabaasa Waliigalaa (CSV)',
      storageTitle: 'Kuusaa Bilbilaa (IndexedDB)',
      storageDesc: 'Ragaan fi kitaabonni PDF interneetii malee hojjetu.',
      recordsCount: 'galmeewwan',
      pdfsStored: 'faayiloota PDF',
      pwaSection: 'Appii Bilbilaa (PWA)',
      pwaDesc: 'Saffisaan fi interneetii malee fayyadamuuf Mizan app iskiriinii bilbilaa irratti fe’i.',
      pwaInstalled: 'Appiin bilbila irratti fe’ameera',
    },
    subjects: {
      mathematics: 'Herrega',
      science_chemistry: 'Saayinsii / Keemistirii',
      afaan_oromoo: 'Afaan Oromoo',
      english: 'Ingiliffaa',
      amharic: 'Amaariffaa',
      arabic: 'Afaan Arabaa',
      ict: 'ICT (Teeknooloojii)',
      biology: 'Baayooloojii',
      physics: 'Fiiziksii',
    },
    days: {
      monday: 'Wiixata',
      tuesday: 'Kibxata',
      wednesday: 'Roobii',
      thursday: 'Kamisa',
      friday: 'Jimaata',
      saturday: 'Sanbata',
      sunday: 'Dilbata',
    },
    daysShort: {
      monday: 'Wix',
      tuesday: 'Kib',
      wednesday: 'Rob',
      thursday: 'Kam',
      friday: 'Jim',
      saturday: 'San',
      sunday: 'Dil',
    },
  },

  ar: {
    appName: 'Mizan app (ميزان)',
    greeting: 'السلام عليكم',
    greetingSub: 'Mizan app (ميزان) — مركز لتحفيظ القرآن الكريم والتعليم الحديث',
    nav: {
      home: 'الرئيسية',
      students: 'الطلاب',
      hifz: 'الحفظ',
      education: 'التعليم',
      library: 'المكتبة',
    },
    common: {
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      rename: 'إعادة تسمية',
      close: 'إغلاق',
      add: 'إضافة',
      search: 'بحث',
      all: 'الكل',
      grade: 'الصف',
      gradeShort: 'ص',
      subject: 'المادة',
      date: 'التاريخ',
      month: 'الشهر',
      notes: 'ملاحظات',
      actions: 'إجراءات',
      back: 'رجوع',
      confirmDelete: 'هل أنت متأكد من الحذف؟',
      yesDelete: 'نعم، احذف',
      noData: 'لا توجد بيانات',
      loading: 'جارٍ التحميل...',
      saved: 'تم الحفظ بنجاح',
      deleted: 'تم الحذف',
      updated: 'تم التحديث',
      copied: 'تم النسخ',
      copy: 'نسخ',
      download: 'تنزيل',
      open: 'فتح',
      yearsOld: 'سنة',
      total: 'المجموع',
      average: 'المعدل',
      today: 'اليوم',
      offlineNotice: 'وضع عدم الاتصال — يتم استخدام البيانات المحفوظة محلياً',
      installApp: 'تثبيت التطبيق',
      installIOS: 'تثبيت على iOS',
      installIOSTitle: 'التثبيت على iPhone / iPad',
      installIOSStep1: '1. اضغط على زر المشاركة (Share) في شريط سفاري.',
      installIOSStep2: '2. مرّر للأسفل واختر "إضافة إلى الشاشة الرئيسية".',
      installGuideTitle: 'تثبيت التطبيق على الجهاز',
      installGuideDesc: 'افتح قائمة المتصفح (⋮) واختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".',
      settings: 'الإعدادات',
      lightMode: 'الوضع الفاتح',
      darkMode: 'الوضع الداكن',
      language: 'اللغة',
      lockedBanner: 'وضع القراءة فقط — يمكن للطلاب تصفح مكتبة الكتب بحرية.',
      unlockToEdit: 'افتح القفل للتعديل',
    },
    dashboard: {
      totalStudents: 'إجمالي الطلاب',
      todayAttendance: 'حضور اليوم',
      hifzProgress: 'تقدّم الحفظ',
      modernEduAvg: 'التعليم الحديث',
      monthlyFees: 'الرسوم الشهرية',
      registered: 'طالب مسجّل',
      presentToday: 'حاضر اليوم',
      juzAvg: 'متوسط الأجزاء',
      logsThisWeek: 'تسجيلات هذا الأسبوع',
      classAverage: 'متوسط الدرجات',
      paidCount: 'مدفوعة',
      unpaidCount: 'غير مدفوعة',
      quickActions: 'إجراءات سريعة',
      addStudent: 'تسجيل طالب',
      takeAttendance: 'رصد الحضور',
      logHifz: 'تسجيل الحفظ',
      openLibrary: 'فتح المكتبة',
      recentHifz: 'آخر تسميعات الحفظ',
      todaySchedule: 'جدول اليوم',
      noClassesToday: 'لا توجد حصص مجدولة اليوم',
      viewAll: 'عرض الكل',
      viewSchedule: 'الجدول الكامل',
      excellentRate: 'تقدير ممتاز',
      hifzGroupsOverview: 'حلقات التحفيظ',
      studentsUnit: 'طلاب',
    },
    students: {
      title: 'الطلاب والحضور والرسوم',
      registerNew: 'طالب جديد',
      editStudent: 'تعديل بيانات الطالب',
      tabDirectory: 'السجل',
      tabAttendance: 'الحضور',
      tabFees: 'الرسوم',
      fullName: 'الاسم الكامل',
      fullNamePlaceholder: 'مثال: عبد الله حسن موسى',
      age: 'العمر',
      hifzGroup: 'حلقة الحفظ',
      parentPhone: 'هاتف ولي الأمر',
      parentPhonePlaceholder: '+251 911 000 000',
      filterGrade: 'الصف',
      filterGroup: 'الحلقة',
      filterFee: 'حالة الرسوم',
      searchPlaceholder: 'ابحث باسم الطالب...',
      allGrades: 'جميع الصفوف',
      allGroups: 'جميع الحلقات',
      allStatuses: 'جميع الحالات',
      present: 'حاضر',
      absent: 'غائب',
      excused: 'بعذر',
      unmarked: 'غير مسجّل',
      markAllPresent: 'تحديد الكل حاضر',
      paid: 'مدفوع',
      unpaid: 'غير مدفوع',
      toggleFee: 'تغيير',
      sendToParent: 'إرسال لولي الأمر',
      parentReportTitle: 'تقرير ولي الأمر',
      shareWhatsApp: 'إرسال عبر واتساب',
      shareSMS: 'إرسال برسالة SMS',
      copyReport: 'نسخ التقرير',
      profile: 'ملف الطالب',
      latestHifz: 'آخر حفظ',
      attendanceSummary: 'ملخص الحضور',
      academicSummary: 'الأداء الأكاديمي (1–10)',
      noStudentsMatch: 'لا يوجد طلاب يطابقون البحث',
      noHifzYet: 'لا توجد سجلات حفظ بعد',
      noScoresYet: 'لا توجد درجات مسجلة بعد',
      feeMonthSummary: 'ملخص رسوم الشهر',
      enrolled: 'تاريخ التسجيل',
      phoneRequired: 'رقم هاتف ولي الأمر غير متوفر',
      nameRequired: 'يرجى إدخال الاسم الكامل',
      reportHeader: 'تقرير متابعة الطالب',
      reportAttendance: 'الحضور',
      reportHifz: 'القرآن الكريم (الحفظ)',
      reportEducation: 'التعليم الحديث',
      reportFee: 'الرسوم الشهرية',
      reportFooter: 'جزاكم الله خيراً — Mizan app (ميزان)',
    },
    hifz: {
      title: 'متابعة الحفظ والمراجعة',
      selectStudent: 'اختر الطالب',
      logProgress: 'تسجيل ورد اليوم',
      typeNew: 'حفظ جديد',
      typeRevision: 'مراجعة',
      juz: 'الجزء',
      surah: 'السورة',
      ayahFrom: 'من الآية',
      ayahTo: 'إلى الآية',
      pageFrom: 'من الصفحة',
      pageTo: 'إلى الصفحة',
      pages: 'صفحة',
      invalidPageRange: 'رقم الصفحة الأولى يجب أن يكون أقل من أو يساوي الأخيرة.',
      ayahs: 'آية',
      rating: 'التقييم',
      excellent: 'ممتاز',
      good: 'جيد',
      needsRevision: 'يحتاج مراجعة',
      notesPlaceholder: 'ملاحظات التجويد أو الأداء...',
      history: 'سجل الحفظ',
      filterAll: 'الكل',
      noLogs: 'لا توجد سجلات حفظ لهذا الطالب',
      saveLog: 'حفظ التسميع',
      newEntries: 'حفظ جديد',
      revisionEntries: 'مراجعة',
      highestJuz: 'أعلى جزء',
      juzProgress: 'تقدّم الأجزاء الثلاثين',
      invalidAyahRange: 'يجب أن تكون آية البداية أقل من أو تساوي آية النهاية',
    },
    education: {
      title: 'التعليم الحديث (الصفوف 1–10)',
      tabScores: 'الدرجات',
      tabTimetable: 'الجدول الأسبوعي',
      selectStudent: 'اختر الطالب',
      selectSubject: 'المادة الدراسية',
      term: 'الفصل الدراسي',
      homework: 'الواجبات',
      midExam: 'اختبار منتصف الفصل',
      finalExam: 'الاختبار النهائي',
      outOf20: '/ 20',
      outOf30: '/ 30',
      outOf50: '/ 50',
      outOf100: '/ 100',
      saveScore: 'حفظ الدرجة',
      scoreSaved: 'تم حفظ الدرجة',
      studentReportCard: 'كشف درجات الطالب',
      overallAverage: 'المعدل العام',
      subjectsGraded: 'مواد مرصودة',
      allStudentsSummary: 'ملخص الصف',
      timetableTitle: 'الجدول الدراسي الأسبوعي',
      addSlot: 'إضافة حصة',
      editSlot: 'تعديل حصة',
      day: 'اليوم',
      startTime: 'وقت البداية',
      endTime: 'وقت النهاية',
      classTitle: 'عنوان الحصة',
      classTitlePlaceholder: 'مثال: الرياضيات أو الحفظ الجديد',
      category: 'القسم',
      catHifz: 'تحفيظ القرآن',
      catModern: 'الصفوف 1–10',
      gradeOrGroup: 'الصف أو الحلقة',
      gradeOrGroupPlaceholder: 'مثال: الصف 6 أو حلقة النور',
      teacher: 'المعلم / الأستاذ',
      teacherPlaceholder: 'مثال: الأستاذ كمال',
      noSlotsForDay: 'لا توجد حصص لهذا اليوم',
    },
    library: {
      title: 'المكتبة والملخصات',
      subtitle: 'جميع الكتب والملخصات محفوظة محلياً للقراءة دون إنترنت',
      tabTextbooks: 'الكتب',
      tabSummaries: 'الملخصات',
      tabQuestions: 'الأسئلة والتمارين',
      uploadPdf: 'رفع ملف PDF',
      addSummaryNote: 'كتابة ملخص',
      addQuestionSet: 'إضافة أسئلة',
      resourceTitle: 'العنوان',
      resourceTitlePlaceholder: 'مثال: الرياضيات الصف 7 — الوحدة 1',
      choosePdf: 'اختر ملف PDF',
      pdfSelected: 'تم الاختيار',
      pdfOnlyError: 'يرجى اختيار ملف PDF فقط',
      summaryBody: 'نص الملخص',
      summaryBodyPlaceholder: 'اكتب أو الصق ملخص الدرس هنا للمراجعة السريعة...',
      questionLabel: 'السؤال',
      answerLabel: 'الإجابة',
      questionPlaceholder: 'اكتب سؤال التدريب...',
      answerPlaceholder: 'اكتب الإجابة النموذجية...',
      addAnotherQuestion: 'إضافة سؤال آخر',
      questionsCount: 'أسئلة',
      showAnswer: 'إظهار الإجابة',
      hideAnswer: 'إخفاء الإجابة',
      revealAll: 'إظهار الكل',
      hideAll: 'إخفاء الكل',
      readPdf: 'قراءة PDF',
      readNote: 'قراءة',
      practiceNow: 'ابدأ التدريب',
      pageOf: 'صفحة',
      zoomIn: 'تكبير',
      zoomOut: 'تصغير',
      prevPage: 'السابقة',
      nextPage: 'التالية',
      pdfLoading: 'جارٍ فتح ملف PDF...',
      pdfError: 'تعذّر عرض ملف PDF هذا.',
      offlineStored: 'محفوظ محلياً',
      studentFreeAccess: 'متاح للطلاب بحرية',
      noResources: 'لا توجد مواد لهذا الصف والمادة',
      newTitle: 'العنوان الجديد',
      renameResource: 'إعادة تسمية',
      kindPdf: 'PDF',
      kindNote: 'ملخص',
      kindPractice: 'تمارين',
      searchPlaceholder: 'ابحث في الكتب والملخصات...',
      filterAllSubjects: 'جميع المواد',
      selfCheck: 'أجبت بشكل صحيح',
      markedCorrect: 'صحيحة',
      resetPractice: 'إعادة المحاولة',
      missingPdfFile: 'ملف PDF غير موجود محلياً (يرجى إعادة رفعه).',
    },
    security: {
      title: 'قفل المعلم برمز PIN',
      pinLock: 'قفل رمز المعلم',
      pinLocked: 'مقفل',
      pinUnlocked: 'مفتوح',
      pinDescription: 'عيّن رمزاً من 4 أرقام لحماية تعديل الدرجات والحضور والرسوم بينما يتصفح الطلاب المكتبة بحرية.',
      enablePin: 'تعيين رمز من 4 أرقام',
      changePin: 'تغيير الرمز',
      disablePin: 'إلغاء القفل',
      lockNow: 'قفل الآن',
      unlock: 'فتح القفل',
      enterPin: 'أدخل رمز PIN المكوّن من 4 أرقام',
      setPinPrompt: 'أدخل الرمز الجديد (4 أرقام)',
      confirmPinPrompt: 'أعد إدخال الرمز للتأكيد',
      pinMismatch: 'الرمزان غير متطابقين',
      pinIncorrect: 'رمز PIN غير صحيح',
      pinMustBe4: 'أدخل 4 أرقام فقط',
      pinSaved: 'تم تفعيل رمز المعلم',
      pinDisabled: 'تم إلغاء قفل الرمز',
      teacherMode: 'وضع المعلم',
      studentReadOnly: 'وضع القراءة',
    },
    backup: {
      title: 'النسخ الاحتياطي والإعدادات',
      subtitle: 'تُحفظ جميع البيانات على جهازك. يمكنك تصدير نسخة احتياطية في أي وقت.',
      centerSettings: 'إعدادات المركز',
      centerName: 'اسم المركز',
      monthlyFee: 'الرسوم الشهرية الافتراضية',
      currency: 'العملة',
      saveSettings: 'حفظ الإعدادات',
      jsonBackup: 'نسخة احتياطية كاملة (JSON)',
      jsonBackupDesc: 'نزّل جميع سجلات الطلاب والحضور والرسوم والحفظ والدرجات والجدول والإعدادات في ملف واحد.',
      includePdfs: 'تضمين ملفات PDF الصغيرة (أقل من 4 ميجابايت)',
      downloadBackup: 'تنزيل النسخة الاحتياطية',
      restoreBackup: 'استعادة من نسخة احتياطية',
      restoreDesc: 'اختر ملف JSON محفوظ مسبقاً لاستعادة جميع بياناتك.',
      restoreSuccess: 'تمت استعادة البيانات بنجاح',
      restoreError: 'ملف النسخة الاحتياطية غير صالح',
      csvExports: 'تقارير CSV / Excel',
      csvExportsDesc: 'صدّر تقارير جاهزة للفتح في Excel أو جداول بيانات Google.',
      exportStudentsCsv: 'الطلاب والرسوم (CSV)',
      exportAttendanceCsv: 'سجل الحضور (CSV)',
      exportHifzCsv: 'سجل الحفظ (CSV)',
      exportScoresCsv: 'درجات المواد (CSV)',
      exportFullReportCsv: 'التقرير الشامل (CSV)',
      storageTitle: 'التخزين المحلي (IndexedDB)',
      storageDesc: 'تعمل السجلات وملفات PDF بالكامل دون اتصال بالإنترنت.',
      recordsCount: 'سجل',
      pdfsStored: 'ملف PDF',
      pwaSection: 'تثبيت التطبيق (PWA)',
      pwaDesc: 'ثبّت تطبيق Mizan app (ميزان) على شاشتك الرئيسية للوصول السريع دون إنترنت.',
      pwaInstalled: 'التطبيق مثبّت على هذا الجهاز',
    },
    subjects: {
      mathematics: 'الرياضيات',
      science_chemistry: 'العلوم / الكيمياء',
      afaan_oromoo: 'لغة الأورومو',
      english: 'اللغة الإنجليزية',
      amharic: 'اللغة الأمهرية',
      arabic: 'اللغة العربية',
      ict: 'تكنولوجيا المعلومات',
      biology: 'الأحياء',
      physics: 'الفيزياء',
    },
    days: {
      monday: 'الاثنين',
      tuesday: 'الثلاثاء',
      wednesday: 'الأربعاء',
      thursday: 'الخميس',
      friday: 'الجمعة',
      saturday: 'السبت',
      sunday: 'الأحد',
    },
    daysShort: {
      monday: 'اثن',
      tuesday: 'ثلا',
      wednesday: 'أرب',
      thursday: 'خمي',
      friday: 'جمع',
      saturday: 'سبت',
      sunday: 'أحد',
    },
  },

  en: {
    appName: 'Mizan app (ميزان)',
    greeting: 'Assalamu Alaikum',
    greetingSub: 'Mizan app (ميزان) — Quran Hifz & Modern Education Markaz',
    nav: {
      home: 'Home',
      students: 'Students',
      hifz: 'Hifz',
      education: 'Education',
      library: 'Library',
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      rename: 'Rename',
      close: 'Close',
      add: 'Add',
      search: 'Search',
      all: 'All',
      grade: 'Grade',
      gradeShort: 'Gr.',
      subject: 'Subject',
      date: 'Date',
      month: 'Month',
      notes: 'Notes',
      actions: 'Actions',
      back: 'Back',
      confirmDelete: 'Are you sure you want to delete this?',
      yesDelete: 'Yes, Delete',
      noData: 'No records yet',
      loading: 'Loading...',
      saved: 'Saved successfully',
      deleted: 'Deleted',
      updated: 'Updated',
      copied: 'Copied to clipboard',
      copy: 'Copy',
      download: 'Download',
      open: 'Open',
      yearsOld: 'yrs',
      total: 'Total',
      average: 'Average',
      today: 'Today',
      offlineNotice: 'Offline mode — Using saved local data',
      installApp: 'Install App',
      installIOS: 'Install on iOS',
      installIOSTitle: 'Install on iPhone / iPad',
      installIOSStep1: '1. Tap the Share button in the Safari toolbar.',
      installIOSStep2: '2. Scroll down and tap Add to Home Screen.',
      installGuideTitle: 'Install on Your Device',
      installGuideDesc: 'Open your browser menu (⋮) and choose "Install app" or "Add to Home screen".',
      settings: 'Settings',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      language: 'Language',
      lockedBanner: 'Student read-only mode — PDF library remains freely accessible.',
      unlockToEdit: 'Unlock PIN to edit',
    },
    dashboard: {
      totalStudents: 'Total Students',
      todayAttendance: "Today's Attendance",
      hifzProgress: 'Hifz Progress',
      modernEduAvg: 'Modern Education',
      monthlyFees: 'Monthly Fees',
      registered: 'registered',
      presentToday: 'present today',
      juzAvg: 'average Juz',
      logsThisWeek: 'logs this week',
      classAverage: 'overall average',
      paidCount: 'paid',
      unpaidCount: 'unpaid',
      quickActions: 'Quick Actions',
      addStudent: 'Add Student',
      takeAttendance: 'Attendance',
      logHifz: 'Log Hifz',
      openLibrary: 'Open Library',
      recentHifz: 'Recent Hifz Entries',
      todaySchedule: "Today's Schedule",
      noClassesToday: 'No classes scheduled today',
      viewAll: 'View all',
      viewSchedule: 'Full timetable',
      excellentRate: 'excellent rate',
      hifzGroupsOverview: 'Hifz Circles (Halaqat)',
      studentsUnit: 'students',
    },
    students: {
      title: 'Students, Attendance & Fees',
      registerNew: 'Add Student',
      editStudent: 'Edit Student',
      tabDirectory: 'Directory',
      tabAttendance: 'Attendance',
      tabFees: 'Fees',
      fullName: 'Full Name',
      fullNamePlaceholder: 'e.g. Abdullahi Hassan Musa',
      age: 'Age',
      hifzGroup: 'Hifz Group',
      parentPhone: 'Parent Phone',
      parentPhonePlaceholder: '+251 911 000 000',
      filterGrade: 'Grade',
      filterGroup: 'Hifz Group',
      filterFee: 'Fee Status',
      searchPlaceholder: 'Search student by name...',
      allGrades: 'All Grades',
      allGroups: 'All Groups',
      allStatuses: 'All Statuses',
      present: 'Present',
      absent: 'Absent',
      excused: 'Excused',
      unmarked: 'Unmarked',
      markAllPresent: 'Mark All Present',
      paid: 'Paid',
      unpaid: 'Unpaid',
      toggleFee: 'Toggle',
      sendToParent: 'Send to Parent',
      parentReportTitle: 'Parent Progress Report',
      shareWhatsApp: 'Send via WhatsApp',
      shareSMS: 'Send via SMS',
      copyReport: 'Copy Message',
      profile: 'Student Profile',
      latestHifz: 'Latest Hifz',
      attendanceSummary: 'Attendance Summary',
      academicSummary: 'Grades 1–10 Performance',
      noStudentsMatch: 'No students match these filters',
      noHifzYet: 'No Hifz records logged yet',
      noScoresYet: 'No exam scores recorded yet',
      feeMonthSummary: 'Monthly fee summary',
      enrolled: 'Enrolled',
      phoneRequired: 'No parent phone number saved',
      nameRequired: 'Please enter a full name',
      reportHeader: 'Student Progress Report',
      reportAttendance: 'Attendance',
      reportHifz: 'Quran Hifz',
      reportEducation: 'Modern Education',
      reportFee: 'Monthly Fee',
      reportFooter: 'JazakumAllahu Khayran — Mizan app (ميزان)',
    },
    hifz: {
      title: "Quran Hifz & Muraja'a",
      selectStudent: 'Select Student',
      logProgress: 'Log Daily Progress',
      typeNew: 'New Memorization',
      typeRevision: 'Revision',
      juz: 'Juz',
      surah: 'Surah',
      ayahFrom: 'From Ayah',
      ayahTo: 'To Ayah',
      pageFrom: 'From Page',
      pageTo: 'To Page',
      pages: 'p.',
      invalidPageRange: 'Starting page must be less than or equal to ending page.',
      ayahs: 'Ayah',
      rating: 'Performance',
      excellent: 'Excellent',
      good: 'Good',
      needsRevision: 'Needs Revision',
      notesPlaceholder: 'Tajweed notes or teacher remarks...',
      history: 'Recitation History',
      filterAll: 'All',
      noLogs: 'No Hifz logs for this student yet',
      saveLog: 'Save Hifz Log',
      newEntries: 'New Memorization',
      revisionEntries: 'Revision',
      highestJuz: 'Highest Juz',
      juzProgress: '30-Juz Coverage',
      invalidAyahRange: 'Starting Ayah cannot be greater than ending Ayah',
    },
    education: {
      title: 'Modern Education (Grades 1–10)',
      tabScores: 'Scores',
      tabTimetable: 'Timetable',
      selectStudent: 'Select Student',
      selectSubject: 'Subject',
      term: 'Term',
      homework: 'Homework',
      midExam: 'Mid-Exam',
      finalExam: 'Final Exam',
      outOf20: '/ 20',
      outOf30: '/ 30',
      outOf50: '/ 50',
      outOf100: '/ 100',
      saveScore: 'Save Score',
      scoreSaved: 'Score saved',
      studentReportCard: 'Student Report Card',
      overallAverage: 'Overall Average',
      subjectsGraded: 'subjects graded',
      allStudentsSummary: 'Grade Overview',
      timetableTitle: 'Weekly Class Timetable',
      addSlot: 'Add Class',
      editSlot: 'Edit Class',
      day: 'Day',
      startTime: 'Start Time',
      endTime: 'End Time',
      classTitle: 'Class Title',
      classTitlePlaceholder: 'e.g. Mathematics or New Hifz',
      category: 'Track',
      catHifz: 'Quran Hifz',
      catModern: 'Grades 1–10',
      gradeOrGroup: 'Grade or Group',
      gradeOrGroupPlaceholder: 'e.g. Grade 6 or Halaqah An-Noor',
      teacher: 'Teacher / Ustad',
      teacherPlaceholder: 'e.g. Ustad Kemal',
      noSlotsForDay: 'No classes scheduled for this day',
    },
    library: {
      title: 'PDF Library & Resources',
      subtitle: 'Textbooks, summaries, and exercises saved locally for offline study',
      tabTextbooks: 'Textbooks',
      tabSummaries: 'Summaries',
      tabQuestions: 'Questions',
      uploadPdf: 'Upload PDF',
      addSummaryNote: 'Write Summary',
      addQuestionSet: 'Add Questions',
      resourceTitle: 'Title',
      resourceTitlePlaceholder: 'e.g. Grade 7 Mathematics — Unit 1',
      choosePdf: 'Choose PDF File',
      pdfSelected: 'Selected',
      pdfOnlyError: 'Please choose a valid PDF file',
      summaryBody: 'Summary Content',
      summaryBodyPlaceholder: 'Type or paste concise lesson notes for quick revision...',
      questionLabel: 'Question',
      answerLabel: 'Answer Key',
      questionPlaceholder: 'Enter a practice question...',
      answerPlaceholder: 'Enter the model answer...',
      addAnotherQuestion: 'Add Another Question',
      questionsCount: 'questions',
      showAnswer: 'Show Answer',
      hideAnswer: 'Hide Answer',
      revealAll: 'Reveal All',
      hideAll: 'Hide All',
      readPdf: 'Read PDF',
      readNote: 'Read Note',
      practiceNow: 'Practice',
      pageOf: 'Page',
      zoomIn: 'Zoom In',
      zoomOut: 'Zoom Out',
      prevPage: 'Previous',
      nextPage: 'Next',
      pdfLoading: 'Opening PDF...',
      pdfError: 'Unable to render this PDF file.',
      offlineStored: 'Saved offline',
      studentFreeAccess: 'Freely open to students',
      noResources: 'No resources found for this grade and subject',
      newTitle: 'New title',
      renameResource: 'Rename Resource',
      kindPdf: 'PDF',
      kindNote: 'Summary',
      kindPractice: 'Practice',
      searchPlaceholder: 'Search textbooks, summaries, questions...',
      filterAllSubjects: 'All Subjects',
      selfCheck: 'Got it right',
      markedCorrect: 'correct',
      resetPractice: 'Reset',
      missingPdfFile: 'This PDF file is not stored locally yet (please re-upload it).',
    },
    security: {
      title: 'Teacher PIN Lock',
      pinLock: 'Teacher PIN Lock',
      pinLocked: 'Locked',
      pinUnlocked: 'Unlocked',
      pinDescription: 'Set a 4-digit PIN to protect editing student grades, attendance, and fee records while letting students browse the PDF library freely.',
      enablePin: 'Set 4-Digit PIN',
      changePin: 'Change PIN',
      disablePin: 'Disable PIN',
      lockNow: 'Lock Now',
      unlock: 'Unlock',
      enterPin: 'Enter 4-digit PIN',
      setPinPrompt: 'Enter a new 4-digit PIN',
      confirmPinPrompt: 'Confirm your 4-digit PIN',
      pinMismatch: 'PINs do not match',
      pinIncorrect: 'Incorrect PIN',
      pinMustBe4: 'Enter exactly 4 digits',
      pinSaved: 'Teacher PIN saved',
      pinDisabled: 'PIN lock disabled',
      teacherMode: 'Teacher Mode',
      studentReadOnly: 'Read-Only',
    },
    backup: {
      title: 'Backup, Export & Settings',
      subtitle: 'All records are stored locally on this device. Export a backup file anytime.',
      centerSettings: 'Markaz Settings',
      centerName: 'Center Name',
      monthlyFee: 'Default Monthly Fee',
      currency: 'Currency',
      saveSettings: 'Save Settings',
      jsonBackup: 'Full Data Backup (JSON)',
      jsonBackupDesc: 'Download all students, attendance, fees, Hifz logs, exam scores, timetable, and settings as a single JSON file.',
      includePdfs: 'Embed small PDFs (under 4 MB each)',
      downloadBackup: 'Download Backup',
      restoreBackup: 'Restore from Backup',
      restoreDesc: 'Select a previously exported JSON backup file to restore your records.',
      restoreSuccess: 'Backup restored successfully',
      restoreError: 'Invalid backup file format',
      csvExports: 'CSV / Excel Reports',
      csvExportsDesc: 'Export clean spreadsheets ready for Excel or Google Sheets.',
      exportStudentsCsv: 'Students & Fees (CSV)',
      exportAttendanceCsv: 'Attendance Log (CSV)',
      exportHifzCsv: 'Hifz Tracker (CSV)',
      exportScoresCsv: 'Exam Scores (CSV)',
      exportFullReportCsv: 'Summary Report (CSV)',
      storageTitle: 'Local Storage (IndexedDB)',
      storageDesc: 'Records and uploaded PDFs remain available completely offline.',
      recordsCount: 'records',
      pdfsStored: 'PDF files',
      pwaSection: 'Install App (PWA)',
      pwaDesc: 'Install Mizan app on your home screen for fast, offline standalone access.',
      pwaInstalled: 'Installed on this device',
    },
    subjects: {
      mathematics: 'Mathematics',
      science_chemistry: 'Science / Chemistry',
      afaan_oromoo: 'Afaan Oromoo',
      english: 'English',
      amharic: 'Amharic',
      arabic: 'Arabic',
      ict: 'ICT',
      biology: 'Biology',
      physics: 'Physics',
    },
    days: {
      monday: 'Monday',
      tuesday: 'Tuesday',
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday',
    },
    daysShort: {
      monday: 'Mon',
      tuesday: 'Tue',
      wednesday: 'Wed',
      thursday: 'Thu',
      friday: 'Fri',
      saturday: 'Sat',
      sunday: 'Sun',
    },
  },

  am: {
    appName: 'Mizan app (ميزان)',
    greeting: 'አሰላሙ አለይኩም',
    greetingSub: 'Mizan app (ميزان) — የቁርዓን ሂፍዝ እና ዘመናዊ ትምህርት መርከዝ',
    nav: {
      home: 'መነሻ',
      students: 'ተማሪዎች',
      hifz: 'ሂፍዝ',
      education: 'ትምህርት',
      library: 'ቤተ-መጽሐፍት',
    },
    common: {
      save: 'አስቀምጥ',
      cancel: 'ሰርዝ',
      delete: 'አጥፋ',
      edit: 'አስተካክል',
      rename: 'ስም ቀይር',
      close: 'ዝጋ',
      add: 'ጨምር',
      search: 'ፈልግ',
      all: 'ሁሉም',
      grade: 'ክፍል',
      gradeShort: 'ክ.',
      subject: 'የትምህርት ዓይነት',
      date: 'ቀን',
      month: 'ወር',
      notes: 'ማስታወሻ',
      actions: 'ተግባራት',
      back: 'ተመለስ',
      confirmDelete: 'ይህን ለማጥፋት እርግጠኛ ነዎት?',
      yesDelete: 'አዎ፣ አጥፋ',
      noData: 'ምንም መረጃ የለም',
      loading: 'በመጫን ላይ...',
      saved: 'በተሳካ ሁኔታ ተቀምጧል',
      deleted: 'ጠፍቷል',
      updated: 'ተሻሽሏል',
      copied: 'ተቀድቷል',
      copy: 'ቅዳ',
      download: 'አውርድ',
      open: 'ክፈት',
      yearsOld: 'ዓመት',
      total: 'ድምር',
      average: 'አማካይ',
      today: 'ዛሬ',
      offlineNotice: 'ከመስመር ውጭ — የተቀመጠው መረጃ እየተጠቀሙ ነው',
      installApp: 'መተግበሪያውን ጫን',
      installIOS: 'በiOS ላይ ጫን',
      installIOSTitle: 'በiPhone / iPad ላይ ጫን',
      installIOSStep1: '1. በSafari አሞሌ ላይ ያለውን የShare ቁልፍ ይንኩ።',
      installIOSStep2: '2. ወደ ታች ይሸብልሉና "Add to Home Screen" ይምረጡ።',
      installGuideTitle: 'በስልክዎ ላይ ይጫኑ',
      installGuideDesc: 'የአሳሹን ምናሌ (⋮) ይክፈቱና "Install app" ወይም "Add to Home screen" ይምረጡ።',
      settings: 'ቅንብሮች',
      lightMode: 'ብርሃን ገጽታ',
      darkMode: 'ጨለማ ገጽታ',
      language: 'ቋንቋ',
      lockedBanner: 'የንባብ ሁኔታ — ተማሪዎች የPDF ቤተ-መጽሐፍትን በነፃ ማንበብ ይችላሉ።',
      unlockToEdit: 'ለማስተካከል PIN ይክፈቱ',
    },
    dashboard: {
      totalStudents: 'ጠቅላላ ተማሪዎች',
      todayAttendance: 'የዛሬ ክትትል',
      hifzProgress: 'የሂፍዝ እድገት',
      modernEduAvg: 'ዘመናዊ ትምህርት',
      monthlyFees: 'ወርሃዊ ክፍያ',
      registered: 'የተመዘገቡ',
      presentToday: 'ዛሬ የተገኙ',
      juzAvg: 'አማካይ ጁዝ',
      logsThisWeek: 'የዚህ ሳምንት ምዝገባ',
      classAverage: 'አማካይ ውጤት',
      paidCount: 'የከፈሉ',
      unpaidCount: 'ያልከፈሉ',
      quickActions: 'ፈጣን ተግባራት',
      addStudent: 'ተማሪ መዝግብ',
      takeAttendance: 'ስም ቁጥጥር',
      logHifz: 'ሂፍዝ መዝግብ',
      openLibrary: 'ቤተ-መጽሐፍት',
      recentHifz: 'የቅርብ ጊዜ ሂፍዝ',
      todaySchedule: 'የዛሬ መርሐ-ግብር',
      noClassesToday: 'ዛሬ የተያዘ ክፍል የለም',
      viewAll: 'ሁሉንም ይመልከቱ',
      viewSchedule: 'ሙሉ መርሐ-ግብር',
      excellentRate: 'እጅግ በጣም ጥሩ',
      hifzGroupsOverview: 'የሂፍዝ ቡድኖች (ሀለቃ)',
      studentsUnit: 'ተማሪዎች',
    },
    students: {
      title: 'ተማሪዎች፣ ክትትል እና ክፍያ',
      registerNew: 'አዲስ ተማሪ',
      editStudent: 'የተማሪ መረጃ አስተካክል',
      tabDirectory: 'ዝርዝር',
      tabAttendance: 'ክትትል',
      tabFees: 'ክፍያ',
      fullName: 'ሙሉ ስም',
      fullNamePlaceholder: 'ምሳሌ፡ አብዱላሂ ሀሰን ሙሳ',
      age: 'ዕድሜ',
      hifzGroup: 'የሂፍዝ ቡድን',
      parentPhone: 'የወላጅ ስልክ',
      parentPhonePlaceholder: '+251 911 000 000',
      filterGrade: 'ክፍል',
      filterGroup: 'የሂፍዝ ቡድን',
      filterFee: 'የክፍያ ሁኔታ',
      searchPlaceholder: 'በተማሪ ስም ይፈልጉ...',
      allGrades: 'ሁሉም ክፍሎች',
      allGroups: 'ሁሉም ቡድኖች',
      allStatuses: 'ሁሉም ሁኔታዎች',
      present: 'ተገኝቷል',
      absent: 'ቀርቷል',
      excused: 'በፈቃድ',
      unmarked: 'ያልተሞላ',
      markAllPresent: 'ሁሉንም ተገኝተዋል በል',
      paid: 'ተከፍሏል',
      unpaid: 'አልተከፈለም',
      toggleFee: 'ቀይር',
      sendToParent: 'ለወላጅ ላክ',
      parentReportTitle: 'የወላጅ ሪፖርት',
      shareWhatsApp: 'በWhatsApp ላክ',
      shareSMS: 'በSMS ላክ',
      copyReport: 'ጽሑፉን ቅዳ',
      profile: 'የተማሪ መገለጫ',
      latestHifz: 'የቅርብ ሂፍዝ',
      attendanceSummary: 'የክትትል ማጠቃለያ',
      academicSummary: 'የትምህርት ውጤት (1–10)',
      noStudentsMatch: 'በዚህ ማጣሪያ የተገኘ ተማሪ የለም',
      noHifzYet: 'እስካሁን የሂፍዝ ምዝገባ የለም',
      noScoresYet: 'እስካሁን የተመዘገበ ውጤት የለም',
      feeMonthSummary: 'የወርሃዊ ክፍያ ማጠቃለያ',
      enrolled: 'የተመዘገበበት ቀን',
      phoneRequired: 'የወላጅ ስልክ ቁጥር አልተቀመጠም',
      nameRequired: 'እባክዎ ሙሉ ስም ያስገቡ',
      reportHeader: 'የተማሪ እድገት ሪፖርት',
      reportAttendance: 'ክትትል',
      reportHifz: 'ቁርዓን ሂፍዝ',
      reportEducation: 'ዘመናዊ ትምህርት',
      reportFee: 'ወርሃዊ ክፍያ',
      reportFooter: 'ጀዛኩሙላሁ ኸይረን — Mizan app (ميزان)',
    },
    hifz: {
      title: 'የሂፍዝ እና ሙራጀዓ ክትትል',
      selectStudent: 'ተማሪ ይምረጡ',
      logProgress: 'የዕለት እድገት መዝግብ',
      typeNew: 'አዲስ ሽምደዳ',
      typeRevision: 'ክለሳ (ሙራጀዓ)',
      juz: 'ጁዝ',
      surah: 'ሱራ',
      ayahFrom: 'ከአንቀጽ',
      ayahTo: 'እስከ አንቀጽ',
      pageFrom: 'ከገጽ',
      pageTo: 'እስከ ገጽ',
      pages: 'ገጽ',
      invalidPageRange: 'መጀመሪያ ገጽ ከመጨረሻ ገጽ መብለጥ የለበትም።',
      ayahs: 'አንቀጽ',
      rating: 'ግምገማ',
      excellent: 'በጣም ጥሩ',
      good: 'ጥሩ',
      needsRevision: 'ክለሳ ያስፈልገዋል',
      notesPlaceholder: 'የተጅዊድ ወይም የመምህር ማስታወሻ...',
      history: 'የሂፍዝ ታሪክ',
      filterAll: 'ሁሉም',
      noLogs: 'ለዚህ ተማሪ የሂፍዝ ምዝገባ የለም',
      saveLog: 'ምዝገባውን አስቀምጥ',
      newEntries: 'አዲስ ሽምደዳ',
      revisionEntries: 'ክለሳ',
      highestJuz: 'ከፍተኛ ጁዝ',
      juzProgress: 'የ30 ጁዝ ሽፋን',
      invalidAyahRange: 'የመጀመሪያው አንቀጽ ከመጨረሻው ሊበልጥ አይችልም',
    },
    education: {
      title: 'ዘመናዊ ትምህርት (ክፍል 1–10)',
      tabScores: 'ውጤቶች',
      tabTimetable: 'ሳምንታዊ መርሐ-ግብር',
      selectStudent: 'ተማሪ ይምረጡ',
      selectSubject: 'የትምህርት ዓይነት',
      term: 'ሴሚስተር',
      homework: 'የቤት ሥራ',
      midExam: 'የአጋማሽ ፈተና',
      finalExam: 'የማጠቃለያ ፈተና',
      outOf20: '/ 20',
      outOf30: '/ 30',
      outOf50: '/ 50',
      outOf100: '/ 100',
      saveScore: 'ውጤት አስቀምጥ',
      scoreSaved: 'ውጤቱ ተቀምጧል',
      studentReportCard: 'የተማሪ ውጤት ካርድ',
      overallAverage: 'ጠቅላላ አማካይ',
      subjectsGraded: 'የተመዘገቡ ትምህርቶች',
      allStudentsSummary: 'የክፍል ማጠቃለያ',
      timetableTitle: 'ሳምንታዊ የትምህርት መርሐ-ግብር',
      addSlot: 'ክፍለ-ጊዜ ጨምር',
      editSlot: 'ክፍለ-ጊዜ አስተካክል',
      day: 'ቀን',
      startTime: 'መጀመሪያ ሰዓት',
      endTime: 'መጨረሻ ሰዓት',
      classTitle: 'የክፍሉ ርዕስ',
      classTitlePlaceholder: 'ምሳሌ፡ ሂሳብ ወይም አዲስ ሂፍዝ',
      category: 'ምድብ',
      catHifz: 'ቁርዓን ሂፍዝ',
      catModern: 'ክፍል 1–10',
      gradeOrGroup: 'ክፍል ወይም ቡድን',
      gradeOrGroupPlaceholder: 'ምሳሌ፡ ክፍል 6 ወይም ሀለቃ አን-ኑር',
      teacher: 'መምህር / ኡስታዝ',
      teacherPlaceholder: 'ምሳሌ፡ ኡስታዝ ከማል',
      noSlotsForDay: 'ለዚህ ቀን የተያዘ ክፍለ-ጊዜ የለም',
    },
    library: {
      title: 'ቤተ-መጽሐፍት እና ማጠቃለያዎች',
      subtitle: 'መጽሐፍት እና ማስታወሻዎች ከመስመር ውጭ ለማንበብ በመሣሪያዎ ላይ ተቀምጠዋል',
      tabTextbooks: 'መጽሐፍት',
      tabSummaries: 'ማጠቃለያዎች',
      tabQuestions: 'ጥያቄዎች',
      uploadPdf: 'PDF ጫን',
      addSummaryNote: 'ማጠቃለያ ጻፍ',
      addQuestionSet: 'ጥያቄዎች ጨምር',
      resourceTitle: 'ርዕስ',
      resourceTitlePlaceholder: 'ምሳሌ፡ ሂሳብ ክፍል 7 — ምዕራፍ 1',
      choosePdf: 'የPDF ፋይል ይምረጡ',
      pdfSelected: 'ተመርጧል',
      pdfOnlyError: 'እባክዎ ትክክለኛ የPDF ፋይል ይምረጡ',
      summaryBody: 'የማጠቃለያ ይዘት',
      summaryBodyPlaceholder: 'አጭር የትምህርት ማጠቃለያ እዚህ ይጻፉ ወይም ይለጥፉ...',
      questionLabel: 'ጥያቄ',
      answerLabel: 'መልስ',
      questionPlaceholder: 'የልምምድ ጥያቄ ይጻፉ...',
      answerPlaceholder: 'ትክክለኛውን መልስ ይጻፉ...',
      addAnotherQuestion: 'ሌላ ጥያቄ ጨምር',
      questionsCount: 'ጥያቄዎች',
      showAnswer: 'መልስ አሳይ',
      hideAnswer: 'መልስ ደብቅ',
      revealAll: 'ሁሉንም አሳይ',
      hideAll: 'ሁሉንም ደብቅ',
      readPdf: 'PDF አንብብ',
      readNote: 'አንብብ',
      practiceNow: 'ተለማመድ',
      pageOf: 'ገጽ',
      zoomIn: 'አጉላ',
      zoomOut: 'አሳንስ',
      prevPage: 'ቀዳሚ',
      nextPage: 'ቀጣይ',
      pdfLoading: 'PDF በመክፈት ላይ...',
      pdfError: 'ይህን የPDF ፋይል መክፈት አልተቻለም።',
      offlineStored: 'ከመስመር ውጭ ተቀምጧል',
      studentFreeAccess: 'ለተማሪዎች በነፃ ክፍት ነው',
      noResources: 'ለዚህ ክፍል እና ትምህርት ምንም ፋይል አልተገኘም',
      newTitle: 'አዲስ ርዕስ',
      renameResource: 'ስም ቀይር',
      kindPdf: 'PDF',
      kindNote: 'ማጠቃለያ',
      kindPractice: 'ልምምድ',
      searchPlaceholder: 'መጽሐፍት ወይም ማጠቃለያ ፈልግ...',
      filterAllSubjects: 'ሁሉም ትምህርቶች',
      selfCheck: 'በትክክል መለስኩ',
      markedCorrect: 'ትክክል',
      resetPractice: 'እንደገና ጀምር',
      missingPdfFile: 'ይህ የPDF ፋይል በመሣሪያው ውስጥ አልተገኘም (እባክዎ እንደገና ይጫኑት)።',
    },
    security: {
      title: 'የመምህር PIN ቁልፍ',
      pinLock: 'የመምህር PIN ቁልፍ',
      pinLocked: 'ተቆልፏል',
      pinUnlocked: 'ክፍት',
      pinDescription: 'ተማሪዎች ቤተ-መጽሐፍቱን በነፃ ሲያነቡ ውጤት፣ ክትትል እና ክፍያን ለመጠበቅ ባለ 4 አሃዝ PIN ያዘጋጁ።',
      enablePin: 'ባለ 4 አሃዝ PIN አዘጋጅ',
      changePin: 'PIN ቀይር',
      disablePin: 'ቁልፉን አንሳ',
      lockNow: 'አሁን ቆልፍ',
      unlock: 'ክፈት',
      enterPin: 'ባለ 4 አሃዝ PIN ያስገቡ',
      setPinPrompt: 'አዲስ ባለ 4 አሃዝ PIN ያስገቡ',
      confirmPinPrompt: 'PINን በድጋሚ ያረጋግጡ',
      pinMismatch: 'PINዎቹ አይመሳሰሉም',
      pinIncorrect: 'የተሳሳተ PIN',
      pinMustBe4: '4 አሃዞችን ብቻ ያስገቡ',
      pinSaved: 'የመምህር PIN ተቀምጧል',
      pinDisabled: 'የPIN ቁልፍ ተነስቷል',
      teacherMode: 'የመምህር ሁኔታ',
      studentReadOnly: 'ንባብ ብቻ',
    },
    backup: {
      title: 'ምትኬ፣ መላክ እና ቅንብሮች',
      subtitle: 'ሁሉም መረጃዎች በዚህ መሣሪያ ላይ ተቀምጠዋል። በማንኛውም ጊዜ ምትኬ ማውረድ ይችላሉ።',
      centerSettings: 'የመርከዝ ቅንብሮች',
      centerName: 'የመርከዝ ስም',
      monthlyFee: 'መደበኛ ወርሃዊ ክፍያ',
      currency: 'ምንዛሬ',
      saveSettings: 'ቅንብር አስቀምጥ',
      jsonBackup: 'ሙሉ ምትኬ (JSON)',
      jsonBackupDesc: 'ሁሉንም ተማሪዎች፣ ክትትል፣ ክፍያ፣ ሂፍዝ፣ ውጤት፣ መርሐ-ግብር እና ቅንብሮች በአንድ ፋይል ያውርዱ።',
      includePdfs: 'ትናንሽ PDFዎችን (ከ4MB በታች) አካትት',
      downloadBackup: 'ምትኬ አውርድ',
      restoreBackup: 'ከምትኬ መልስ',
      restoreDesc: 'መረጃዎን ለመመለስ ቀደም ብለው ያወረዱትን የJSON ፋይል ይምረጡ።',
      restoreSuccess: 'መረጃው በተሳካ ሁኔታ ተመልሷል',
      restoreError: 'ትክክለኛ የምትኬ ፋይል አይደለም',
      csvExports: 'የCSV / Excel ሪፖርቶች',
      csvExportsDesc: 'በExcel ወይም Google Sheets የሚከፈቱ ሪፖርቶችን ያውርዱ።',
      exportStudentsCsv: 'ተማሪዎች እና ክፍያ (CSV)',
      exportAttendanceCsv: 'የክትትል ዝርዝር (CSV)',
      exportHifzCsv: 'የሂፍዝ ዝርዝር (CSV)',
      exportScoresCsv: 'የፈተና ውጤቶች (CSV)',
      exportFullReportCsv: 'ጠቅላላ ሪፖርት (CSV)',
      storageTitle: 'የመሣሪያ ማከማቻ (IndexedDB)',
      storageDesc: 'መረጃዎች እና PDFዎች ሙሉ በሙሉ ከመስመር ውጭ ይሰራሉ።',
      recordsCount: 'ምዝገባዎች',
      pdfsStored: 'PDF ፋይሎች',
      pwaSection: 'መተግበሪያ ጫን (PWA)',
      pwaDesc: 'ከመስመር ውጭ በፍጥነት ለመጠቀም Mizan appን በመነሻ ገጽዎ ላይ ይጫኑ።',
      pwaInstalled: 'በዚህ መሣሪያ ላይ ተጭኗል',
    },
    subjects: {
      mathematics: 'ሂሳብ',
      science_chemistry: 'ሳይንስ / ኬሚስትሪ',
      afaan_oromoo: 'አፋን ኦሮሞ',
      english: 'እንግሊዝኛ',
      amharic: 'አማርኛ',
      arabic: 'ዓረብኛ',
      ict: 'አይሲቲ (ICT)',
      biology: 'ባዮሎጂ',
      physics: 'ፊዚክስ',
    },
    days: {
      monday: 'ሰኞ',
      tuesday: 'ማክሰኞ',
      wednesday: 'ረቡዕ',
      thursday: 'ሐሙስ',
      friday: 'ዓርብ',
      saturday: 'ቅዳሜ',
      sunday: 'እሑድ',
    },
    daysShort: {
      monday: 'ሰኞ',
      tuesday: 'ማክ',
      wednesday: 'ረቡ',
      thursday: 'ሐሙ',
      friday: 'ዓር',
      saturday: 'ቅዳ',
      sunday: 'እሑ',
    },
  },
};

export function getSubjectLabel(t: TranslationDict, subject: SubjectId): string {
  return t.subjects[subject] ?? subject;
}

export function getDayLabel(t: TranslationDict, day: DayOfWeek): string {
  return t.days[day] ?? day;
}
