export interface BilingualText {
  en: string;
  om: string;
}

export interface GuideSectionCovered {
  section: string;
  title: BilingualText;
}

export interface GuideConcept {
  id: string;
  section?: string;
  symbol: string;
  name: BilingualText;
  definition: BilingualText;
  formula: string;
  applications: BilingualText[];
}

export interface GuideSymbolKey {
  symbol: string;
  name: string;
  unit: string;
  description: BilingualText;
}

export interface GuideDerivationStep {
  step_number: number;
  explanation: BilingualText;
  equation: string;
}

export interface GuideDerivation {
  id: string;
  section?: string;
  title: BilingualText;
  steps: GuideDerivationStep[];
}

export interface GuideUnitCancellation {
  id: string;
  section?: string;
  title: string;
  explanation: BilingualText;
  equation: string;
  resulting_unit: string;
}

export interface BilingualStudyGuide {
  app_name: string;
  curriculum: string;
  subject: string;
  grade: number;
  unit: {
    number: number;
    title: BilingualText;
  };
  sections_covered: GuideSectionCovered[];
  concepts: GuideConcept[];
  symbol_key: GuideSymbolKey[];
  formula_derivations: GuideDerivation[];
  unit_cancellations: GuideUnitCancellation[];
}

export interface WorkedExampleStep {
  step: number;
  explanation: BilingualText;
  equation: string;
}

export interface WorkedExample {
  id: string;
  example_number: string;
  section: string;
  topic: BilingualText;
  problem: BilingualText;
  given: string[];
  formula: string;
  steps_with_unit_cancellation: WorkedExampleStep[];
  final_answer: string;
}

export interface WorkedExamplesDataset {
  app_name: string;
  curriculum: string;
  subject: string;
  grade: number;
  unit: {
    number: number;
    title: BilingualText;
  };
  examples_range: string;
  examples: WorkedExample[];
}

export type QuizOptionKey = 'A' | 'B' | 'C' | 'D';

export interface BilingualQuizQuestion {
  id: string;
  section: string;
  difficulty: 'easy' | 'medium' | 'hard' | string;
  question: BilingualText;
  options: Record<QuizOptionKey, BilingualText>;
  correct_answer: QuizOptionKey;
  explanation: BilingualText;
}

export interface BilingualQuizDataset {
  app_name: string;
  curriculum: string;
  subject: string;
  grade: number;
  unit: {
    number: number;
    title: BilingualText;
  };
  total_questions: number;
  questions: BilingualQuizQuestion[];
}

