import { createImlaCurriculumResources } from './imlaCurriculum';
import { createUserStudents } from './userStudents';
import type { NoorState } from '../lib/db';
import { buildSamplePdfBlob } from '../lib/samplePdf';
import { offsetDateISO, todayISO } from '../lib/utils';

export function createInitialSeed(): { state: NoorState; pdfBlobs: Record<string, Blob> } {
  const today = todayISO();
  const yesterday = offsetDateISO(-1);
  const twoDaysAgo = offsetDateISO(-2);
  const threeDaysAgo = offsetDateISO(-3);

  const mathPdf = buildSamplePdfBlob(
    'Mathematics - Grade 7',
    'Unit 1: Integers, Fractions & Linear Equations',
    [
      {
        heading: '1.1 Working with Integers',
        paragraphs: [
          'Integers include all whole numbers, their negative opposites, and zero: ..., -3, -2, -1, 0, 1, 2, 3, ... On a number line, numbers increase as you move to the right and decrease as you move to the left.',
          '## Rules for Addition and Subtraction',
          '- When adding two integers with the same sign, add their absolute values and keep the common sign. Example: (-6) + (-4) = -10.',
          '- When adding two integers with different signs, subtract the smaller absolute value from the larger and keep the sign of the larger number. Example: (-9) + 5 = -4.',
          '- Subtracting an integer is the same as adding its opposite: a - b = a + (-b). Example: 7 - (-3) = 7 + 3 = 10.',
          '## Rules for Multiplication and Division',
          '- Same signs give a positive result: (-4) x (-5) = 20 and (-18) / (-3) = 6.',
          '- Different signs give a negative result: (-4) x 5 = -20 and 18 / (-3) = -6.',
        ],
      },
      {
        heading: '1.2 Solving One-Step Linear Equations',
        paragraphs: [
          'A linear equation in one variable expresses equality between two algebraic expressions. Our goal is to isolate the unknown variable on one side using balanced inverse operations.',
          '## Worked Examples',
          '- Example 1: Solve x + 12 = 27. Subtract 12 from both sides to get x = 15.',
          '- Example 2: Solve 4y - 7 = 21. Add 7 to both sides: 4y = 28. Divide by 4: y = 7.',
          '- Example 3: Solve 3(n + 2) = 24. Divide by 3: n + 2 = 8. Subtract 2: n = 6.',
          '## Quick Class Practice',
          '- 1) Evaluate: (-14) + 9 - (-5).',
          '- 2) Solve for x: 5x + 8 = 43.',
          '- 3) A student saved 150 Birr and adds 25 Birr each week. Write an equation for total savings after w weeks.',
        ],
      },
    ]
  );

  const sciencePdf = buildSamplePdfBlob(
    'Biology - Grade 8',
    'Unit 2: Cell Structure and Photosynthesis',
    [
      {
        heading: '2.1 The Living Cell',
        paragraphs: [
          'Every living organism is built from microscopic units called cells. Plant and animal cells share key organelles, while plant cells carry specialized structures for support and making food.',
          '## Key Organelles to Remember',
          '- Nucleus: Controls cell activities and stores genetic instructions (DNA).',
          '- Cytoplasm: Jelly-like interior where metabolic chemical reactions take place.',
          '- Cell Membrane: Thin selective barrier regulating substances entering and leaving the cell.',
          '- Mitochondria: Release usable energy from glucose through cellular respiration.',
          '- Chloroplasts (plants only): Contain green chlorophyll that captures sunlight for photosynthesis.',
          '- Cell Wall (plants only): Rigid cellulose layer providing structural strength and protection.',
        ],
      },
      {
        heading: '2.2 Photosynthesis Overview',
        paragraphs: [
          'Green plants convert carbon dioxide from the air and water from the soil into glucose and oxygen using sunlight energy absorbed by chlorophyll.',
          '## Word Equation',
          '- Carbon dioxide + Water --(Sunlight / Chlorophyll)--> Glucose + Oxygen.',
          '## Why Photosynthesis Matters',
          '- Produces oxygen required by animals and humans for respiration.',
          '- Forms the foundation of terrestrial and aquatic food chains.',
          '- Helps balance atmospheric carbon dioxide across ecosystems.',
        ],
      },
    ]
  );

  const worksheetPdf = buildSamplePdfBlob(
    'English Grammar - Grade 6',
    'Practice Worksheet: Present & Past Tenses',
    [
      {
        heading: 'Part A: Fill in the Correct Verb Form',
        paragraphs: [
          'Read each sentence carefully and write the correct tense of the verb in brackets on your exercise book.',
          '- 1. Every morning, Amina ________ (recite) two pages before breakfast.',
          '- 2. Yesterday, the Grade 6 students ________ (visit) the school library together.',
          '- 3. Listen! The teacher ________ (explain) the new science lesson right now.',
          '- 4. Last Friday, we ________ (finish) our group revision early.',
          '- 5. Water ________ (boil) at 100 degrees Celsius at sea level.',
          '## Part B: Rewrite as Questions',
          '- 6. Bilal completed his homework on time.',
          '- 7. They study Afaan Oromoo and Arabic every afternoon.',
        ],
      },
    ]
  );

  const state: NoorState = {
    settings: {
      centerName: 'Markaz Mizan',
      monthlyFeeAmount: 500,
      currency: 'ETB',
      pinEnabled: false,
      pinHash: '',
      defaultTerm: 'Semester 1',
    },
    students: createUserStudents(today),
    attendance: [],
    fees: [],
    hifzLogs: [],
    scores: [],
    timetable: [
      { id: 'tt_1', day: 'monday', startTime: '06:30', endTime: '08:00', title: 'Hifz — New Memorization', category: 'hifz', gradeOrGroup: 'Halaqah Al-Fajr', teacher: 'Ustad Kemal' },
      { id: 'tt_2', day: 'monday', startTime: '08:30', endTime: '09:30', title: 'Mathematics', category: 'modern', gradeOrGroup: 'Grade 7', teacher: 'Mr. Dawud' },
      { id: 'tt_3', day: 'monday', startTime: '10:00', endTime: '11:00', title: 'Afaan Oromoo', category: 'modern', gradeOrGroup: 'Grade 6', teacher: 'Ms. Chaltu' },
      { id: 'tt_4', day: 'monday', startTime: '14:00', endTime: '15:30', title: "Muraja'a & Tajweed", category: 'hifz', gradeOrGroup: 'Halaqah An-Noor', teacher: 'Ustada Halima' },

      { id: 'tt_5', day: 'tuesday', startTime: '06:30', endTime: '08:00', title: 'Hifz — Daily Recitation', category: 'hifz', gradeOrGroup: 'Halaqah Al-Furqan', teacher: 'Ustad Rashid' },
      { id: 'tt_6', day: 'tuesday', startTime: '08:30', endTime: '09:30', title: 'Biology', category: 'modern', gradeOrGroup: 'Grade 8', teacher: 'Mr. Ibrahim' },
      { id: 'tt_7', day: 'tuesday', startTime: '10:00', endTime: '11:00', title: 'Arabic Language', category: 'modern', gradeOrGroup: 'Grade 7', teacher: 'Ustad Kemal' },

      { id: 'tt_8', day: 'wednesday', startTime: '06:30', endTime: '08:00', title: 'Hifz — New Memorization', category: 'hifz', gradeOrGroup: 'Halaqah Al-Huda', teacher: 'Ustada Halima' },
      { id: 'tt_9', day: 'wednesday', startTime: '08:30', endTime: '09:30', title: 'Science / Chemistry', category: 'modern', gradeOrGroup: 'Grade 9–10', teacher: 'Mr. Ibrahim' },
      { id: 'tt_10', day: 'wednesday', startTime: '10:00', endTime: '11:00', title: 'English Grammar', category: 'modern', gradeOrGroup: 'Grade 6', teacher: 'Ms. Sara' },

      { id: 'tt_11', day: 'thursday', startTime: '06:30', endTime: '08:00', title: "Weekly Muraja'a Review", category: 'hifz', gradeOrGroup: 'All Halaqat', teacher: 'Ustad Rashid' },
      { id: 'tt_12', day: 'thursday', startTime: '08:30', endTime: '09:30', title: 'Physics', category: 'modern', gradeOrGroup: 'Grade 8', teacher: 'Mr. Dawud' },
      { id: 'tt_13', day: 'thursday', startTime: '10:00', endTime: '11:00', title: 'ICT Lab', category: 'modern', gradeOrGroup: 'Grade 9', teacher: 'Mr. Tofik' },

      { id: 'tt_14', day: 'friday', startTime: '06:30', endTime: '08:15', title: 'Surah Al-Kahf & Tajweed Circle', category: 'hifz', gradeOrGroup: 'All Halaqat', teacher: 'Ustad Kemal' },
      { id: 'tt_15', day: 'friday', startTime: '08:45', endTime: '09:45', title: 'Amharic Reading & Writing', category: 'modern', gradeOrGroup: 'Grade 7–8', teacher: 'Ms. Tigist' },
      { id: 'tt_16', day: 'friday', startTime: '10:00', endTime: '11:00', title: 'Mathematics Problem Clinic', category: 'modern', gradeOrGroup: 'Grade 7', teacher: 'Mr. Dawud' },

      { id: 'tt_17', day: 'saturday', startTime: '08:00', endTime: '10:00', title: 'Intensive Hifz Consolidation', category: 'hifz', gradeOrGroup: 'Halaqah As-Salam', teacher: 'Ustada Halima' },
      { id: 'tt_18', day: 'saturday', startTime: '10:30', endTime: '12:00', title: 'Exam Preparation Workshop', category: 'modern', gradeOrGroup: 'Grade 8 & 10', teacher: 'Mr. Ibrahim' },

      { id: 'tt_19', day: 'sunday', startTime: '09:00', endTime: '10:30', title: 'Open Revision & Reading Hall', category: 'hifz', gradeOrGroup: 'All Halaqat', teacher: 'Ustad Rashid' },
    ],
    resources: [
      {
        id: 'res_pdf_math7',
        category: 'textbook',
        title: 'Mathematics Grade 7 — Unit 1: Integers & Equations',
        grade: 7,
        subject: 'mathematics',
        kind: 'pdf',
        fileName: 'Mathematics_Grade7_Unit1.pdf',
        fileSize: mathPdf.size,
        createdAt: threeDaysAgo,
        updatedAt: threeDaysAgo,
      },
      {
        id: 'res_pdf_bio8',
        category: 'textbook',
        title: 'Biology Grade 8 — Unit 2: Cells & Photosynthesis',
        grade: 8,
        subject: 'biology',
        kind: 'pdf',
        fileName: 'Biology_Grade8_Unit2.pdf',
        fileSize: sciencePdf.size,
        createdAt: twoDaysAgo,
        updatedAt: twoDaysAgo,
      },
      {
        id: 'res_sum_oromo6',
        category: 'summary',
        title: 'Afaan Oromoo — Qubeessuu fi Sagalee Dheeraa/Gabaabaa',
        grade: 6,
        subject: 'afaan_oromoo',
        kind: 'text',
        textContent:
          'Qajeelfama Bu’uuraa:\n\n1. Dubbachiiftuuwwan shanan Afaan Oromoo: a, e, i, o, u.\n2. Sagaleen yoo gabaabate dubbachiiftuu tokko qofaan barreeffama (fkn. lafa, mana, laga).\n3. Sagaleen yoo dheerate dubbachiiftuu lamaan barreeffama (fkn. laafaa, maanaa, laagaa).\n4. Dubbifamaan yoo jabaate (jabina) dubbifamaa lama walitti aansuun barreeffama (fkn. hatuu vs hattuu, badaa vs baddaa).\n5. Qubeewwan dachaan (ch, dh, ny, ph, sh) yeroo jabaatan qubee jalqabaa qofatu dachaa’a: fkn. nyaachuu, hodhuu, bishaan.',
        createdAt: yesterday,
        updatedAt: yesterday,
      },
      {
        id: 'res_sum_chem9',
        category: 'summary',
        title: 'Chemistry — Atomic Structure Quick Notes',
        grade: 9,
        subject: 'science_chemistry',
        kind: 'text',
        textContent:
          'Core Atomic Concepts:\n\n• Proton (p+): Positive charge (+1), located in the nucleus, determines the atomic number (Z).\n• Neutron (n0): Neutral charge (0), located in the nucleus; mass number (A) = protons + neutrons.\n• Electron (e-): Negative charge (-1), orbits the nucleus in energy shells (2, 8, 8 rule for the first 18 elements).\n• Isotopes: Atoms of the same element with the same number of protons but different numbers of neutrons (e.g., Carbon-12 and Carbon-14).',
        createdAt: yesterday,
        updatedAt: yesterday,
      },
      {
        id: 'res_qa_math7',
        category: 'question',
        title: 'Linear Equations — Practice Set & Answer Key',
        grade: 7,
        subject: 'mathematics',
        kind: 'qa',
        questions: [
          {
            id: 'q_1',
            question: 'Solve for x: 3x + 9 = 30',
            answer: 'Subtract 9 from both sides: 3x = 21. Divide by 3: x = 7.',
          },
          {
            id: 'q_2',
            question: 'Evaluate: (-12) + 7 - (-5)',
            answer: '(-12) + 7 = -5, then -5 - (-5) = -5 + 5 = 0.',
          },
          {
            id: 'q_3',
            question: 'A rectangle has a perimeter of 36 cm and a width of 7 cm. What is its length?',
            answer: '2(L + 7) = 36 → L + 7 = 18 → L = 11 cm.',
          },
          {
            id: 'q_4',
            question: 'Multiply: (-6) × (-8) ÷ 4',
            answer: '(-6) × (-8) = 48, then 48 ÷ 4 = 12.',
          },
        ],
        createdAt: today,
        updatedAt: today,
      },
      {
        id: 'res_pdf_eng6_ws',
        category: 'question',
        title: 'English Grade 6 — Tenses Worksheet (PDF)',
        grade: 6,
        subject: 'english',
        kind: 'pdf',
        fileName: 'English_Grade6_Tenses_Worksheet.pdf',
        fileSize: worksheetPdf.size,
        createdAt: today,
        updatedAt: today,
      },
      ...createImlaCurriculumResources(today),
    ],
  };

  return {
    state,
    pdfBlobs: {
      res_pdf_math7: mathPdf,
      res_pdf_bio8: sciencePdf,
      res_pdf_eng6_ws: worksheetPdf,
    },
  };
}
