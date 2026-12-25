import type { BilingualQuizDataset } from './bilingualGuides';

// Grade 10 Chemistry, Unit 2: Solutions (20-question bilingual MCQ quiz from user attachment)
export const CHEM_G10_UNIT2_QUIZ: BilingualQuizDataset = {
  app_name: 'Mizan App',
  curriculum: 'Ethiopian New Curriculum',
  subject: 'Chemistry',
  grade: 10,
  unit: {
    number: 2,
    title: {
      en: 'Solutions',
      om: 'Bulbuloota',
    },
  },
  total_questions: 20,
  questions: [
    {
      id: 'chem_g10_u2_q01',
      section: '2.1',
      difficulty: 'easy',
      question: {
        en: 'Which property best distinguishes a colloid from a true solution?',
        om: 'Amalli kamtu colloid bulbuloo dhugaa (true solution) irraa sirriitti adda baasa?',
      },
      options: {
        A: {
          en: 'Colloids settle out completely upon standing',
          om: 'Colloids yeroo turan guutummaatti jala ciisu',
        },
        B: {
          en: 'Colloids scatter a beam of visible light (Tyndall effect)',
          om: "Colloids xiyya ifaa mul'atu bittinneessu (Tyndall effect)",
        },
        C: {
          en: 'Colloids have particle sizes smaller than 1 nm',
          om: 'Colloids hanga suudoo 1 nm gadi qabu',
        },
        D: {
          en: 'Colloids can be separated using ordinary filter paper',
          om: 'Colloids waraqaa calaltuu idileetiin gargar bahu',
        },
      },
      correct_answer: 'B',
      explanation: {
        en: 'Colloid particles (1–1000 nm) are large enough to scatter light (the Tyndall effect), whereas true solutions (< 1 nm) allow light to pass through without scattering.',
        om: "Suudoowwan colloid (1–1000 nm) ifa bittinneessuuf (Tyndall effect) gahaa yoo ta'an, bulbuloonni dhugaan (< 1 nm) garuu ifa hin bittinneessan.",
      },
    },
    {
      id: 'chem_g10_u2_q02',
      section: '2.1',
      difficulty: 'easy',
      question: {
        en: 'Which of the following is an example of a solid-in-solid homogeneous solution?',
        om: 'Kanneen armaan gadii keessaa kamtu fakkeenya bulbuloo wal-fakkaataa jabaa-jabaa keessaa (solid-in-solid) ti?',
      },
      options: {
        A: {
          en: 'Muddy water',
          om: 'Bishaan dhoqqee',
        },
        B: {
          en: 'Milk',
          om: 'Aannan',
        },
        C: {
          en: 'Brass alloy (copper and zinc)',
          om: 'Makaa sibiilaa naasii/brass (koopparii fi ziinkii)',
        },
        D: {
          en: 'Fog',
          om: 'Hurrii',
        },
      },
      correct_answer: 'C',
      explanation: {
        en: 'Brass is a uniform solid solution (alloy) formed by dissolving zinc in copper.',
        om: 'Brass (naasiin) bulbuloo jabaa wal-fakkaataa kan ziinkii koopparii keessatti bulbuluun uumamuudha.',
      },
    },
    {
      id: 'chem_g10_u2_q03',
      section: '2.2',
      difficulty: 'medium',
      question: {
        en: 'Why does potassium chloride (KCl) dissolve readily in water (H2O) rather than in carbon tetrachloride (CCl4)?',
        om: 'Pootaasiyam kilooraayidiin (KCl) maaliif kaarboon teetiraakilooraayidii (CCl4) caalaa bishaan (H2O) keessatti salphaatti bulbulama?',
      },
      options: {
        A: {
          en: 'CCl4 forms strong hydrogen bonds with KCl',
          om: 'CCl4 hidhoo haayidiroojiinii jabaa KCl waliin uuma',
        },
        B: {
          en: 'Polar water molecules form strong ion-dipole attractions with K+ and Cl- ions',
          om: "Moleekuloonni bishaanii poolaarii ta'an humna ion-dipole jabaa ayoonota K+ fi Cl- waliin uumu",
        },
        C: {
          en: 'KCl is a nonpolar covalent compound',
          om: 'KCl kompaawundii koovaalentii poolaarii hin taaneedha',
        },
        D: {
          en: 'Dissolution of KCl in CCl4 is highly exothermic',
          om: "Bulbulamuun KCl CCl4 keessatti ho'a guddaa baasa",
        },
      },
      correct_answer: 'B',
      explanation: {
        en: "According to the 'Like Dissolves Like' rule, ionic KCl dissolves in polar water due to strong ion-dipole attractions that overcome lattice energy.",
        om: "Akka seera 'Wal-fakkaataan wal-fakkaataa bulbulsa' jedhutti, KCl ayoonikii waan ta'eef bishaan poolaarii keessatti humna ion-dipole jabaatiin bulbulama.",
      },
    },
    {
      id: 'chem_g10_u2_q04',
      section: '2.2',
      difficulty: 'medium',
      question: {
        en: 'When ammonium nitrate (NH4NO3) dissolves in water, the container feels cold because:',
        om: 'Amooniyam naayitireetiin (NH4NO3) yeroo bishaan keessatti bulbulamu, meeshaan itti bulbulame maaliif qorra?',
      },
      options: {
        A: {
          en: 'The dissolution process is endothermic (ΔH_soln > 0)',
          om: "Adeemsi bulbulamuu ho'a xuuxaa (endothermic, ΔH_soln > 0) waan ta'eef",
        },
        B: {
          en: 'The dissolution process is exothermic (ΔH_soln < 0)',
          om: "Adeemsi bulbulamuu ho'a baasaa (exothermic, ΔH_soln < 0) waan ta'eef",
        },
        C: {
          en: 'No energy is absorbed or released',
          om: "Anniisaan ho'aa hin xuuxamu hin bahus",
        },
        D: {
          en: 'Hydrogen bonding is completely absent',
          om: 'Hidhoon haayidiroojiinii guutummaatti hin jiru',
        },
      },
      correct_answer: 'A',
      explanation: {
        en: 'More heat is absorbed to break solute-solute and solvent-solvent bonds than is released during hydration, making ΔH_soln > 0 (endothermic).',
        om: "Hidhoo caccabsuuf ho'i xuuxamu isa yeroo walitti makamuu bahu waan caaluuf, adeemsichi endothermic (ΔH_soln > 0) ta'a.",
      },
    },
    {
      id: 'chem_g10_u2_q05',
      section: '2.3',
      difficulty: 'easy',
      question: {
        en: 'In a saturated solution at dynamic equilibrium, which statement is true?',
        om: 'Bulbuloo quufaa (saturated solution) wal-madaalinsa irra jiru keessatti himni kamtu dhugaadha?',
      },
      options: {
        A: {
          en: 'Dissolution stops completely',
          om: 'Bulbulamuun guutummaatti ni dhaabbata',
        },
        B: {
          en: 'The rate of dissolution equals the rate of crystallization',
          om: "Saffisni bulbulamuu fi saffisni kiristaalaa'uu wal-qixa",
        },
        C: {
          en: 'More solute can still dissolve without heating',
          om: "Osoo hin ho'isin wanti bulbulamu dabalataan ni bulbulama",
        },
        D: {
          en: 'Crystallization occurs faster than dissolution',
          om: "Kiristaalaa'uun bulbulamuu caalaa saffisa",
        },
      },
      correct_answer: 'B',
      explanation: {
        en: 'Dynamic equilibrium in a saturated solution occurs when the forward rate of dissolving equals the reverse rate of crystallizing.',
        om: "Wal-madaalinsi bulbuloo quufaa keessatti kan uumamu yeroo saffisni bulbulamuu fi saffisni kiristaalaa'uu wal-qixa ta'anidha.",
      },
    },
    {
      id: 'chem_g10_u2_q06',
      section: '2.3',
      difficulty: 'medium',
      question: {
        en: "The solubility of a gas in water is 0.020 M at a partial pressure of 1.0 atm. According to Henry's Law, what is its solubility at 3.5 atm at the same temperature?",
        om: "Bulbulamummaan gaasii tokkoo bishaan keessatti dhiibbaa 1.0 atm irratti 0.020 M dha. Akka Seera Henry tti, ho'a wal-fakkaataa irratti dhiibbaa 3.5 atm irratti bulbulamummaan isaa meeqa ta'a?",
      },
      options: {
        A: {
          en: '0.0057 M',
          om: '0.0057 M',
        },
        B: {
          en: '0.035 M',
          om: '0.035 M',
        },
        C: {
          en: '0.070 M',
          om: '0.070 M',
        },
        D: {
          en: '0.20 M',
          om: '0.20 M',
        },
      },
      correct_answer: 'C',
      explanation: {
        en: "Using Henry's Law: C2 = (C1 * P2) / P1 = (0.020 M * 3.5 atm) / 1.0 atm = 0.070 M (atm cancels out).",
        om: 'Seera Henry fayyadamuun: C2 = (C1 * P2) / P1 = (0.020 M * 3.5 atm) / 1.0 atm = 0.070 M (atm wal haqa).',
      },
    },
    {
      id: 'chem_g10_u2_q07',
      section: '2.4',
      difficulty: 'easy',
      question: {
        en: 'What is the mass percentage (% w/w) of a solution made by dissolving 25 g of NaCl in 175 g of water?',
        om: "NaCl giraama 25 bishaan giraama 175 keessatti bulbuluun bulbuloo qophaa'eef dhibbeentaan hangaa (% w/w) meeqa?",
      },
      options: {
        A: {
          en: '12.5%',
          om: '12.5%',
        },
        B: {
          en: '14.3%',
          om: '14.3%',
        },
        C: {
          en: '25.0%',
          om: '25.0%',
        },
        D: {
          en: '87.5%',
          om: '87.5%',
        },
      },
      correct_answer: 'A',
      explanation: {
        en: 'Total mass of solution = 25 g + 175 g = 200 g. % w/w = (25 g / 200 g) * 100 = 12.5%.',
        om: 'Hanga waliigalaa bulbuloo = 25 g + 175 g = 200 g. % w/w = (25 g / 200 g) * 100 = 12.5%.',
      },
    },
    {
      id: 'chem_g10_u2_q08',
      section: '2.4',
      difficulty: 'medium',
      question: {
        en: 'A 500 g sample of drinking water contains 1.5 mg of fluoride ions (F-). What is the fluoride concentration in ppm?',
        om: 'Saamuda bishaan dhugaatii giraama 500 keessa ayooniin filooraayidii (F-) 1.5 mg jira. Cunqoon filooraayidii ppm dhaan meeqa?',
      },
      options: {
        A: {
          en: '0.3 ppm',
          om: '0.3 ppm',
        },
        B: {
          en: '3.0 ppm',
          om: '3.0 ppm',
        },
        C: {
          en: '30 ppm',
          om: '30 ppm',
        },
        D: {
          en: '300 ppm',
          om: '300 ppm',
        },
      },
      correct_answer: 'B',
      explanation: {
        en: 'Convert 500 g to kg: 500 g = 0.5 kg. Since 1 ppm = 1 mg/kg, ppm = 1.5 mg / 0.5 kg = 3.0 ppm.',
        om: "500 g gara kg jijjiiri: 500 g = 0.5 kg. Sababa 1 ppm = 1 mg/kg ta'eef, ppm = 1.5 mg / 0.5 kg = 3.0 ppm.",
      },
    },
    {
      id: 'chem_g10_u2_q09',
      section: '2.4',
      difficulty: 'medium',
      question: {
        en: 'A solution contains 2.0 mol of ethanol and 8.0 mol of water. What is the mole fraction of ethanol?',
        om: "Bulbuloon tokko itaanoolii 2.0 mol fi bishaan 8.0 mol qaba. Hir'inni moolii (mole fraction) itaanoolii meeqa?",
      },
      options: {
        A: {
          en: '0.20',
          om: '0.20',
        },
        B: {
          en: '0.25',
          om: '0.25',
        },
        C: {
          en: '0.80',
          om: '0.80',
        },
        D: {
          en: '2.00',
          om: '2.00',
        },
      },
      correct_answer: 'A',
      explanation: {
        en: 'Total moles = 2.0 mol + 8.0 mol = 10.0 mol. X_ethanol = 2.0 mol / 10.0 mol = 0.20 (dimensionless).',
        om: "Ida'ama moolii = 2.0 mol + 8.0 mol = 10.0 mol. X_ethanol = 2.0 mol / 10.0 mol = 0.20 (safartuu hin qabu).",
      },
    },
    {
      id: 'chem_g10_u2_q10',
      section: '2.4',
      difficulty: 'medium',
      question: {
        en: 'What is the Molarity (M) of a 250 mL solution containing 10.0 g of NaOH? (Molar mass of NaOH = 40 g/mol)',
        om: 'Bulbuloo 250 mL kan NaOH giraama 10.0 qabuuf Molarity (M) isaa meeqa? (Molar mass NaOH = 40 g/mol)',
      },
      options: {
        A: {
          en: '0.25 M',
          om: '0.25 M',
        },
        B: {
          en: '0.50 M',
          om: '0.50 M',
        },
        C: {
          en: '1.00 M',
          om: '1.00 M',
        },
        D: {
          en: '4.00 M',
          om: '4.00 M',
        },
      },
      correct_answer: 'C',
      explanation: {
        en: 'V = 250 mL = 0.25 L. M = m / (MM * V) = 10.0 g / (40 g/mol * 0.25 L) = 10.0 / 10.0 = 1.00 mol/L (1.00 M).',
        om: 'V = 250 mL = 0.25 L. M = m / (MM * V) = 10.0 g / (40 g/mol * 0.25 L) = 10.0 / 10.0 = 1.00 mol/L (1.00 M).',
      },
    },
    {
      id: 'chem_g10_u2_q11',
      section: '2.4',
      difficulty: 'medium',
      question: {
        en: 'Which concentration unit remains completely unchanged when a solution is heated from 20°C to 80°C?',
        om: "Bulbuloon tokko 20°C irraa gara 80°C yeroo ho'ifamu, safartuun cunqoo kamtu gonkumaa hin jijjiiramne?",
      },
      options: {
        A: {
          en: 'Molarity (M)',
          om: 'Molarity (M)',
        },
        B: {
          en: 'Normality (N)',
          om: 'Normality (N)',
        },
        C: {
          en: 'Molality (m)',
          om: 'Molality (m)',
        },
        D: {
          en: 'Mass-volume percentage (% w/v)',
          om: 'Dhibbeentaa hangaa-qabee (% w/v)',
        },
      },
      correct_answer: 'C',
      explanation: {
        en: 'Molality (mol/kg solvent) depends only on mass, which does not change with temperature, whereas volume-based units (M, N, % w/v) change as liquid expands.',
        om: "Molality (mol/kg) hanga irratti qofa waan hundaa'uuf ho'aan hin jijjiiramu; safartuuwwan qabee (M, N, % w/v) garuu ni jijjiiramu.",
      },
    },
    {
      id: 'chem_g10_u2_q12',
      section: '2.4',
      difficulty: 'hard',
      question: {
        en: 'What is the Normality (N) of a 0.25 M H3PO4 solution when it is completely neutralized to PO4^3-?',
        om: 'Bulbuloon 0.25 M H3PO4 guutummaatti gara PO4^3- tti yoo wal-qixxaate (neutralized), Normality (N) isaa meeqa?',
      },
      options: {
        A: {
          en: '0.25 N',
          om: '0.25 N',
        },
        B: {
          en: '0.50 N',
          om: '0.50 N',
        },
        C: {
          en: '0.75 N',
          om: '0.75 N',
        },
        D: {
          en: '1.00 N',
          om: '1.00 N',
        },
      },
      correct_answer: 'C',
      explanation: {
        en: 'Complete neutralization of H3PO4 releases 3 H+ ions (z = 3 eq/mol). Using N = M * z: N = 0.25 mol/L * 3 eq/mol = 0.75 eq/L (0.75 N).',
        om: 'H3PO4 guutummaatti yoo walnyaatu ayoonii H+ sadii gadhiisa (z = 3 eq/mol). N = M * z = 0.25 * 3 = 0.75 N.',
      },
    },
    {
      id: 'chem_g10_u2_q13',
      section: '2.4',
      difficulty: 'hard',
      question: {
        en: 'How many grams of Na2CO3 (MM = 106 g/mol) are required to prepare 200 mL of a 0.50 N Na2CO3 solution?',
        om: "Bulbuloo 200 mL kan 0.50 N Na2CO3 ta'e qopheessuuf Na2CO3 (MM = 106 g/mol) giraama meeqa barbaachisa?",
      },
      options: {
        A: {
          en: '2.65 g',
          om: '2.65 g',
        },
        B: {
          en: '5.30 g',
          om: '5.30 g',
        },
        C: {
          en: '10.6 g',
          om: '10.6 g',
        },
        D: {
          en: '21.2 g',
          om: '21.2 g',
        },
      },
      correct_answer: 'B',
      explanation: {
        en: 'For Na2CO3 -> 2Na+ + CO3^2-, z = 2 eq/mol and V = 0.2 L. m = (N * MM * V) / z = (0.50 * 106 * 0.2) / 2 = 5.30 g.',
        om: 'Na2CO3 tiif z = 2 eq/mol fi V = 0.2 L. m = (N * MM * V) / z = (0.50 * 106 * 0.2) / 2 = 5.30 g.',
      },
    },
    {
      id: 'chem_g10_u2_q14',
      section: '2.5',
      difficulty: 'medium',
      question: {
        en: 'What volume of 12.0 M HCl stock solution is needed to prepare 600 mL of 2.0 M HCl?',
        om: "Bulbuloo 600 mL kan 2.0 M HCl ta'e qopheessuuf, bulbuloo furdaa 12.0 M HCl irraa qabee meeqa fudhachuu qabna?",
      },
      options: {
        A: {
          en: '50 mL',
          om: '50 mL',
        },
        B: {
          en: '100 mL',
          om: '100 mL',
        },
        C: {
          en: '200 mL',
          om: '200 mL',
        },
        D: {
          en: '300 mL',
          om: '300 mL',
        },
      },
      correct_answer: 'B',
      explanation: {
        en: 'Using M1V1 = M2V2: V1 = (M2 * V2) / M1 = (2.0 M * 600 mL) / 12.0 M = 100 mL (M cancels out).',
        om: 'M1V1 = M2V2 fayyadamuun: V1 = (2.0 M * 600 mL) / 12.0 M = 100 mL (M wal haqa).',
      },
    },
    {
      id: 'chem_g10_u2_q15',
      section: '2.5',
      difficulty: 'easy',
      question: {
        en: 'When diluting a concentrated strong acid in the laboratory, what is the mandatory safety procedure?',
        om: "Laaboraatoorii keessatti asiidii jabaa furdaa yeroo laaffisnu, tarkaanfiin nageenyaa dirqama ta'e maali?",
      },
      options: {
        A: {
          en: 'Pour water rapidly into the concentrated acid',
          om: 'Bishaan saffisaan gara asiidii furdaatti naquu',
        },
        B: {
          en: 'Add concentrated acid slowly into water while stirring',
          om: 'Asiidii furdaa suuta gara bishaaniitti naqaa sosochoosuu',
        },
        C: {
          en: 'Heat the acid to boiling before adding water',
          om: 'Bishaan osoo itti hin naqin asiidicha danfisuu',
        },
        D: {
          en: 'Mix them inside a sealed, closed container',
          om: 'Meeshaa cufamaa keessatti walitti makuu',
        },
      },
      correct_answer: 'B',
      explanation: {
        en: "Always add acid to water ('Do as you oughta, add acid to water') because dilution is strongly exothermic and water absorbs the heat safely.",
        om: "Yeroo hunda asiidii suuta bishaanitti naqi; sababni isaas adeemsichi ho'a guddaa waan baasuuf bishaan ho'a sana ni xuuxa.",
      },
    },
    {
      id: 'chem_g10_u2_q16',
      section: '2.6',
      difficulty: 'medium',
      question: {
        en: 'In an acid-base titration, 25.0 mL of 0.40 N H2SO4 completely neutralizes 50.0 mL of NaOH. What is the Normality of the NaOH solution?',
        om: "Titration asiidii-beezii keessatti, 25.0 mL kan 0.40 N H2SO4 ta'e 50.0 mL NaOH guutummaatti wal-qixxeessa. Normality NaOH meeqa?",
      },
      options: {
        A: {
          en: '0.10 N',
          om: '0.10 N',
        },
        B: {
          en: '0.20 N',
          om: '0.20 N',
        },
        C: {
          en: '0.40 N',
          om: '0.40 N',
        },
        D: {
          en: '0.80 N',
          om: '0.80 N',
        },
      },
      correct_answer: 'B',
      explanation: {
        en: 'Using N_A * V_A = N_B * V_B: N_B = (0.40 N * 25.0 mL) / 50.0 mL = 0.20 N (mL cancels out).',
        om: 'N_A * V_A = N_B * V_B fayyadamuun: N_B = (0.40 N * 25.0 mL) / 50.0 mL = 0.20 N (mL wal haqa).',
      },
    },
    {
      id: 'chem_g10_u2_q17',
      section: '2.6',
      difficulty: 'hard',
      question: {
        en: 'What volume of 0.20 M H2SO4 is required to completely neutralize 40.0 mL of 0.30 M NaOH? (Reaction: H2SO4 + 2NaOH -> Na2SO4 + 2H2O)',
        om: "40.0 mL kan 0.30 M NaOH ta'e guutummaatti wal-qixxeessuuf 0.20 M H2SO4 qabee meeqa barbaachisa?",
      },
      options: {
        A: {
          en: '15.0 mL',
          om: '15.0 mL',
        },
        B: {
          en: '30.0 mL',
          om: '30.0 mL',
        },
        C: {
          en: '60.0 mL',
          om: '60.0 mL',
        },
        D: {
          en: '120.0 mL',
          om: '120.0 mL',
        },
      },
      correct_answer: 'B',
      explanation: {
        en: 'Using (M_A * V_A)/a = (M_B * V_B)/b with a = 1 and b = 2: V_A = (0.30 M * 40.0 mL * 1) / (0.20 M * 2) = 12.0 / 0.40 = 30.0 mL.',
        om: '(M_A * V_A)/a = (M_B * V_B)/b (a = 1, b = 2) fayyadamuun: V_A = (0.30 * 40.0 * 1) / (0.20 * 2) = 30.0 mL.',
      },
    },
    {
      id: 'chem_g10_u2_q18',
      section: '2.7',
      difficulty: 'easy',
      question: {
        en: 'What are spectator ions in a chemical reaction occurring in aqueous solution?',
        om: "Walnyaatinsa keemikaalaa bulbuloo bishaanii keessatti gaggeeffamu keessatti 'spectator ions' jechuun maali?",
      },
      options: {
        A: {
          en: 'Ions that combine to form an insoluble solid precipitate',
          om: 'Ayoonota walitti makamuun jabaa hin bulbulamne (precipitate) uuman',
        },
        B: {
          en: 'Ions that remain unchanged in aqueous form on both sides of the equation',
          om: 'Ayoonota gama lamaan himaa irratti osoo hin jijjiiramin bishaan keessa turan',
        },
        C: {
          en: 'Ions that react to form water molecules',
          om: 'Ayoonota walnyaachuun moleekulii bishaanii uuman',
        },
        D: {
          en: 'Gaseous products that escape from the solution',
          om: 'Oomishaalee gaasii bulbuloo keessaa bahan',
        },
      },
      correct_answer: 'B',
      explanation: {
        en: 'Spectator ions appear identically on both the reactant and product sides of a complete ionic equation and are canceled out to write the net ionic equation.',
        om: 'Spectator ions gama lamaan himaa irratti bifa wal-fakkaatuun waan argamaniif wal haquun hima net ionic barreessina.',
      },
    },
    {
      id: 'chem_g10_u2_q19',
      section: '2.7',
      difficulty: 'medium',
      question: {
        en: 'What is the net ionic equation for the reaction between aqueous silver nitrate, AgNO3(aq), and aqueous sodium chloride, NaCl(aq)?',
        om: 'Walnyaatinsa AgNO3(aq) fi NaCl(aq) gidduutti gaggeeffamuuf himni net ionic sirriin kami?',
      },
      options: {
        A: {
          en: 'Na+(aq) + NO3-(aq) -> NaNO3(aq)',
          om: 'Na+(aq) + NO3-(aq) -> NaNO3(aq)',
        },
        B: {
          en: 'Ag+(aq) + Cl-(aq) -> AgCl(s)',
          om: 'Ag+(aq) + Cl-(aq) -> AgCl(s)',
        },
        C: {
          en: 'AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)',
          om: 'AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)',
        },
        D: {
          en: 'Ag+(aq) + Na+(aq) -> AgNa(s)',
          om: 'Ag+(aq) + Na+(aq) -> AgNa(s)',
        },
      },
      correct_answer: 'B',
      explanation: {
        en: 'Na+(aq) and NO3-(aq) are spectator ions and cancel out, leaving Ag+(aq) + Cl-(aq) -> AgCl(s).',
        om: "Na+(aq) fi NO3-(aq) spectator ions waan ta'aniif wal haqu; kan hafu Ag+(aq) + Cl-(aq) -> AgCl(s) qofa.",
      },
    },
    {
      id: 'chem_g10_u2_q20',
      section: '2.7',
      difficulty: 'medium',
      question: {
        en: 'Which net ionic equation represents the neutralization of any strong monoprotic acid with a strong soluble base in water?',
        om: "Himni net ionic kamtu wal-qixxaachuu (neutralization) asiidii jabaa fi beezii jabaa bishaan keessaa bakka bu'a?",
      },
      options: {
        A: {
          en: 'H+(aq) + OH-(aq) -> H2O(l)',
          om: 'H+(aq) + OH-(aq) -> H2O(l)',
        },
        B: {
          en: '2H+(aq) + O^2-(aq) -> H2O(l)',
          om: '2H+(aq) + O^2-(aq) -> H2O(l)',
        },
        C: {
          en: 'Na+(aq) + Cl-(aq) -> NaCl(aq)',
          om: 'Na+(aq) + Cl-(aq) -> NaCl(aq)',
        },
        D: {
          en: 'H2(g) + OH-(aq) -> H2O(l)',
          om: 'H2(g) + OH-(aq) -> H2O(l)',
        },
      },
      correct_answer: 'A',
      explanation: {
        en: 'Canceling the cation from the base and the anion from the acid leaves H+(aq) + OH-(aq) -> H2O(l) for every strong acid–strong base reaction.',
        om: 'Ayoonota beezii fi asiidii irraa dhufan yeroo haqnu, walnyaatinsa asiidii jabaa fi beezii jabaa hundaaf H+(aq) + OH-(aq) -> H2O(l) hafa.',
      },
    },
  ],
};

export const BILINGUAL_QUIZ_DATASETS: BilingualQuizDataset[] = [
  CHEM_G10_UNIT2_QUIZ,
];