// Grade 10 Chemistry, Unit 2: Solutions (Complete Master Module from user attachment)
export const CHEM_G10_UNIT2_GUIDE: BilingualStudyGuide = {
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
  sections_covered: [
    {
      section: '2.1',
      title: {
        en: 'Heterogeneous and Homogeneous Mixtures',
        om: 'Makaalee Wal-hin-fakkaanne fi Wal-fakkaatan',
      },
    },
    {
      section: '2.2',
      title: {
        en: 'The Solution Process',
        om: 'Adeemsa Bulbulamuu',
      },
    },
    {
      section: '2.3',
      title: {
        en: 'Solubility as an Equilibrium Process',
        om: 'Bulbulamummaa Akka Adeemsa Wal-madaalinsaatti',
      },
    },
    {
      section: '2.4',
      title: {
        en: 'Ways of Expressing Concentration of Solution',
        om: 'Karaalee Cunqoo Bulbuloo Itti Ibsan',
      },
    },
    {
      section: '2.5',
      title: {
        en: 'Preparation of Solutions',
        om: 'Qophii Bulbulootaa',
      },
    },
    {
      section: '2.6',
      title: {
        en: 'Solution Stoichiometry',
        om: 'Istookiyomeetirii Bulbulootaa',
      },
    },
    {
      section: '2.7',
      title: {
        en: 'Describing Reactions in Solution',
        om: 'Walnyaatinsa Bulbuloo Keessaa Ibsuu',
      },
    },
  ],
  concepts: [
    {
      id: 'sec_2_1_mixtures',
      section: '2.1',
      symbol: 'Homogeneous / Heterogeneous',
      name: {
        en: 'Mixtures, Suspensions, Colloids & True Solutions',
        om: 'Makaalee, Suspensions, Colloids fi Bulbuloota Dhugaa',
      },
      definition: {
        en: 'A mixture combines two or more substances physically. Heterogeneous mixtures (suspensions > 1000 nm and colloids 1–1000 nm, showing the Tyndall effect) have non-uniform composition, while true solutions (< 1 nm) are uniform homogeneous mixtures of solute and solvent.',
        om: 'Makaan wantoota lama ykn isaa ol qaamaan walitti makuudha. Makaaleen wal-hin-fakkaanne (suspensions fi colloids kan Tyndall effect agarsiisan) qabiyyee wal-fakkaataa hin qaban; bulbuloonni dhugaan garuu makaa wal-fakkaataa (homogeneous) wanta bulbulamee fi bulbulaa ti.',
      },
      formula: '\\text{Solution} = \\text{Solute} + \\text{Solvent}',
      applications: [
        {
          en: 'Used to distinguish clear true solutions (salt water, air, brass alloy) from colloids (milk, fog, blood) and suspensions (muddy water).',
          om: 'Bulbuloota qulqulluu (bishaan ashaboo, qilleensa) colloids (aannan, hurrii, dhiiga) fi suspensions (bishaan dhoqqee) irraa adda baasuuf gargaara.',
        },
      ],
    },
    {
      id: 'sec_2_2_solution_process',
      section: '2.2',
      symbol: 'ΔH_soln',
      name: {
        en: 'The Solution Process & Heat of Solution (ΔH_soln)',
        om: "Adeemsa Bulbulamuu fi Ho'a Bulbuloo (ΔH_soln)",
      },
      definition: {
        en: "Dissolution involves breaking solute-solute and solvent-solvent attractions (endothermic) and forming new solute-solvent attractions (exothermic) governed by the 'Like Dissolves Like' rule.",
        om: "Bulbulamuun humnoota suudoowwan wanta bulbulamee fi bulbulaa gargar baasuu (endothermic) fi humnoota haaraa gidduu isaaniitti uumuu (exothermic) kan seera 'Wal-fakkaataan wal-fakkaataa bulbulsa' jedhu hordofuudha.",
      },
      formula: '\\Delta H_{\\text{soln}} = \\Delta H_{\\text{solute}} + \\Delta H_{\\text{solvent}} + \\Delta H_{\\text{mix}}',
      applications: [
        {
          en: 'Explains cold packs (NH4NO3, ΔH_soln > 0) and hot packs (CaCl2, ΔH_soln < 0) in first-aid medicine.',
          om: "Gargaarsa jalqabaa keessatti meedikaala qorrisaa (NH4NO3, ΔH_soln > 0) fi ho'isaa (CaCl2, ΔH_soln < 0) qopheessuuf gargaara.",
        },
      ],
    },
    {
      id: 'sec_2_3_solubility_henrys_law',
      section: '2.3',
      symbol: 'C = kP',
      name: {
        en: "Solubility Equilibrium, Temperature & Henry's Law",
        om: "Wal-madaalinsa Bulbulamummaa, Ho'aa fi Seera Henry",
      },
      definition: {
        en: "In a saturated solution, dissolution and crystallization rates are equal. Solid solubility usually rises with temperature, whereas gas solubility decreases with temperature and increases proportionally with partial pressure (Henry's Law).",
        om: "Bulbuloo quufaa (saturated) keessatti saffisni bulbulamuu fi kiristaalaa'uu wal-qixa. Bulbulamummaan gaasii ho'a waliin hir'ata, dhiibbaa waliin garuu ni dabala (Seera Henry).",
      },
      formula: 'C = k \\times P \\quad \\text{or} \\quad \\frac{C_1}{P_1} = \\frac{C_2}{P_2}',
      applications: [
        {
          en: 'Explains CO2 escaping from opened soft drinks and lower dissolved oxygen levels in warm lakes (thermal pollution).',
          om: "Dhugaatii lallaafaa yeroo banan gaasiin CO2 maaliif akka bahuu fi bishaan ho'aa keessatti oksijiiniin maaliif akka hir'isu ibsa.",
        },
      ],
    },
    {
      id: 'sec_2_4_percentage_ppm_ppb',
      section: '2.4',
      symbol: '% / ppm / ppb',
      name: {
        en: 'Percentage Composition (% w/w, % v/v, % w/v), ppm & ppb',
        om: 'Dhibbeentaa Qabiyyee (% w/w, % v/v, % w/v), ppm fi ppb',
      },
      definition: {
        en: 'Expresses solute per 100 parts of solution (% w/w, % v/v, % w/v) or per million (10^6, ppm) and billion (10^9, ppb) parts for trace amounts.',
        om: 'Hamma wanta bulbulamee bulbuloo 100 keessatti (% w/w, % v/v, % w/v) ykn miliyoona 10^6 (ppm) fi biliyoona 10^9 (ppb) keessatti ibsa.',
      },
      formula: '\\% \\text{ w/w} = \\frac{m_{\\text{solute}}}{m_{\\text{solution}}} \\times 100, \\quad \\text{ppm} = \\frac{m_{\\text{solute}}}{m_{\\text{solution}}} \\times 10^6',
      applications: [
        {
          en: 'Used on pharmacy labels (0.9% w/v saline, 70% v/v alcohol) and water quality reports (fluoride/lead in ppm or ppb).',
          om: 'Qorichoota faarmaasii (0.9% w/v saline) fi qulqullina bishaan dhugaatii (filooraayidii ppm/ppb tiin) safaruuf oola.',
        },
      ],
    },
    {
      id: 'sec_2_4_mole_fraction',
      section: '2.4',
      symbol: 'X',
      name: {
        en: 'Mole Fraction (X)',
        om: "Hir'ina Moolii / Mole Fraction (X)",
      },
      definition: {
        en: 'Mole fraction (X) is the ratio of moles of one component to the total moles of all components in the solution.',
        om: "Mole fraction (X) jechuun reeshoo lakkoofsa moolii qaama tokkoo gara ida'ama moolii qaamolee bulbuloo keessa jiran hundaati.",
      },
      formula: 'X_A = \\frac{n_A}{n_A + n_B} \\quad (X_A + X_B = 1)',
      applications: [
        {
          en: 'Temperature-independent unit used in gas mixtures and vapor pressure lowering calculations.',
          om: "Ho'a irratti waan hin hundoofneef, makaa gaasotaa fi dhiibbaa hurkaa shallaguuf gargaara.",
        },
      ],
    },
    {
      id: 'sec_2_4_molarity_molality_normality',
      section: '2.4',
      symbol: 'M / m / N',
      name: {
        en: 'Molarity (M), Molality (m) & Normality (N)',
        om: 'Molarity (M), Molality (m) fi Normality (N)',
      },
      definition: {
        en: 'Molarity (M) = moles solute per L solution; Molality (m) = moles solute per kg solvent; Normality (N) = gram equivalents solute per L solution.',
        om: 'Molarity (M) = moolii/L bulbuloo; Molality (m) = moolii/kg bulbulaa; Normality (N) = gram equivalents/L bulbuloo.',
      },
      formula: 'M = \\frac{m}{MM \\times V}, \\quad m_{\\text{molality}} = \\frac{m}{MM \\times W_{\\text{solvent}}}, \\quad N = \\frac{m \\times z}{MM \\times V}',
      applications: [
        {
          en: 'Molarity is used for general lab work, Molality for freezing/boiling point shifts, and Normality for acid-base titrations.',
          om: 'Molarity hojii laaboraatooriif, Molality qabxii danfinaa/qorraaf, Normality immoo titration asiidii-beezii keessatti oola.',
        },
      ],
    },
    {
      id: 'sec_2_5_preparation_dilution',
      section: '2.5',
      symbol: 'M1V1 = M2V2',
      name: {
        en: 'Preparation of Solutions & Dilution',
        om: 'Qophii Bulbulootaa fi Laaffisuu (Dilution)',
      },
      definition: {
        en: 'Solutions are prepared from solid solutes in volumetric flasks or by diluting concentrated stock solutions while keeping solute moles constant.',
        om: "Bulbuloonni wanta jabaa madaaluun bishaan keessatti bulbuluun ykn bulbuloo furdaa laaffisuun (moolii dhaabbataa eeguun) qophaa'u.",
      },
      formula: 'M_1V_1 = M_2V_2 \\quad \\text{or} \\quad N_1V_1 = N_2V_2',
      applications: [
        {
          en: 'Lab safety rule: Always add concentrated acid slowly to water (Acid into Water), never water into concentrated acid.',
          om: 'Seera nageenyaa: Yeroo hunda asiidii suuta bishaanitti naqi malee bishaan asiidiitti hin naqin.',
        },
      ],
    },
    {
      id: 'sec_2_6_solution_stoichiometry',
      section: '2.6',
      symbol: 'N_A V_A = N_B V_B',
      name: {
        en: 'Solution Stoichiometry & Acid-Base Titration',
        om: 'Istookiyomeetirii Bulbulootaa fi Titration Asiidii-Beezii',
      },
      definition: {
        en: 'Combines balanced chemical equations with Molarity/Normality and volumes to calculate unknown concentrations or precipitate masses at the equivalence point.',
        om: 'Hima keemikaalaa madaalamee fi cunqoo bulbuloo (Molarity/Normality) walitti fiduun cunqoo hin beekamne ykn hanga gadi ciisu (precipitate) shallaguudha.',
      },
      formula: '\\frac{M_A V_A}{a} = \\frac{M_B V_B}{b} \\quad \\text{and} \\quad N_A V_A = N_B V_B',
      applications: [
        {
          en: 'Used in quality control labs to measure acid content in vinegar/juices and water hardness.',
          om: 'Hamma asiidii dhangaggaa (vinegar) fi jabaatina bishaanii safaruuf gargaara.',
        },
      ],
    },
    {
      id: 'sec_2_7_ionic_equations',
      section: '2.7',
      symbol: 'Net Ionic',
      name: {
        en: 'Molecular, Complete Ionic & Net Ionic Equations',
        om: 'Hima Moleekulaarii, Ayoonikii Guutuu fi Ayoonikii Qulqulluu (Net Ionic)',
      },
      definition: {
        en: 'Molecular equations show intact formulas; complete ionic equations dissociate strong aqueous electrolytes into ions; net ionic equations cancel spectator ions to show only the species forming a precipitate, gas, or weak electrolyte (like H2O).',
        om: 'Himni moleekulaarii foormulaa guutuu agarsiisa; ayoonikii guutuun elektiroolaayitii jabaa gara ayoonotaatti gargar baasa; net ionic immoo spectator ions haquun qaamolee walnyaatan qofa agarsiisa.',
      },
      formula: '\\text{H}^+(aq) + \\text{OH}^-(aq) \\rightarrow \\text{H}_2\\text{O}(l)',
      applications: [
        {
          en: 'Reveals that all strong acid-strong base neutralizations share the exact same underlying net ionic reaction.',
          om: "Walnyaatinsi asiidii jabaa fi beezii jabaa hundi bu'uuraan walnyaatinsa net ionic tokko akka qaban agarsiisa.",
        },
      ],
    },
  ],
  symbol_key: [
    {
      symbol: 'ΔH_soln',
      name: 'Enthalpy of solution',
      unit: 'kJ/mol',
      description: {
        en: 'Net heat absorbed or released during dissolution',
        om: "Anniisaa ho'aa yeroo bulbulamuu xuuxamu ykn gad-lakkifamu",
      },
    },
    {
      symbol: 'C',
      name: 'Gas solubility',
      unit: 'mol/L (M)',
      description: {
        en: 'Concentration of dissolved gas in liquid',
        om: "Cunqoo gaasii dhangala'aa keessatti bulbulamee",
      },
    },
    {
      symbol: 'k',
      name: "Henry's law constant",
      unit: 'mol/(L·atm)',
      description: {
        en: 'Constant specific to gas-solvent pair at fixed T',
        om: "Dhaabbataa gaasii fi bulbulaa irratti hundaa'u",
      },
    },
    {
      symbol: 'P',
      name: 'Partial pressure',
      unit: 'atm',
      description: {
        en: 'Partial pressure of gas above solution',
        om: 'Dhiibbaa gaasii bulbuloo gubbaa jiru',
      },
    },
    {
      symbol: 'ppm / ppb',
      name: 'Parts per million / billion',
      unit: 'mg/L or ug/L',
      description: {
        en: 'Solute parts per 10^6 or 10^9 solution parts',
        om: 'Kutaa wanta bulbulamee bulbuloo 10^6 ykn 10^9 keessatti',
      },
    },
    {
      symbol: 'X_A',
      name: 'Mole fraction',
      unit: 'unitless',
      description: {
        en: 'Ratio of moles of A to total moles',
        om: 'Reeshoo moolii A gara moolii waliigalaatti',
      },
    },
    {
      symbol: 'M',
      name: 'Molarity',
      unit: 'mol/L (M)',
      description: {
        en: 'Moles of solute per liter of solution',
        om: 'Lakkoofsa moolii liitira tokko keessatti',
      },
    },
    {
      symbol: 'm_molality',
      name: 'Molality',
      unit: 'mol/kg (m)',
      description: {
        en: 'Moles of solute per kilogram of solvent',
        om: 'Lakkoofsa moolii kiiloogiraama bulbulaa tokko keessatti',
      },
    },
    {
      symbol: 'N',
      name: 'Normality',
      unit: 'eq/L (N)',
      description: {
        en: 'Gram equivalents of solute per liter of solution',
        om: 'Lakkoofsa gram equivalents liitira tokko keessatti',
      },
    },
    {
      symbol: 'z',
      name: 'Equivalence factor',
      unit: 'eq/mol',
      description: {
        en: 'Transferable H+, OH-, or total ion charge',
        om: 'Lakkoofsa H+, OH-, ykn chaarjii',
      },
    },
    {
      symbol: '(aq), (s), (l), (g)',
      name: 'Phase symbols',
      unit: 'state',
      description: {
        en: 'Aqueous, solid precipitate, pure liquid, gas',
        om: "Bishaan keessa, jabaa gadi ciisu, dhangala'aa, gaasii",
      },
    },
  ],
  formula_derivations: [
    {
      id: 'derive_henrys_law',
      section: '2.3',
      title: {
        en: "Two-Point Henry's Law Derivation",
        om: 'Foormulaa Seera Henry Haala Lamaaf Baasuu',
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'At constant temperature, k = C/P is constant for two pressures.',
            om: "Ho'a dhaabbataa irratti dhiibbaa lamaaf k = C/P wal-qixa.",
          },
          equation: '\\frac{C_1}{P_1} = \\frac{C_2}{P_2} \\implies C_2 = \\frac{C_1 \\times P_2}{P_1}',
        },
      ],
    },
    {
      id: 'derive_ppm_shortcut',
      section: '2.4',
      title: {
        en: 'Deriving 1 ppm = 1 mg/L for Aqueous Solutions',
        om: 'Bulbuloo Bishaanii Laafaaf 1 ppm = 1 mg/L Baasuu',
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'Convert 1 kg solution to 10^6 mg; the 10^6 factors cancel out.',
            om: '1 kg gara 10^6 mg jijjiiri; lakkoofsonni 10^6 wal haqu.',
          },
          equation: '\\text{ppm} = \\frac{m_{\\text{solute}} \\text{ (mg)}}{m_{\\text{solution}} \\text{ (kg)} \\times \\cancel{10^6}} \\times \\cancel{10^6} = 1 \\frac{\\text{mg}}{\\text{kg}} \\approx 1 \\frac{\\text{mg}}{\\text{L}}',
        },
      ],
    },
    {
      id: 'derive_mole_fraction',
      section: '2.4',
      title: {
        en: 'Proving Sum of Mole Fractions Equals 1',
        om: "Ida'amni Mole Fractions 1 Ta'uu Mirkaneessuu",
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'Combine fractions over common denominator; numerator and denominator cancel to 1.',
            om: 'Hirmaataa waloo irratti walitti qabi; waamamaa fi hirmaataan wal haquun 1 kennu.',
          },
          equation: 'X_A + X_B = \\frac{\\cancel{n_A + n_B}}{\\cancel{n_A + n_B}} = 1 \\implies X_B = 1 - X_A',
        },
      ],
    },
    {
      id: 'derive_normality_mass_molarity',
      section: '2.4',
      title: {
        en: 'Deriving Normality (N), Mass (m) & Molarity Link',
        om: 'Normality (N), Mass (m) fi Walitti Dhufeenya Molarity Baasuu',
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'Substitute eq = (m/MM)*z into N = eq/V, then isolate m by canceling z.',
            om: 'Gatii eq gara N = eq/V galchiitii z wal haquun mass (m) kophaatti baasi.',
          },
          equation: 'N = \\frac{m}{MM \\times V} \\times z \\implies m = \\frac{N \\times MM \\times V}{z} \\quad \\text{and} \\quad N = M \\times z',
        },
      ],
    },
    {
      id: 'derive_dilution',
      section: '2.5',
      title: {
        en: 'Deriving Dilution Law & Water Added',
        om: 'Foormulaa Dilution fi Qabee Bishaan Dabalamee Baasuu',
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'Since solute moles remain constant (n1 = n2), M1V1 = M2V2.',
            om: "Mooliin dhaabbataa (n1 = n2) waan ta'eef M1V1 = M2V2 ta'a.",
          },
          equation: 'M_1V_1 = M_2V_2 \\implies V_2 = \\frac{M_1V_1}{M_2} \\quad \\text{and} \\quad V_{\\text{water}} = V_2 - V_1',
        },
      ],
    },
    {
      id: 'derive_stoichiometry_titration',
      section: '2.6',
      title: {
        en: 'Deriving Solution Stoichiometry & Titration Equations',
        om: 'Foormulaa Istookiyomeetirii fi Titration Baasuu',
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'Substitute n = M*V into mole ratio n_A/a = n_B/b, or equate equivalents eq_A = eq_B.',
            om: 'Gatii n = M*V reeshoo moolii keessa galchi ykn equivalents wal-qixxeessi (eq_A = eq_B).',
          },
          equation: '\\frac{M_A V_A}{a} = \\frac{M_B V_B}{b} \\quad \\text{and} \\quad N_A V_A = N_B V_B',
        },
      ],
    },
    {
      id: 'derive_net_ionic',
      section: '2.7',
      title: {
        en: 'Deriving Net Ionic Equation (Canceling Spectator Ions)',
        om: 'Hima Net Ionic Baasuu (Spectator Ions Haquun)',
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'Split aqueous strong electrolytes into ions and cancel identical spectator ions on both sides.',
            om: 'Elektiroolaayitii jabaa gara ayoonotaatti addaan baasiitii spectator ions gama lamaan jiran wal haqi.',
          },
          equation: '\\text{Pb}^{2+}(aq) + \\cancel{2\\text{NO}_3^-(aq)} + \\cancel{2\\text{K}^+(aq)} + 2\\text{I}^-(aq) \\rightarrow \\text{PbI}_2(s) + \\cancel{2\\text{K}^+(aq)} + \\cancel{2\\text{NO}_3^-(aq)}',
        },
      ],
    },
  ],
  unit_cancellations: [
    {
      id: 'unit_henry',
      section: '2.3',
      title: "Henry's Law Concentration (C)",
      explanation: {
        en: 'atm cancels out, leaving mol/L (M).',
        om: 'atm wal haquudhaan mol/L (M) hafa.',
      },
      equation: 'C = \\left(\\frac{\\text{mol}}{\\text{L} \\cdot \\cancel{\\text{atm}}}\\right) \\times \\cancel{\\text{atm}} = \\mathbf{\\text{mol/L (M)}}',
      resulting_unit: 'mol/L (M)',
    },
    {
      id: 'unit_mole_fraction',
      section: '2.4',
      title: 'Mole Fraction (X)',
      explanation: {
        en: 'mol cancels out on top and bottom, leaving a dimensionless number.',
        om: 'mol gubbaa fi jalaa wal haquudhaan safartuu hin qabu.',
      },
      equation: 'X_A = \\frac{\\cancel{\\text{mol}}}{\\cancel{\\text{mol}}} = \\mathbf{\\text{dimensionless}}',
      resulting_unit: 'unitless',
    },
    {
      id: 'unit_normality_mass',
      section: '2.4',
      title: 'Mass (m) from Normality',
      explanation: {
        en: 'L and eq/mol cancel out completely, leaving grams (g).',
        om: 'L fi eq/mol wal haquudhaan giraama (g) hafa.',
      },
      equation: 'm = \\frac{\\left(\\frac{\\cancel{\\text{eq}}}{\\cancel{\\text{L}}}\\right) \\times \\left(\\frac{\\text{g}}{\\cancel{\\text{mol}}}\\right) \\times \\cancel{\\text{L}}}{\\left(\\frac{\\cancel{\\text{eq}}}{\\cancel{\\text{mol}}}\\right)} = \\mathbf{\\text{g}}',
      resulting_unit: 'g',
    },
    {
      id: 'unit_dilution',
      section: '2.5',
      title: 'Dilution Volume (V2)',
      explanation: {
        en: 'M cancels out, leaving mL (or L).',
        om: 'M wal haquudhaan mL (ykn L) hafa.',
      },
      equation: 'V_2 = \\frac{\\cancel{\\text{M}} \\times \\text{mL}}{\\cancel{\\text{M}}} = \\mathbf{\\text{mL}}',
      resulting_unit: 'mL (or L)',
    },
    {
      id: 'unit_titration',
      section: '2.6',
      title: 'Titration Normality (N_B)',
      explanation: {
        en: 'Volume units cancel out, leaving eq/L (N).',
        om: 'Safartuun qabee wal haquudhaan eq/L (N) hafa.',
      },
      equation: 'N_B = \\frac{\\left(\\frac{\\text{eq}}{\\text{L}}\\right) \\times \\cancel{\\text{mL}}}{\\cancel{\\text{mL}}} = \\mathbf{\\text{eq/L (N)}}',
      resulting_unit: 'eq/L (N)',
    },
    {
      id: 'unit_net_ionic_charge',
      section: '2.7',
      title: 'Net Ionic Charge Balance',
      explanation: {
        en: '+2 and 2(-1) cancel to 0 net charge on both sides.',
        om: "Chaarjiin +2 fi 2(-1) wal haquun gama lamaanuu 0 ta'a.",
      },
      equation: '(+2) + 2(-1) = 0 \\quad \\longrightarrow \\quad \\text{PbI}_2(s) = \\mathbf{0}',
      resulting_unit: 'Net Charge = 0',
    },
  ],
};

