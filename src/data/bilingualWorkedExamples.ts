import type { WorkedExamplesDataset } from './bilingualGuides';

export const CHEM_G10_UNIT3_WORKED_EXAMPLES: WorkedExamplesDataset = {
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
  examples_range: 'Examples 3.1 to 3.15',
  examples: [
    {
      id: 'ex_3_1',
      example_number: '3.1',
      section: '3.2',
      topic: {
        en: 'Percent Composition of Oxygen in an Acidic Oxide (SO3)',
        om: 'Dhibbeentaa Hanga Oxygen Acidic Oxide (SO3) Keessaa',
      },
      problem: {
        en: 'Calculate the percentage by mass of oxygen (O) in sulfur trioxide, SO3. (Atomic masses: S = 32 g/mol, O = 16 g/mol)',
        om: 'Sulfur trioxide (SO3) keessatti dhibbeentaa hanga oxygen (O) shallagi. (S = 32 g/mol, O = 16 g/mol)',
      },
      given: [
        'S = 1 × 32 g/mol = 32 g/mol',
        'O = 3 × 16 g/mol = 48 g/mol',
        'MM(SO3) = 32 + 48 = 80 g/mol',
      ],
      formula: '\\% \\text{O} = \\frac{3 \\times MM_{\\text{O}}}{MM_{\\text{SO}_3}} \\times 100\\%',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Divide the total mass of oxygen by the molar mass of SO3; g/mol cancels out.',
            om: 'Hanga waliigalaa oxygen molar mass SO3 tiin hiri; g/mol wal haqa.',
          },
          equation: '\\% \\text{O} = \\frac{48\\ \\cancel{\\text{g/mol}}}{80\\ \\cancel{\\text{g/mol}}} \\times 100\\% = 0.60 \\times 100\\% = 60.0\\%',
        },
      ],
      final_answer: '60.0% O',
    },
    {
      id: 'ex_3_2',
      example_number: '3.2',
      section: '3.2',
      topic: {
        en: 'Basic Oxide Reaction with Water (CaO → Ca(OH)2)',
        om: 'Walnyaatinsa Basic Oxide Bishaan Waliin (CaO → Ca(OH)2)',
      },
      problem: {
        en: 'How many grams of calcium hydroxide, Ca(OH)2, are produced when 28.0 g of quicklime (CaO) reacts completely with excess water? (MM: CaO = 56 g/mol, Ca(OH)2 = 74 g/mol)',
        om: 'CaO (quicklime) giraama 28.0 bishaan gahaa waliin guutummaatti yoo walnyaate, Ca(OH)2 giraama meeqa uumama? (MM: CaO = 56 g/mol, Ca(OH)2 = 74 g/mol)',
      },
      given: [
        'm(CaO) = 28.0 g',
        'MM(CaO) = 56 g/mol',
        'MM(Ca(OH)2) = 74 g/mol',
        'Balanced equation: CaO(s) + H2O(l) → Ca(OH)2(aq) (1:1 ratio)',
      ],
      formula: 'm_{\\text{Ca(OH)}_2} = m_{\\text{CaO}} \\times \\frac{1\\ \\text{mol CaO}}{MM_{\\text{CaO}}} \\times \\frac{1\\ \\text{mol Ca(OH)}_2}{1\\ \\text{mol CaO}} \\times MM_{\\text{Ca(OH)}_2}',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Convert grams of CaO to moles of CaO; g CaO cancels out.',
            om: 'Giraama CaO gara moolii CaO tti jijjiiri; g CaO wal haqa.',
          },
          equation: 'n_{\\text{CaO}} = 28.0\\ \\cancel{\\text{g CaO}} \\times \\frac{1\\ \\text{mol CaO}}{56\\ \\cancel{\\text{g CaO}}} = 0.50\\ \\text{mol CaO}',
        },
        {
          step: 2,
          explanation: {
            en: 'Use the 1:1 mole ratio and multiply by MM of Ca(OH)2; moles cancel to leave grams.',
            om: 'Reeshoo 1:1 fayyadamuun MM Ca(OH)2 dhaan baay’isi; mooliin wal haqee giraamni (g) hafa.',
          },
          equation: 'm_{\\text{Ca(OH)}_2} = 0.50\\ \\cancel{\\text{mol CaO}} \\times \\frac{1\\ \\cancel{\\text{mol Ca(OH)}_2}}{1\\ \\cancel{\\text{mol CaO}}} \\times \\frac{74\\ \\text{g Ca(OH)}_2}{1\\ \\cancel{\\text{mol Ca(OH)}_2}} = 37.0\\ \\text{g}',
        },
      ],
      final_answer: '37.0 g Ca(OH)2',
    },
    {
      id: 'ex_3_3',
      example_number: '3.3',
      section: '3.2',
      topic: {
        en: 'Hydrogen Peroxide from a Metal Peroxide (Na2O2)',
        om: 'Metal Peroxide (Na2O2) irraa H2O2 Argachuu',
      },
      problem: {
        en: 'How many grams of H2O2 are formed when 39.0 g of sodium peroxide (Na2O2) reacts completely with water? (Na2O2 + 2H2O → 2NaOH + H2O2; MM: Na2O2 = 78 g/mol, H2O2 = 34 g/mol)',
        om: 'Na2O2 giraama 39.0 bishaan waliin guutummaatti yoo walnyaate, H2O2 giraama meeqa uumama? (MM: Na2O2 = 78 g/mol, H2O2 = 34 g/mol)',
      },
      given: [
        'm(Na2O2) = 39.0 g',
        'MM(Na2O2) = 78 g/mol',
        'MM(H2O2) = 34 g/mol',
        'Mole ratio: 1 mol Na2O2 : 1 mol H2O2',
      ],
      formula: 'm_{\\text{H}_2\\text{O}_2} = \\frac{m_{\\text{Na}_2\\text{O}_2}}{MM_{\\text{Na}_2\\text{O}_2}} \\times MM_{\\text{H}_2\\text{O}_2}',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Cancel g Na2O2 and mol Na2O2 in a single dimensional chain to get grams of H2O2.',
            om: 'g Na2O2 fi mol Na2O2 wal haquun giraama H2O2 argadhu.',
          },
          equation: 'm_{\\text{H}_2\\text{O}_2} = 39.0\\ \\cancel{\\text{g Na}_2\\text{O}_2} \\times \\frac{1\\ \\cancel{\\text{mol Na}_2\\text{O}_2}}{78\\ \\cancel{\\text{g Na}_2\\text{O}_2}} \\times \\frac{1\\ \\cancel{\\text{mol H}_2\\text{O}_2}}{1\\ \\cancel{\\text{mol Na}_2\\text{O}_2}} \\times \\frac{34\\ \\text{g H}_2\\text{O}_2}{1\\ \\cancel{\\text{mol H}_2\\text{O}_2}} = 17.0\\ \\text{g}',
        },
      ],
      final_answer: '17.0 g H2O2',
    },
    {
      id: 'ex_3_4',
      example_number: '3.4',
      section: '3.3',
      topic: {
        en: 'Hydrogen Ion Concentration [H+] of Strong Acid (HCl)',
        om: 'Cunqoo Hydrogen Ion [H+] Bulbuloo HCl',
      },
      problem: {
        en: 'Calculate [H+] in a 500 mL aqueous solution containing 3.65 g of HCl. (MM of HCl = 36.5 g/mol)',
        om: 'Bulbuloo bishaanii 500 mL kan HCl giraama 3.65 qabu keessatti [H+] shallagi. (MM HCl = 36.5 g/mol)',
      },
      given: [
        'm(HCl) = 3.65 g',
        'MM(HCl) = 36.5 g/mol',
        'V = 500 mL × (1 L / 1000 mL) = 0.500 L',
        'HCl is a strong monoprotic acid: [H+] = M(HCl)',
      ],
      formula: '[\\text{H}^+] = \\frac{m}{MM \\times V}',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Convert volume from mL to L; mL cancels out.',
            om: 'Qabee mL irraa gara L tti jijjiiri; mL wal haqa.',
          },
          equation: 'V = 500\\ \\cancel{\\text{mL}} \\times \\frac{1\\ \\text{L}}{1000\\ \\cancel{\\text{mL}}} = 0.500\\ \\text{L}',
        },
        {
          step: 2,
          explanation: {
            en: 'Substitute into the molarity formula; g cancels out to leave mol/L (M).',
            om: 'Foormulaa molarity keessa galchi; g wal haqee mol/L (M) hafa.',
          },
          equation: '[\\text{H}^+] = \\frac{3.65\\ \\cancel{\\text{g}}}{\\left(\\frac{36.5\\ \\cancel{\\text{g}}}{\\text{mol}}\\right) \\times 0.500\\ \\text{L}} = \\frac{0.100\\ \\text{mol}}{0.500\\ \\text{L}} = 0.200\\ \\text{M}',
        },
      ],
      final_answer: '0.200 M (mol/L)',
    },
    {
      id: 'ex_3_5',
      example_number: '3.5',
      section: '3.3',
      topic: {
        en: 'pH of a Strong Monoprotic Acid (HCl)',
        om: 'pH Bulbuloo Strong Acid (HCl)',
      },
      problem: {
        en: 'What is the pH of a 0.010 M HCl solution at 25 °C?',
        om: "Ho'a 25 °C irratti pH bulbuloo 0.010 M HCl meeqa?",
      },
      given: [
        'M(HCl) = 0.010 M = 1.0 × 10^-2 M',
        'Complete ionization: HCl → H+ + Cl− so [H+] = 1.0 × 10^-2 mol/L',
      ],
      formula: '\\text{pH} = -\\log[\\text{H}^+]',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Take the negative base-10 logarithm of the numerical concentration (pH is dimensionless).',
            om: 'Negative base-10 logarithm lakkoofsa cunqoo fudhadhu (pH safartuu hin qabu).',
          },
          equation: '\\text{pH} = -\\log(1.0 \\times 10^{-2}) = -(-2.0) = 2.0',
        },
      ],
      final_answer: 'pH = 2.0 (strongly acidic)',
    },
    {
      id: 'ex_3_6',
      example_number: '3.6',
      section: '3.3',
      topic: {
        en: 'pH of a Strong Diprotic Acid (H2SO4)',
        om: 'pH Strong Diprotic Acid (H2SO4)',
      },
      problem: {
        en: 'Calculate the pH of a 0.0050 M H2SO4 solution assuming complete ionization.',
        om: 'H2SO4 guutummaatti ayoonaa’a jedhamee yoo fudhatame, pH bulbuloo 0.0050 M H2SO4 shallagi.',
      },
      given: [
        'M(H2SO4) = 0.0050 mol/L',
        '1 mol H2SO4 produces 2 mol H+ ions',
      ],
      formula: '[\\text{H}^+] = 2 \\times M_{\\text{H}_2\\text{SO}_4}, \\quad \\text{pH} = -\\log[\\text{H}^+]',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Convert molarity of H2SO4 to [H+] using the 2 mol H+ / 1 mol H2SO4 ratio; mol H2SO4 cancels out.',
            om: 'Reeshoo 2 mol H+ / 1 mol H2SO4 fayyadamuun [H+] argadhu; mol H2SO4 wal haqa.',
          },
          equation: '[\\text{H}^+] = 0.0050\\ \\frac{\\cancel{\\text{mol H}_2\\text{SO}_4}}{\\text{L}} \\times \\frac{2\\ \\text{mol H}^+}{1\\ \\cancel{\\text{mol H}_2\\text{SO}_4}} = 0.010\\ \\frac{\\text{mol}}{\\text{L}} = 1.0 \\times 10^{-2}\\ \\text{M}',
        },
        {
          step: 2,
          explanation: {
            en: 'Calculate pH from [H+].',
            om: '[H+] irraa pH shallagi.',
          },
          equation: '\\text{pH} = -\\log(1.0 \\times 10^{-2}) = 2.0',
        },
      ],
      final_answer: 'pH = 2.0',
    },
    {
      id: 'ex_3_7',
      example_number: '3.7',
      section: '3.3',
      topic: {
        en: 'Finding [H+] and [OH−] from pH Using Kw',
        om: 'pH fi Kw irraa [H+] fi [OH−] Argachuu',
      },
      problem: {
        en: 'A sample of lemon juice has pH = 3.0 at 25 °C. Calculate both [H+] and [OH−].',
        om: 'Dhangaggaa loomiin tokko pH = 3.0 (25 °C irratti) qaba. [H+] fi [OH−] shallagi.',
      },
      given: [
        'pH = 3.0',
        'Kw = 1.0 × 10^-14 mol²/L² at 25 °C',
      ],
      formula: '[\\text{H}^+] = 10^{-\\text{pH}}, \\quad [\\text{OH}^-] = \\frac{K_w}{[\\text{H}^+]}',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Use the inverse logarithm to find [H+].',
            om: 'Inverse logarithm fayyadamuun [H+] argadhu.',
          },
          equation: '[\\text{H}^+] = 10^{-3.0} = 1.0 \\times 10^{-3}\\ \\text{mol/L (M)}',
        },
        {
          step: 2,
          explanation: {
            en: 'Divide Kw by [H+]; one factor of mol/L cancels out.',
            om: 'Kw [H+] tiin hiri; mol/L tokko wal haqa.',
          },
          equation: '[\\text{OH}^-] = \\frac{1.0 \\times 10^{-14}\\ \\cancel{\\text{mol/L}} \\cdot \\text{mol/L}}{1.0 \\times 10^{-3}\\ \\cancel{\\text{mol/L}}} = 1.0 \\times 10^{-11}\\ \\text{mol/L (M)}',
        },
      ],
      final_answer: '[H+] = 1.0 × 10^-3 M, [OH−] = 1.0 × 10^-11 M',
    },
    {
      id: 'ex_3_8',
      example_number: '3.8',
      section: '3.3',
      topic: {
        en: 'Converting Between pH and pOH',
        om: 'pH fi pOH Gidduutti Jijjiiruu',
      },
      problem: {
        en: 'An aqueous solution at 25 °C has a pH of 4.5. Calculate its pOH and state whether it is acidic, neutral, or basic.',
        om: 'Bulbuloon tokko 25 °C irratti pH = 4.5 qaba. pOH isaa shallagiitii acidic, neutral ykn basic ta’uu ibsi.',
      },
      given: [
        'pH = 4.5',
        'pH + pOH = 14.0 (at 25 °C)',
      ],
      formula: '\\text{pOH} = 14.0 - \\text{pH}',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Subtract pH from 14.0 to get pOH.',
            om: '14.0 irraa pH hir’isuun pOH argadhu.',
          },
          equation: '\\text{pOH} = 14.0 - 4.5 = 9.5',
        },
      ],
      final_answer: 'pOH = 9.5 (Acidic, since pH < 7)',
    },
    {
      id: 'ex_3_9',
      example_number: '3.9',
      section: '3.4',
      topic: {
        en: 'Hydroxide Concentration [OH−] from Mass of NaOH',
        om: 'Hanga NaOH irraa [OH−] Shallaguu',
      },
      problem: {
        en: 'Calculate [OH−] in a 250 mL solution prepared by dissolving 2.00 g of NaOH in water. (MM of NaOH = 40.0 g/mol)',
        om: 'NaOH giraama 2.00 bulbuluun bulbuloo 250 mL yoo qophaa’e, [OH−] shallagi. (MM NaOH = 40.0 g/mol)',
      },
      given: [
        'm(NaOH) = 2.00 g',
        'MM(NaOH) = 40.0 g/mol',
        'V = 250 mL × (1 L / 1000 mL) = 0.250 L',
        'Strong base: NaOH → Na+ + OH−, so [OH−] = M(NaOH)',
      ],
      formula: '[\\text{OH}^-] = \\frac{m}{MM \\times V}',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Convert 250 mL to L; mL cancels out.',
            om: '250 mL gara L tti jijjiiri; mL wal haqa.',
          },
          equation: 'V = 250\\ \\cancel{\\text{mL}} \\times \\frac{1\\ \\text{L}}{1000\\ \\cancel{\\text{mL}}} = 0.250\\ \\text{L}',
        },
        {
          step: 2,
          explanation: {
            en: 'Calculate [OH−]; grams (g) cancel to leave mol/L (M).',
            om: '[OH−] shallagi; giraamni (g) wal haqee mol/L (M) hafa.',
          },
          equation: '[\\text{OH}^-] = \\frac{2.00\\ \\cancel{\\text{g}}}{\\left(\\frac{40.0\\ \\cancel{\\text{g}}}{\\text{mol}}\\right) \\times 0.250\\ \\text{L}} = \\frac{0.0500\\ \\text{mol}}{0.250\\ \\text{L}} = 0.200\\ \\text{M}',
        },
      ],
      final_answer: '0.200 M (mol/L)',
    },
    {
      id: 'ex_3_10',
      example_number: '3.10',
      section: '3.4',
      topic: {
        en: 'pOH and pH of a Strong Base (NaOH)',
        om: 'pOH fi pH Strong Base (NaOH)',
      },
      problem: {
        en: 'Calculate the pOH and pH of a 0.0010 M NaOH solution at 25 °C.',
        om: '25 °C irratti pOH fi pH bulbuloo 0.0010 M NaOH shallagi.',
      },
      given: [
        '[OH−] = 0.0010 M = 1.0 × 10^-3 mol/L',
        'pH + pOH = 14.0',
      ],
      formula: '\\text{pOH} = -\\log[\\text{OH}^-], \\quad \\text{pH} = 14.0 - \\text{pOH}',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Find pOH using −log[OH−].',
            om: '−log[OH−] fayyadamuun pOH argadhu.',
          },
          equation: '\\text{pOH} = -\\log(1.0 \\times 10^{-3}) = 3.0',
        },
        {
          step: 2,
          explanation: {
            en: 'Subtract pOH from 14.0 to get pH.',
            om: '14.0 irraa pOH hir’isuun pH argadhu.',
          },
          equation: '\\text{pH} = 14.0 - 3.0 = 11.0',
        },
      ],
      final_answer: 'pOH = 3.0, pH = 11.0',
    },
    {
      id: 'ex_3_11',
      example_number: '3.11',
      section: '3.4',
      topic: {
        en: 'pOH and pH of a Dibasic Strong Base (Ca(OH)2)',
        om: 'pOH fi pH Dibasic Strong Base (Ca(OH)2)',
      },
      problem: {
        en: 'Calculate the pOH and pH of a 0.0050 M Ca(OH)2 solution assuming full dissociation.',
        om: 'Ca(OH)2 guutummaatti addaan baha jedhamee yoo fudhatame, pOH fi pH bulbuloo 0.0050 M Ca(OH)2 shallagi.',
      },
      given: [
        'M(Ca(OH)2) = 0.0050 mol/L',
        '1 mol Ca(OH)2 produces 2 mol OH− ions',
      ],
      formula: '[\\text{OH}^-] = 2 \\times M_{\\text{Ca(OH)}_2}, \\quad \\text{pH} = 14.0 - (-\\log[\\text{OH}^-])',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Multiply by 2 mol OH− / 1 mol Ca(OH)2; mol Ca(OH)2 cancels out.',
            om: '2 mol OH− / 1 mol Ca(OH)2 dhaan baay’isi; mol Ca(OH)2 wal haqa.',
          },
          equation: '[\\text{OH}^-] = 0.0050\\ \\frac{\\cancel{\\text{mol Ca(OH)}_2}}{\\text{L}} \\times \\frac{2\\ \\text{mol OH}^-}{1\\ \\cancel{\\text{mol Ca(OH)}_2}} = 0.010\\ \\frac{\\text{mol}}{\\text{L}} = 1.0 \\times 10^{-2}\\ \\text{M}',
        },
        {
          step: 2,
          explanation: {
            en: 'Compute pOH and then pH.',
            om: 'Dura pOH itti aansuun pH shallagi.',
          },
          equation: '\\text{pOH} = -\\log(1.0 \\times 10^{-2}) = 2.0 \\implies \\text{pH} = 14.0 - 2.0 = 12.0',
        },
      ],
      final_answer: 'pOH = 2.0, pH = 12.0',
    },
    {
      id: 'ex_3_12',
      example_number: '3.12',
      section: '3.4',
      topic: {
        en: 'Mass of KOH Required to Prepare a pH 12.0 Solution',
        om: 'Bulbuloo pH 12.0 Qopheessuuf Hanga KOH Barbaachisu',
      },
      problem: {
        en: 'How many grams of KOH (MM = 56.0 g/mol) are needed to prepare 500 mL of an aqueous solution with pH = 12.0?',
        om: 'Bulbuloo 500 mL kan pH = 12.0 qabu qopheessuuf KOH (MM = 56.0 g/mol) giraama meeqa barbaachisa?',
      },
      given: [
        'pH = 12.0 → pOH = 14.0 − 12.0 = 2.0',
        '[OH−] = 10^(−2.0) = 0.010 mol/L',
        'V = 500 mL × (1 L / 1000 mL) = 0.500 L',
        'MM(KOH) = 56.0 g/mol',
      ],
      formula: 'm_{\\text{KOH}} = [\\text{OH}^-] \\times V \\times MM_{\\text{KOH}}',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Convert volume from mL to L; mL cancels out.',
            om: 'Qabee mL irraa gara L tti jijjiiri; mL wal haqa.',
          },
          equation: 'V = 500\\ \\cancel{\\text{mL}} \\times \\frac{1\\ \\text{L}}{1000\\ \\cancel{\\text{mL}}} = 0.500\\ \\text{L}',
        },
        {
          step: 2,
          explanation: {
            en: 'Multiply [OH−], V, and MM; L and mol cancel cleanly to leave grams (g).',
            om: '[OH−], V fi MM walitti baay’isi; L fi mol wal haqee giraamni (g) hafa.',
          },
          equation: 'm_{\\text{KOH}} = \\left(\\frac{0.010\\ \\cancel{\\text{mol}}}{\\cancel{\\text{L}}}\\right) \\times 0.500\\ \\cancel{\\text{L}} \\times \\left(\\frac{56.0\\ \\text{g}}{\\cancel{\\text{mol}}}\\right) = 0.28\\ \\text{g}',
        },
      ],
      final_answer: '0.28 g KOH',
    },
    {
      id: 'ex_3_13',
      example_number: '3.13',
      section: '3.5',
      topic: {
        en: 'Acid–Base Neutralization Titration (HCl + NaOH)',
        om: 'Titration Neutralization Asiidii fi Beezii (HCl + NaOH)',
      },
      problem: {
        en: 'In a titration, 25.0 mL of an HCl solution is completely neutralized by 50.0 mL of 0.100 M NaOH. Calculate the molarity of HCl.',
        om: 'Titration keessatti, 25.0 mL bulbuloo HCl 50.0 mL kan 0.100 M NaOH ta’een guutummaatti wal-qixxaate. Molarity HCl shallagi.',
      },
      given: [
        'V_a (HCl) = 25.0 mL',
        'V_b (NaOH) = 50.0 mL',
        'M_b (NaOH) = 0.100 M',
        'HCl + NaOH → NaCl + H2O (1:1 ratio)',
      ],
      formula: 'M_a V_a = M_b V_b \\implies M_a = \\frac{M_b V_b}{V_a}',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Divide both sides by Va; mL cancels out in the numerator and denominator, leaving M (mol/L).',
            om: 'Gama lamaanuu Va dhaan hiri; mL gubbaa fi jalaa wal haqee M (mol/L) hafa.',
          },
          equation: 'M_a = \\frac{0.100\\ \\text{M} \\times 50.0\\ \\cancel{\\text{mL}}}{25.0\\ \\cancel{\\text{mL}}} = 0.200\\ \\text{M}',
        },
      ],
      final_answer: '0.200 M HCl',
    },
    {
      id: 'ex_3_14',
      example_number: '3.14',
      section: '3.5',
      topic: {
        en: 'Mass of Dry Salt (NaCl) Produced by Neutralization',
        om: 'Neutralization irraa Hanga Salt Gogaa (NaCl) Argamu',
      },
      problem: {
        en: 'How many grams of dry NaCl salt are formed when 200 mL of 0.500 M HCl is completely neutralized by excess NaOH? (MM of NaCl = 58.5 g/mol)',
        om: '200 mL kan 0.500 M HCl ta’e NaOH gahaan guutummaatti yoo wal-qixxaate, NaCl gogaa giraama meeqa uumama? (MM NaCl = 58.5 g/mol)',
      },
      given: [
        'V_a = 200 mL × (1 L / 1000 mL) = 0.200 L',
        'M_a = 0.500 mol/L',
        'MM(NaCl) = 58.5 g/mol',
        'Mole ratio: 1 mol HCl : 1 mol NaCl',
      ],
      formula: 'm_{\\text{NaCl}} = M_a \\times V_a \\times MM_{\\text{NaCl}}',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Convert 200 mL to L; mL cancels out.',
            om: '200 mL gara L tti jijjiiri; mL wal haqa.',
          },
          equation: 'V_a = 200\\ \\cancel{\\text{mL}} \\times \\frac{1\\ \\text{L}}{1000\\ \\cancel{\\text{mL}}} = 0.200\\ \\text{L}',
        },
        {
          step: 2,
          explanation: {
            en: 'Cancel L and mol in sequence to obtain grams of NaCl.',
            om: 'L fi mol wal haquun giraama NaCl argadhu.',
          },
          equation: 'm_{\\text{NaCl}} = \\left(\\frac{0.500\\ \\cancel{\\text{mol}}}{\\cancel{\\text{L}}}\\right) \\times 0.200\\ \\cancel{\\text{L}} \\times \\left(\\frac{58.5\\ \\text{g}}{\\cancel{\\text{mol}}}\\right) = 5.85\\ \\text{g}',
        },
      ],
      final_answer: '5.85 g NaCl',
    },
    {
      id: 'ex_3_15',
      example_number: '3.15',
      section: '3.5',
      topic: {
        en: 'Percentage of Water of Hydration in CuSO4·5H2O',
        om: 'Dhibbeentaa Bishaanii Hydrated Salt (CuSO4·5H2O) Keessaa',
      },
      problem: {
        en: 'Calculate the percentage by mass of water in blue vitriol (copper(II) sulfate pentahydrate), CuSO4·5H2O. (Cu = 64, S = 32, O = 16, H = 1 g/mol)',
        om: 'Copper(II) sulfate pentahydrate (CuSO4·5H2O) keessatti dhibbeentaa hanga bishaanii shallagi. (Cu = 64, S = 32, O = 16, H = 1 g/mol)',
      },
      given: [
        'MM(CuSO4) = 64 + 32 + 4(16) = 160 g/mol',
        'MM(5 H2O) = 5 × (2(1) + 16) = 5 × 18 = 90 g/mol',
        'MM(CuSO4·5H2O) = 160 + 90 = 250 g/mol',
      ],
      formula: '\\% \\text{H}_2\\text{O} = \\frac{5 \\times MM_{\\text{H}_2\\text{O}}}{MM_{\\text{CuSO}_4 \\cdot 5\\text{H}_2\\text{O}}} \\times 100\\%',
      steps_with_unit_cancellation: [
        {
          step: 1,
          explanation: {
            en: 'Divide the mass of 5 moles of water by the total molar mass of the hydrate; g/mol cancels out.',
            om: 'Hanga moolii 5 bishaanii molar mass waliigalaa hydrate tiin hiri; g/mol wal haqa.',
          },
          equation: '\\% \\text{H}_2\\text{O} = \\frac{90\\ \\cancel{\\text{g/mol}}}{250\\ \\cancel{\\text{g/mol}}} \\times 100\\% = 0.36 \\times 100\\% = 36.0\\%',
        },
      ],
      final_answer: '36.0% H2O',
    },
  ],
};

export const WORKED_EXAMPLES_DATASETS: WorkedExamplesDataset[] = [
  CHEM_G10_UNIT3_WORKED_EXAMPLES,
];