// Grade 10 Chemistry, Unit 3: Important Inorganic Compounds (Complete Master Module)
export const CHEM_G10_UNIT3_GUIDE: BilingualStudyGuide = {
  app_name: 'Mizan App',
  curriculum: 'Ethiopian New Curriculum',
  subject: 'Chemistry',
  grade: 10,
  unit: {
    number: 3,
    title: {
      en: 'Important Inorganic Compounds',
      om: 'Kompaawundoota Inoorgaanikii Barbaachisoo',
    },
  },
  sections_covered: [
    {
      section: '3.1',
      title: {
        en: 'Introduction to Inorganic Compounds',
        om: 'Seensa Kompaawundoota Inoorgaanikii',
      },
    },
    {
      section: '3.2',
      title: {
        en: 'Oxides (Acidic, Basic, Amphoteric, Neutral & Peroxides)',
        om: 'Oxides (Acidic, Basic, Amphoteric, Neutral fi Peroxides)',
      },
    },
    {
      section: '3.3',
      title: {
        en: 'Acids, Properties, Preparation & pH Scale',
        om: 'Acids, Amaloota, Qophii fi Iskeeilii pH',
      },
    },
    {
      section: '3.4',
      title: {
        en: 'Bases, Alkalis, Properties, Preparation & pOH',
        om: 'Bases, Alkalis, Amaloota, Qophii fi pOH',
      },
    },
    {
      section: '3.5',
      title: {
        en: 'Salts, Neutralization, Hydration & Plant Nutrients',
        om: 'Salts, Neutralization, Hydration fi Albuudota Biqiltootaa',
      },
    },
  ],
  concepts: [
    {
      id: 'sec_3_1_inorganic_intro',
      section: '3.1',
      symbol: 'Inorganic',
      name: {
        en: 'Inorganic Compounds & Four Major Classes',
        om: 'Kompaawundoota Inoorgaanikii fi Gareewwan Arfan',
      },
      definition: {
        en: 'Inorganic compounds are compounds generally derived from mineral constituents of the Earth rather than living organisms (excluding complex C–H organic molecules). They are classified into four major groups: Oxides, Acids, Bases, and Salts.',
        om: "Kompaawundoonni inoorgaanikii wantoota albuuda lafaa irraa argaman (moleekuloota C–H orgaanikii walxaxaa ala) yoo ta'an, gareewwan gurguddoo afuritti qoodamu: Oxides, Acids, Bases fi Salts.",
      },
      formula: '\\text{Inorganic Compounds} = \\{\\text{Oxides, Acids, Bases, Salts}\\}',
      applications: [
        {
          en: 'Simple carbon compounds like CO2, CO, CaCO3, and NaHCO3 are classified as inorganic despite containing carbon.',
          om: 'Kompaawundoonni kaarboonii salphaan akka CO2, CO, CaCO3 fi NaHCO3 kaarboonii qabaatanis inoorgaanikii jedhamu.',
        },
      ],
    },
    {
      id: 'sec_3_2_oxides',
      section: '3.2',
      symbol: 'EO_x',
      name: {
        en: 'Oxides (Acidic, Basic, Amphoteric, Neutral & Peroxides)',
        om: 'Oxides (Acidic, Basic, Amphoteric, Neutral fi Peroxides)',
      },
      definition: {
        en: 'Oxides are binary compounds formed when oxygen combines with another element. Acidic oxides (non-metal oxides like SO3, CO2) form acids with water; basic oxides (metal oxides like CaO, Na2O) form bases; amphoteric oxides (Al2O3, ZnO) react with both acids and bases; neutral oxides (CO, NO, N2O) react with neither; peroxides (Na2O2, BaO2, H2O2) contain the –O–O– linkage where oxygen has oxidation state −1.',
        om: 'Oxides jechuun kompaawundoota lamaa (binary compounds) yeroo oxygen (O) element biraa waliin walnyaatu uumamaniidha. Acidic oxides (SO3, CO2) bishaan waliin acid uumu; basic oxides (CaO, Na2O) base uumu; amphoteric oxides (Al2O3, ZnO) acid fi base lamaanuu waliin walnyaatu; neutral oxides (CO, NO, N2O) lamaanuu hin uuman; peroxides (Na2O2, BaO2, H2O2) immoo hidhoo –O–O– qabu.',
      },
      formula: '\\text{SO}_3 + \\text{H}_2\\text{O} \\rightarrow \\text{H}_2\\text{SO}_4 \\quad | \\quad \\text{CaO} + \\text{H}_2\\text{O} \\rightarrow \\text{Ca(OH)}_2',
      applications: [
        {
          en: 'CaO (quicklime) neutralizes acidic soils in Ethiopian agriculture and is a primary raw material in cement factories.',
          om: 'CaO (quicklime) biyyee asiidaawaa qonna Itoophiyaa keessatti madaaluuf fi warshaa siimintoo keessatti oola.',
        },
        {
          en: 'Al2O3 and ZnO show amphoteric behavior used in ceramic manufacturing, rubber, and zinc oxide ointments.',
          om: 'Al2O3 fi ZnO amala amphoteric qabaachuun seeraamikii, raabarii fi dawaa gogaa keessatti fayyadu.',
        },
      ],
    },
    {
      id: 'sec_3_3_acids',
      section: '3.3',
      symbol: 'HA',
      name: {
        en: 'Acids (Arrhenius Concept & Strength)',
        om: 'Acids (Hiika Arrhenius fi Jabina Isaanii)',
      },
      definition: {
        en: 'According to Arrhenius, an acid is a substance that produces hydrogen ions (H+) or hydronium ions (H3O+) when dissolved in water. Strong acids (HCl, HNO3, H2SO4) ionize completely (100%), while weak acids (CH3COOH, H2CO3) ionize only partially.',
        om: "Akka hiika Arrhenius tti, acid jechuun yeroo bishaan keessatti bulbulamu hydrogen ions (H+) ykn hydronium ions (H3O+) kan uumuudha. Strong acids (HCl, HNO3, H2SO4) guutummaatti (100%) yoo ayoonaa'an, weak acids (CH3COOH, H2CO3) garuu gartokkoon qofa ayoonaa'u.",
      },
      formula: '\\text{HA}(aq) + \\text{H}_2\\text{O}(l) \\rightleftharpoons \\text{H}_3\\text{O}^+(aq) + \\text{A}^-(aq)',
      applications: [
        {
          en: 'H2SO4 is used in car batteries and phosphate fertilizer manufacturing; HCl aids protein digestion in the stomach.',
          om: 'H2SO4 baatrii konkolaataa fi oomisha xaa’oo (fertilizer) keessatti oola; HCl immoo garaacha keessatti pirootiinii daaka.',
        },
      ],
    },
    {
      id: 'sec_3_3_ph_scale',
      section: '3.3',
      symbol: 'pH',
      name: {
        en: 'pH Scale & Ion Product of Water (Kw)',
        om: 'Iskeeilii pH fi Baay’ata Ayoonii Bishaanii (Kw)',
      },
      definition: {
        en: 'pH is the negative base-10 logarithm of the molar hydrogen ion concentration [H+]. At 25 °C, Kw = [H+][OH−] = 1.0 × 10^-14 and pH + pOH = 14. Acidic solutions have pH < 7, neutral have pH = 7, and basic have pH > 7.',
        om: "pH jechuun negative base-10 logarithm cunqoo [H+] ti. Ho'a 25 °C irratti Kw = [H+][OH−] = 1.0 × 10^-14 fi pH + pOH = 14 dha. Acid: pH < 7, Neutral: pH = 7, Base: pH > 7.",
      },
      formula: '\\text{pH} = -\\log[\\text{H}^+], \\quad \\text{pOH} = -\\log[\\text{OH}^-], \\quad \\text{pH} + \\text{pOH} = 14',
      applications: [
        {
          en: 'Essential for monitoring drinking water safety (pH 6.5–8.5), soil fertility, and human blood balance (pH ~7.4).',
          om: 'Nageenya bishaan dhugaatii (pH 6.5–8.5), gabbina biyyee fi madaalinsa dhiigaa (pH ~7.4) hordofuuf murteessaadha.',
        },
      ],
    },
    {
      id: 'sec_3_4_bases',
      section: '3.4',
      symbol: 'BOH',
      name: {
        en: 'Bases & Alkalis',
        om: 'Bases fi Alkalis',
      },
      definition: {
        en: 'According to Arrhenius, a base produces hydroxide ions (OH−) in aqueous solution. Water-soluble bases (e.g., NaOH, KOH, Ba(OH)2, NH3(aq)) are called alkalis. Bases taste bitter, feel slippery, and turn red litmus paper blue.',
        om: "Akka hiika Arrhenius tti, base jechuun bulbuloo bishaanii keessatti hydroxide ions (OH−) kan uumuudha. Bases bishaan keessatti bulbulaman (NaOH, KOH, Ba(OH)2) alkalis jedhamu; dhandhama hadhaa'aa fi miira mucucaatu qabu, litmus diimaa gara cuquliisaatti jijjiiru.",
      },
      formula: '\\text{MOH}(aq) \\rightarrow \\text{M}^+(aq) + \\text{OH}^-(aq)',
      applications: [
        {
          en: 'NaOH (caustic soda) makes soap and paper; Mg(OH)2 (milk of magnesia) relieves excess stomach acid as an antacid.',
          om: 'NaOH saamunaa fi waraqaa oomishuuf oola; Mg(OH)2 immoo asiidii garaachaa madaaluuf akka qoricha antacid tti fayyada.',
        },
      ],
    },
    {
      id: 'sec_3_5_salts_hydration',
      section: '3.5',
      symbol: 'MX · nH2O',
      name: {
        en: 'Salts, Neutralization & Hydrated Salts',
        om: 'Salts (Soogiddoota), Neutralization fi Hydrated Salts',
      },
      definition: {
        en: 'Salts are ionic compounds formed by neutralizing an acid with a base (producing salt + H2O). Normal, acidic, and basic salts exist. Many salts are hygroscopic (absorb moisture), deliquescent (absorb enough moisture to dissolve), or hydrated (contain fixed water molecules like CuSO4·5H2O).',
        om: 'Salts kompaawundoota ayoonikii kan walnyaatinsa acid fi base (neutralization) irraa salt + H2O uumamaniidha. Soogiddoonni gariin hygroscopic (jiidha xuuxan), deliquescent (jiidha xuuxanii bulbulaman) ykn hydrated (CuSO4·5H2O) dha.',
      },
      formula: '\\text{HCl}(aq) + \\text{NaOH}(aq) \\rightarrow \\text{NaCl}(aq) + \\text{H}_2\\text{O}(l)',
      applications: [
        {
          en: 'NPK fertilizer salts like NH4NO3 and (NH4)2SO4 supply nitrogen for Ethiopian crops; CaCO3 supplies lime and cement; NaCl preserves food.',
          om: 'Soogiddoonni xaa’oo akka NH4NO3 fi (NH4)2SO4 qonnaaf nitrogen kennu; CaCO3 siimintoof; NaCl immoo nyaata eeguuf oola.',
        },
      ],
    },
  ],
  symbol_key: [
    {
      symbol: 'EO_x',
      name: 'Binary oxide',
      unit: 'formula',
      description: {
        en: 'Compound of oxygen with one other element E',
        om: 'Kompaawundii oxygen fi element biraa E irraa uumame',
      },
    },
    {
      symbol: 'pH',
      name: 'Power of hydrogen',
      unit: 'dimensionless (0–14)',
      description: {
        en: 'Negative log10 of molar [H+] concentration',
        om: 'Negative log10 cunqoo Molarity [H+]',
      },
    },
    {
      symbol: 'pOH',
      name: 'Power of hydroxide',
      unit: 'dimensionless (0–14)',
      description: {
        en: 'Negative log10 of molar [OH−] concentration',
        om: 'Negative log10 cunqoo Molarity [OH−]',
      },
    },
    {
      symbol: '[H^+]',
      name: 'Hydrogen ion concentration',
      unit: 'mol/L (M)',
      description: {
        en: 'Molarity of H+ (or H3O+) ions in aqueous solution',
        om: 'Cunqoo Molarity ionii H+ (ykn H3O+) bulbuloo keessaa',
      },
    },
    {
      symbol: '[OH^-]',
      name: 'Hydroxide ion concentration',
      unit: 'mol/L (M)',
      description: {
        en: 'Molarity of OH− ions in aqueous solution',
        om: 'Cunqoo Molarity ionii OH− bulbuloo keessaa',
      },
    },
    {
      symbol: 'K_w',
      name: 'Ion product of water',
      unit: 'mol²/L² (M²)',
      description: {
        en: '1.0 × 10^-14 mol²/L² at 25 °C',
        om: "Dhaabbataa bishaanii 1.0 × 10^-14 mol²/L² (25 °C irratti)",
      },
    },
    {
      symbol: 'M_a / M_b',
      name: 'Molarity of acid / base',
      unit: 'mol/L (M)',
      description: {
        en: 'Molar concentration of acid (a) or base (b) solution',
        om: 'Cunqoo Molarity bulbuloo acid (a) ykn base (b)',
      },
    },
    {
      symbol: 'V_a / V_b',
      name: 'Volume of acid / base',
      unit: 'L (or mL)',
      description: {
        en: 'Volume of acid or base used in titration',
        om: 'Qabee acid ykn base titration keessatti fayyadame',
      },
    },
    {
      symbol: 'm',
      name: 'Mass',
      unit: 'g',
      description: {
        en: 'Mass of oxide, acid, base, or salt in grams',
        om: 'Hanga oxide, acid, base ykn salt giraamaan (g)',
      },
    },
    {
      symbol: 'MM',
      name: 'Molar mass',
      unit: 'g/mol',
      description: {
        en: 'Mass of one mole of a compound',
        om: 'Hanga moolii tokko kan kompaawundii',
      },
    },
    {
      symbol: '% H_2O',
      name: 'Percent water of hydration',
      unit: '%',
      description: {
        en: 'Percentage by mass of water inside a hydrated salt',
        om: 'Dhibbeentaa hanga bishaanii salt hydrated keessaa',
      },
    },
  ],
  formula_derivations: [
    {
      id: 'derive_percent_oxygen_oxide',
      section: '3.2',
      title: {
        en: 'Percent Composition of Oxygen in an Oxide',
        om: 'Dhibbeentaa Hanga Oxygen Oxide Keessaa Baasuu',
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'Divide total mass of oxygen atoms by the molar mass of the oxide and multiply by 100%.',
            om: "Hanga oxygen waliigalaa molar mass oxide tiin hiriitii 100% dhaan baay'isi.",
          },
          equation: '\\% \\text{O} = \\frac{n_{\\text{O}} \\times MM_{\\text{O}}}{MM_{\\text{oxide}}} \\times 100\\%',
        },
      ],
    },
    {
      id: 'derive_ph_plus_poh',
      section: '3.3',
      title: {
        en: 'Deriving pH + pOH = 14 from Kw',
        om: 'Kw irraa pH + pOH = 14 Baasuu',
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'Start with the auto-ionization constant of water at 25 °C.',
            om: 'Dhaabbataa auto-ionization bishaanii 25 °C irratti jalqabi.',
          },
          equation: 'K_w = [\\text{H}^+][\\text{OH}^-] = 1.0 \\times 10^{-14}',
        },
        {
          step_number: 2,
          explanation: {
            en: 'Take −log of both sides using log(AB) = log A + log B.',
            om: 'Gama lamaanuu irratti −log fudhadhu seera log(AB) = log A + log B fayyadamuun.',
          },
          equation: '-\\log[\\text{H}^+] + (-\\log[\\text{OH}^-]) = -\\log(10^{-14}) \\implies \\text{pH} + \\text{pOH} = 14',
        },
      ],
    },
    {
      id: 'derive_h_from_ph',
      section: '3.3',
      title: {
        en: 'Solving for [H+] and [OH−] from pH / pOH',
        om: 'pH / pOH irraa [H+] fi [OH−] Argachuu',
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'Invert the base-10 logarithm by raising 10 to the negative pH or pOH.',
            om: 'Logarithm gara 10^(-pH) ykn 10^(-pOH) tti garagalchi.',
          },
          equation: '[\\text{H}^+] = 10^{-\\text{pH}} \\quad \\text{and} \\quad [\\text{OH}^-] = 10^{-\\text{pOH}}',
        },
      ],
    },
    {
      id: 'derive_base_mass_from_poh',
      section: '3.4',
      title: {
        en: 'Deriving Strong Base Mass (m) from pH',
        om: 'pH irraa Hanga Strong Base (m) Baasuu',
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'Find pOH = 14 − pH, get [OH−] = 10^(−pOH), and solve for mass (m) by canceling V and MM.',
            om: 'pOH = 14 − pH argadhu, [OH−] = 10^(−pOH) shallagi, achii V fi MM wal haquun hanga (m) baasi.',
          },
          equation: 'm = [\\text{OH}^-] \\times V \\times MM_{\\text{base}} \\quad (\\text{for monoprotic base like NaOH/KOH})',
        },
      ],
    },
    {
      id: 'derive_titration_ma',
      section: '3.5',
      title: {
        en: 'Deriving Unknown Acid Molarity (Ma) in Neutralization Titration',
        om: 'Titration Keessatti Molarity Acid (Ma) Hin Beekamne Baasuu',
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'At the equivalence point of a 1:1 acid-base reaction, divide both sides by Va so Va cancels out.',
            om: 'Qabxii equivalence point 1:1 irratti gama lamaanuu Va dhaan hiri akka Va wal haquuf.',
          },
          equation: '\\frac{M_a \\cancel{V_a}}{\\cancel{V_a}} = \\frac{M_b V_b}{V_a} \\implies M_a = \\frac{M_b V_b}{V_a}',
        },
      ],
    },
    {
      id: 'derive_salt_mass',
      section: '3.5',
      title: {
        en: 'Deriving Dry Salt Mass (m_salt) from Complete Neutralization',
        om: 'Neutralization Guutuu irraa Hanga Salt (m_salt) Baasuu',
      },
      steps: [
        {
          step_number: 1,
          explanation: {
            en: 'Multiply n_salt = m_salt / MM_salt by MM_salt so it cancels on the left.',
            om: 'n_salt = m_salt / MM_salt MM_salt dhaan baay’isi akka gama bitaatti wal haquuf.',
          },
          equation: '\\frac{m_{\\text{salt}}}{\\cancel{MM_{\\text{salt}}}} \\times \\cancel{MM_{\\text{salt}}} = M_a \\times V_a \\times MM_{\\text{salt}} \\implies m_{\\text{salt}} = M_a V_a MM_{\\text{salt}}',
        },
      ],
    },
  ],
  unit_cancellations: [
    {
      id: 'u3_oxide_percent',
      section: '3.2',
      title: 'Percent Oxygen in Oxide (% O)',
      explanation: {
        en: 'g/mol cancels in numerator and denominator, leaving a pure percentage (%).',
        om: 'g/mol gubbaa fi jalaa wal haquudhaan dhibbeentaa (%) qofa hafa.',
      },
      equation: '\\% \\text{O} = \\frac{\\cancel{\\text{g/mol}}}{\\cancel{\\text{g/mol}}} \\times 100\\% = \\mathbf{\\%}',
      resulting_unit: '%',
    },
    {
      id: 'u3_oxide_stoich_mass',
      section: '3.2',
      title: 'Product Mass from Oxide Reaction',
      explanation: {
        en: 'Grams of oxide and moles cancel cleanly through the mole ratio, leaving grams (g) of product.',
        om: 'Giraamni oxide fi mooliin wal haquudhaan giraama (g) oomishaa qofatu hafa.',
      },
      equation: 'm = \\cancel{\\text{g CaO}} \\times \\frac{\\cancel{\\text{mol CaO}}}{\\cancel{\\text{g CaO}}} \\times \\frac{\\cancel{\\text{mol Ca(OH)}_2}}{\\cancel{\\text{mol CaO}}} \\times \\frac{\\text{g Ca(OH)}_2}{\\cancel{\\text{mol Ca(OH)}_2}} = \\mathbf{\\text{g}}',
      resulting_unit: 'g',
    },
    {
      id: 'u3_h_conc_from_mass',
      section: '3.3',
      title: 'Acid [H+] Molarity from Mass & Volume',
      explanation: {
        en: 'Grams (g) cancel out, leaving mol/L (M).',
        om: 'Giraamni (g) wal haquudhaan mol/L (M) hafa.',
      },
      equation: '[\\text{H}^+] = \\frac{\\cancel{\\text{g}}}{\\left(\\frac{\\cancel{\\text{g}}}{\\text{mol}}\\right) \\times \\text{L}} = \\frac{\\text{mol}}{\\text{L}} = \\mathbf{\\text{M}}',
      resulting_unit: 'mol/L (M)',
    },
    {
      id: 'u3_oh_from_kw',
      section: '3.4',
      title: '[OH−] Concentration from Kw / [H+]',
      explanation: {
        en: 'One factor of mol/L cancels, leaving mol/L (M).',
        om: 'mol/L tokko wal haquudhaan mol/L (M) hafa.',
      },
      equation: '[\\text{OH}^-] = \\frac{\\cancel{\\left(\\frac{\\text{mol}}{\\text{L}}\\right)} \\cdot \\left(\\frac{\\text{mol}}{\\text{L}}\\right)}{\\cancel{\\left(\\frac{\\text{mol}}{\\text{L}}\\right)}} = \\mathbf{\\text{mol/L (M)}}',
      resulting_unit: 'mol/L (M)',
    },
    {
      id: 'u3_titration_ma',
      section: '3.5',
      title: 'Titration Acid Molarity (Ma)',
      explanation: {
        en: 'mL cancels in numerator and denominator, leaving mol/L (M).',
        om: 'mL gubbaa fi jalaa wal haquudhaan mol/L (M) hafa.',
      },
      equation: 'M_a = \\frac{\\left(\\frac{\\text{mol}}{\\text{L}}\\right) \\times \\cancel{\\text{mL}}}{\\cancel{\\text{mL}}} = \\mathbf{\\text{mol/L (M)}}',
      resulting_unit: 'mol/L (M)',
    },
    {
      id: 'u3_salt_mass',
      section: '3.5',
      title: 'Salt Mass (m_salt) from Neutralization',
      explanation: {
        en: 'L and mol cancel out cleanly, leaving grams (g) of dry salt.',
        om: 'L fi mol wal haquudhaan giraama (g) salt qofatu hafa.',
      },
      equation: 'm_{\\text{salt}} = \\left(\\frac{\\cancel{\\text{mol}}}{\\cancel{\\text{L}}}\\right) \\times \\cancel{\\text{L}} \\times \\left(\\frac{\\text{g}}{\\cancel{\\text{mol}}}\\right) = \\mathbf{\\text{g}}',
      resulting_unit: 'g',
    },
  ],
};

export const BILINGUAL_STUDY_GUIDES: BilingualStudyGuide[] = [
  CHEM_G10_UNIT2_GUIDE,
  CHEM_G10_UNIT3_GUIDE,
];

export const CUSTOM_GUIDES_STORAGE_KEY = 'mizan_custom_bilingual_guides_v2';
export const CUSTOM_EXAMPLES_STORAGE_KEY = 'mizan_custom_worked_examples_v1';
export const CUSTOM_QUIZZES_STORAGE_KEY = 'mizan_custom_bilingual_quizzes_v1';

export function guideSlug(item: { subject: string; grade: number; unit: { number: number } }): string {
  const subj = item.subject.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  return `mizan_app_${subj}_g${item.grade}_unit${item.unit.number}`;
}

export function isValidBilingualGuide(raw: unknown): raw is BilingualStudyGuide {
  if (!raw || typeof raw !== 'object') return false;
  const g = raw as Record<string, unknown>;
  return (
    typeof g.subject === 'string' &&
    typeof g.grade === 'number' &&
    Boolean(g.unit && typeof g.unit === 'object') &&
    Array.isArray(g.concepts) &&
    Array.isArray(g.symbol_key) &&
    Array.isArray(g.formula_derivations) &&
    Array.isArray(g.unit_cancellations)
  );
}

export function isValidWorkedExamplesDataset(raw: unknown): raw is WorkedExamplesDataset {
  if (!raw || typeof raw !== 'object') return false;
  const d = raw as Record<string, unknown>;
  return (
    typeof d.subject === 'string' &&
    typeof d.grade === 'number' &&
    Boolean(d.unit && typeof d.unit === 'object') &&
    Array.isArray(d.examples)
  );
}

export function isValidBilingualQuiz(raw: unknown): raw is BilingualQuizDataset {
  if (!raw || typeof raw !== 'object') return false;
  const q = raw as Record<string, unknown>;
  return (
    typeof q.subject === 'string' &&
    typeof q.grade === 'number' &&
    Boolean(q.unit && typeof q.unit === 'object') &&
    Array.isArray(q.questions)
  );
}

export function guideToMarkdown(guide: BilingualStudyGuide): string {
  const lines: string[] = [];
  lines.push(`# ${guide.app_name} — Grade ${guide.grade} ${guide.subject}`);
  lines.push(`**Curriculum:** ${guide.curriculum}`);
  lines.push(`**Unit ${guide.unit.number}:** ${guide.unit.title.en} / *${guide.unit.title.om}*`);
  lines.push('');

  if (guide.sections_covered && guide.sections_covered.length > 0) {
    lines.push('## 1. Sections Covered');
    guide.sections_covered.forEach((s) => {
      lines.push(`- **${s.section}** ${s.title.en} — *${s.title.om}*`);
    });
    lines.push('');
  }

  lines.push('## 2. Concepts');
  guide.concepts.forEach((c, idx) => {
    const sec = c.section ? `[Sec ${c.section}] ` : '';
    lines.push(`### ${idx + 1}. ${sec}${c.name.en} — *${c.name.om}* (\`${c.symbol}\`)`);
    lines.push(`- **EN:** ${c.definition.en}`);
    lines.push(`- **OM:** ${c.definition.om}`);
    lines.push(`- **Formula:** $$${c.formula}$$`);
    lines.push('- **Applications:**');
    c.applications.forEach((a) => {
      lines.push(`  - **EN:** ${a.en}`);
      lines.push(`  - **OM:** ${a.om}`);
    });
    lines.push('');
  });

  lines.push('## 3. Symbol Key');
  lines.push('| Symbol | Name | Unit | Description (EN) | Ibsa (OM) |');
  lines.push('| :--- | :--- | :--- | :--- | :--- |');
  guide.symbol_key.forEach((s) => {
    lines.push(`| \`${s.symbol}\` | ${s.name} | ${s.unit} | ${s.description.en} | ${s.description.om} |`);
  });
  lines.push('');

  lines.push('## 4. Formula Derivations');
  guide.formula_derivations.forEach((d) => {
    const sec = d.section ? `[Sec ${d.section}] ` : '';
    lines.push(`### ${sec}${d.title.en} — *${d.title.om}*`);
    d.steps.forEach((st) => {
      lines.push(`${st.step_number}. **EN:** ${st.explanation.en}`);
      lines.push(`   - **OM:** ${st.explanation.om}`);
      lines.push(`   - $$${st.equation}$$`);
    });
    lines.push('');
  });

  lines.push('## 5. Unit Cancellations');
  guide.unit_cancellations.forEach((u) => {
    const sec = u.section ? `[Sec ${u.section}] ` : '';
    lines.push(`### ${sec}${u.title} → \`${u.resulting_unit}\``);
    lines.push(`- **EN:** ${u.explanation.en}`);
    lines.push(`- **OM:** ${u.explanation.om}`);
    lines.push(`- $$${u.equation}$$`);
    lines.push('');
  });

  return lines.join('\n');
}

export function examplesToMarkdown(dataset: WorkedExamplesDataset): string {
  const lines: string[] = [];
  lines.push(`# ${dataset.app_name} — Grade ${dataset.grade} ${dataset.subject} Worked Examples`);
  lines.push(`**Unit ${dataset.unit.number}:** ${dataset.unit.title.en} / *${dataset.unit.title.om}* (${dataset.examples_range})`);
  lines.push('');
  dataset.examples.forEach((ex) => {
    lines.push(`## Example ${ex.example_number} [Sec ${ex.section}] — ${ex.topic.en}`);
    lines.push(`*${ex.topic.om}*`);
    lines.push(`- **Problem (EN):** ${ex.problem.en}`);
    lines.push(`- **Gaaffii (OM):** ${ex.problem.om}`);
    lines.push(`- **Given:** ${ex.given.join('; ')}`);
    lines.push(`- **Formula:** $$${ex.formula}$$`);
    ex.steps_with_unit_cancellation.forEach((st) => {
      lines.push(`${st.step}. **EN:** ${st.explanation.en}`);
      lines.push(`   - **OM:** ${st.explanation.om}`);
      lines.push(`   - $$${st.equation}$$`);
    });
    lines.push(`- **Final Answer:** \`${ex.final_answer}\``);
    lines.push('');
  });
  return lines.join('\n');
}

export function downloadJsonFile(data: unknown, filename: string): void {
  const finalName = filename.endsWith('.json') ? filename : `${filename}.json`;
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = finalName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadGuideJson(guide: BilingualStudyGuide): void {
  downloadJsonFile(guide, `${guideSlug(guide)}_complete_master.json`);
}
