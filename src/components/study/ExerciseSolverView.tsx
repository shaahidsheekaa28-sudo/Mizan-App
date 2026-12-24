import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Search } from 'lucide-react';
import { STUDY_HUB_TEXTS, WORKED_EXERCISES } from '../../data/studyHubData';
import type { Language } from '../../types';

interface ExerciseSolverViewProps {
  lang: Language;
}

type SolverTab = 'linear' | 'quadratic' | 'physics' | 'percent' | 'examples';
type PhysicsFormula = 'force' | 'ohm' | 'density' | 'velocity' | 'moles';

function fmt(n: number): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Math.round(n * 10000) / 10000;
  return String(rounded);
}

export const ExerciseSolverView: React.FC<ExerciseSolverViewProps> = ({ lang }) => {
  const st = STUDY_HUB_TEXTS[lang];
  const [tab, setTab] = useState<SolverTab>('linear');

  // Linear: a*x + b = c
  const [linA, setLinA] = useState('2');
  const [linB, setLinB] = useState('5');
  const [linC, setLinC] = useState('17');

  // Quadratic: a*x^2 + b*x + c = 0
  const [qA, setQA] = useState('1');
  const [qB, setQB] = useState('-7');
  const [qC, setQC] = useState('12');

  // Physics / Chemistry formulas
  const [formula, setFormula] = useState<PhysicsFormula>('force');
  const [p1, setP1] = useState('12');
  const [p2, setP2] = useState('3.5');
  const [p3, setP3] = useState('4');

  // Percent & Ratio
  const [pctMode, setPctMode] = useState<'of' | 'change' | 'discount'>('of');
  const [pc1, setPc1] = useState('20');
  const [pc2, setPc2] = useState('450');

  // Worked Examples search
  const [exampleQuery, setExampleQuery] = useState('');

  const linearSolution = useMemo(() => {
    const a = Number(linA);
    const b = Number(linB);
    const c = Number(linC);
    if (linA === '' || linB === '' || linC === '' || !Number.isFinite(a + b + c)) return null;
    if (a === 0) {
      return {
        steps: [
          `${fmt(a)}x + (${fmt(b)}) = ${fmt(c)}`,
          b === c ? 'Every real number satisfies this equation.' : 'No solution exists because a = 0 and b ≠ c.',
        ],
        answer: b === c ? 'Infinite solutions' : 'No solution',
      };
    }
    const rhs = c - b;
    const x = rhs / a;
    return {
      steps: [
        `Start: ${fmt(a)}x + (${fmt(b)}) = ${fmt(c)}`,
        `Subtract ${fmt(b)} from both sides: ${fmt(a)}x = ${fmt(c)} - (${fmt(b)}) = ${fmt(rhs)}`,
        `Divide both sides by ${fmt(a)}: x = ${fmt(rhs)} / ${fmt(a)}`,
      ],
      answer: `x = ${fmt(x)}`,
    };
  }, [linA, linB, linC]);

  const quadraticSolution = useMemo(() => {
    const a = Number(qA);
    const b = Number(qB);
    const c = Number(qC);
    if (qA === '' || qB === '' || qC === '' || !Number.isFinite(a + b + c)) return null;
    if (a === 0) {
      return {
        steps: ['Since a = 0, this is a linear equation, not quadratic.'],
        answer: b !== 0 ? `x = ${fmt(-c / b)}` : 'No unique solution',
      };
    }
    const disc = b * b - 4 * a * c;
    const steps = [
      `Equation: ${fmt(a)}x² + (${fmt(b)})x + (${fmt(c)}) = 0`,
      `Compute discriminant: Δ = b² - 4ac = (${fmt(b)})² - 4(${fmt(a)})(${fmt(c)}) = ${fmt(disc)}`,
    ];
    if (disc > 0) {
      const sqrtD = Math.sqrt(disc);
      const x1 = (-b + sqrtD) / (2 * a);
      const x2 = (-b - sqrtD) / (2 * a);
      steps.push(`√Δ = ${fmt(sqrtD)}`);
      steps.push(`x = (${fmt(-b)} ± ${fmt(sqrtD)}) / (2 × ${fmt(a)})`);
      return { steps, answer: `x₁ = ${fmt(x1)},  x₂ = ${fmt(x2)}` };
    }
    if (disc === 0) {
      const x = -b / (2 * a);
      steps.push(`Δ = 0 → One repeated real root: x = -b / (2a) = ${fmt(-b)} / ${fmt(2 * a)}`);
      return { steps, answer: `x = ${fmt(x)}` };
    }
    const real = -b / (2 * a);
    const imag = Math.sqrt(Math.abs(disc)) / Math.abs(2 * a);
    steps.push('Δ < 0 → Two complex conjugate roots.');
    return {
      steps,
      answer: `x = ${fmt(real)} ± ${fmt(imag)}i`,
    };
  }, [qA, qB, qC]);

  const physicsMeta: Record<PhysicsFormula, { title: string; eq: string; l1: string; l2: string; l3?: string }> = {
    force: { title: 'Newton’s 2nd Law', eq: 'F = m × a', l1: 'Mass m (kg)', l2: 'Acceleration a (m/s²)' },
    ohm: { title: 'Ohm’s Law', eq: 'V = I × R', l1: 'Current I (A)', l2: 'Resistance R (Ω)' },
    density: { title: 'Density', eq: 'ρ = m / V', l1: 'Mass m (kg)', l2: 'Volume V (m³)' },
    velocity: { title: 'Final Velocity', eq: 'v = u + a·t', l1: 'Initial u (m/s)', l2: 'Accel a (m/s²)', l3: 'Time t (s)' },
    moles: { title: 'Chemistry Moles', eq: 'n = m / M', l1: 'Mass m (g)', l2: 'Molar mass M (g/mol)' },
  };

  const physicsSolution = useMemo(() => {
    const v1 = Number(p1);
    const v2 = Number(p2);
    const v3 = Number(p3);
    if (!Number.isFinite(v1) || !Number.isFinite(v2)) return null;
    if (formula === 'force') {
      return { steps: ['Formula: F = m × a', `Substitute: F = ${fmt(v1)} kg × ${fmt(v2)} m/s²`], answer: `${fmt(v1 * v2)} N` };
    }
    if (formula === 'ohm') {
      return {
        steps: ['Formula: V = I × R', `Substitute: V = ${fmt(v1)} A × ${fmt(v2)} Ω`, `Power P = V × I = ${fmt(v1 * v1 * v2)} W`],
        answer: `${fmt(v1 * v2)} V`,
      };
    }
    if (formula === 'density') {
      if (v2 === 0) return { steps: ['Volume cannot be zero.'], answer: 'Undefined' };
      return { steps: ['Formula: ρ = m / V', `Substitute: ρ = ${fmt(v1)} / ${fmt(v2)}`], answer: `${fmt(v1 / v2)} kg/m³` };
    }
    if (formula === 'velocity') {
      if (!Number.isFinite(v3)) return null;
      const v = v1 + v2 * v3;
      const s = v1 * v3 + 0.5 * v2 * v3 * v3;
      return {
        steps: [
          'Formula: v = u + a·t',
          `v = ${fmt(v1)} + (${fmt(v2)} × ${fmt(v3)})`,
          `Distance s = ut + ½at² = ${fmt(s)} m`,
        ],
        answer: `v = ${fmt(v)} m/s`,
      };
    }
    if (v2 === 0) return { steps: ['Molar mass cannot be zero.'], answer: 'Undefined' };
    return { steps: ['Formula: n = m / M', `Substitute: n = ${fmt(v1)} g / ${fmt(v2)} g/mol`], answer: `${fmt(v1 / v2)} mol` };
  }, [formula, p1, p2, p3]);

  const percentSolution = useMemo(() => {
    const a = Number(pc1);
    const b = Number(pc2);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
    if (pctMode === 'of') {
      const res = (a / 100) * b;
      return {
        steps: [`Convert ${fmt(a)}% to decimal: ${fmt(a)} / 100 = ${fmt(a / 100)}`, `Multiply by ${fmt(b)}: ${fmt(a / 100)} × ${fmt(b)}`],
        answer: fmt(res),
      };
    }
    if (pctMode === 'change') {
      if (a === 0) return { steps: ['Original value cannot be zero.'], answer: 'Undefined' };
      const diff = b - a;
      const pct = (diff / a) * 100;
      return {
        steps: [`Difference = ${fmt(b)} - ${fmt(a)} = ${fmt(diff)}`, `Percent change = (${fmt(diff)} / ${fmt(a)}) × 100%`],
        answer: `${pct >= 0 ? '+' : ''}${fmt(pct)}%`,
      };
    }
    const saved = (a / 100) * b;
    const finalPrice = b - saved;
    return {
      steps: [`Discount amount = ${fmt(a)}% × ${fmt(b)} = ${fmt(saved)}`, `Final price = ${fmt(b)} - ${fmt(saved)}`],
      answer: `${fmt(finalPrice)} (saved ${fmt(saved)})`,
    };
  }, [pctMode, pc1, pc2]);

  const filteredExamples = useMemo(() => {
    const q = exampleQuery.trim().toLowerCase();
    if (!q) return WORKED_EXERCISES;
    return WORKED_EXERCISES.filter(
      (w) =>
        w.subject.toLowerCase().includes(q) ||
        w.title.toLowerCase().includes(q) ||
        w.problem.toLowerCase().includes(q)
    );
  }, [exampleQuery]);

  const activeTabs: { id: SolverTab; label: string }[] = [
    { id: 'linear', label: st.solver.tabLinear },
    { id: 'quadratic', label: st.solver.tabQuadratic },
    { id: 'physics', label: st.solver.tabPhysics },
    { id: 'percent', label: st.solver.tabPercent },
    { id: 'examples', label: st.solver.tabExamples },
  ];

  const renderStepsCard = (solution: { steps: string[]; answer: string } | null) => {
    if (!solution) return null;
    return (
      <div className="mt-4 rounded-2xl border border-[#065F46]/25 bg-[#ECFDF5] p-4 dark:border-[#34D399]/30 dark:bg-[#0F2F25]">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#065F46] dark:text-[#34D399]">
          {st.solver.stepsTitle}
        </p>
        <ol className="mt-2.5 space-y-2">
          {solution.steps.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-sm text-[#0E1F19] dark:text-[#EDF4F0]"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#065F46] text-[11px] font-bold text-white tabular-nums dark:bg-[#10B981] dark:text-[#04231A]">
                {i + 1}
              </span>
              <span className="tabular-nums">{step}</span>
            </li>
          ))}
        </ol>
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 dark:bg-[#11201B]">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-[#5A7269] dark:text-[#8BA69B]">
            <CheckCircle2 className="h-4 w-4 text-[#065F46] dark:text-[#34D399]" />
            {st.solver.resultLabel}
          </span>
          <span className="font-display text-lg font-bold tabular-nums text-[#044E3A] dark:text-[#6EE7B7]">
            {solution.answer}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {activeTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`min-h-[42px] shrink-0 rounded-2xl px-4 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:text-sm ${
              tab === t.id
                ? 'bg-[#065F46] text-white dark:bg-[#10B981] dark:text-[#04231A]'
                : 'border border-[#D7E2DC] bg-white text-[#425A51] hover:bg-[#EBF1EE] dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#A9C0B6]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Linear */}
      {tab === 'linear' && (
        <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B] sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
              ax + b = c
            </h2>
            <button
              type="button"
              onClick={() => {
                setLinA('2');
                setLinB('5');
                setLinC('17');
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#EBF1EE] px-3 text-xs font-medium text-[#425A51] dark:bg-[#182C25] dark:text-[#A9C0B6] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {st.solver.resetBtn}
            </button>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: 'a', value: linA, set: setLinA },
              { label: 'b', value: linB, set: setLinB },
              { label: 'c', value: linC, set: setLinC },
            ].map((field) => (
              <label key={field.label} className="block">
                <span className="text-xs font-semibold text-[#5A7269] dark:text-[#8BA69B]">
                  {field.label}
                </span>
                <input
                  type="number"
                  step="any"
                  value={field.value}
                  onChange={(e) => field.set(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm font-semibold tabular-nums text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                />
              </label>
            ))}
          </div>
          {renderStepsCard(linearSolution)}
        </div>
      )}

      {/* Quadratic */}
      {tab === 'quadratic' && (
        <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B] sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
              ax² + bx + c = 0
            </h2>
            <button
              type="button"
              onClick={() => {
                setQA('1');
                setQB('-7');
                setQC('12');
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#EBF1EE] px-3 text-xs font-medium text-[#425A51] dark:bg-[#182C25] dark:text-[#A9C0B6] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {st.solver.resetBtn}
            </button>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: 'a', value: qA, set: setQA },
              { label: 'b', value: qB, set: setQB },
              { label: 'c', value: qC, set: setQC },
            ].map((field) => (
              <label key={field.label} className="block">
                <span className="text-xs font-semibold text-[#5A7269] dark:text-[#8BA69B]">
                  {field.label}
                </span>
                <input
                  type="number"
                  step="any"
                  value={field.value}
                  onChange={(e) => field.set(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm font-semibold tabular-nums text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                />
              </label>
            ))}
          </div>
          {renderStepsCard(quadraticSolution)}
        </div>
      )}

      {/* Physics & Chemistry */}
      {tab === 'physics' && (
        <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B] sm:p-6">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(physicsMeta) as PhysicsFormula[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFormula(key)}
                className={`min-h-[38px] rounded-xl px-3 text-xs font-semibold transition-colors cursor-pointer ${
                  formula === key
                    ? 'bg-[#FEF3C7] text-[#875F10] ring-1 ring-[#D97706]/30 dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                    : 'bg-[#F4F7F5] text-[#425A51] hover:bg-[#E3ECE7] dark:bg-[#182C25] dark:text-[#A9C0B6]'
                }`}
              >
                {physicsMeta[key].eq}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
            {physicsMeta[formula].title} — <span className="tabular-nums text-[#065F46] dark:text-[#34D399]">{physicsMeta[formula].eq}</span>
          </p>
          <div className={`mt-4 grid gap-3 ${physicsMeta[formula].l3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
            <label className="block">
              <span className="text-xs font-semibold text-[#5A7269] dark:text-[#8BA69B]">
                {physicsMeta[formula].l1}
              </span>
              <input
                type="number"
                step="any"
                value={p1}
                onChange={(e) => setP1(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm font-semibold tabular-nums text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#5A7269] dark:text-[#8BA69B]">
                {physicsMeta[formula].l2}
              </span>
              <input
                type="number"
                step="any"
                value={p2}
                onChange={(e) => setP2(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm font-semibold tabular-nums text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
            {physicsMeta[formula].l3 && (
              <label className="block">
                <span className="text-xs font-semibold text-[#5A7269] dark:text-[#8BA69B]">
                  {physicsMeta[formula].l3}
                </span>
                <input
                  type="number"
                  step="any"
                  value={p3}
                  onChange={(e) => setP3(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm font-semibold tabular-nums text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                />
              </label>
            )}
          </div>
          {renderStepsCard(physicsSolution)}
        </div>
      )}

      {/* Percent & Ratio */}
      {tab === 'percent' && (
        <div className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B] sm:p-6">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'of', label: 'X% of Y' },
              { id: 'change', label: '% Change (X → Y)' },
              { id: 'discount', label: 'Discount (X% off Y)' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPctMode(m.id as 'of' | 'change' | 'discount')}
                className={`min-h-[38px] rounded-xl px-3 text-xs font-semibold transition-colors cursor-pointer ${
                  pctMode === m.id
                    ? 'bg-[#FEF3C7] text-[#875F10] ring-1 ring-[#D97706]/30 dark:bg-[#3A2B0E] dark:text-[#E2B857]'
                    : 'bg-[#F4F7F5] text-[#425A51] dark:bg-[#182C25] dark:text-[#A9C0B6]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-[#5A7269] dark:text-[#8BA69B]">
                {pctMode === 'change' ? 'Original (X)' : 'Percent X (%)'}
              </span>
              <input
                type="number"
                step="any"
                value={pc1}
                onChange={(e) => setPc1(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm font-semibold tabular-nums text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-[#5A7269] dark:text-[#8BA69B]">
                {pctMode === 'change' ? 'New Value (Y)' : 'Amount Y'}
              </span>
              <input
                type="number"
                step="any"
                value={pc2}
                onChange={(e) => setPc2(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3 text-sm font-semibold tabular-nums text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
              />
            </label>
          </div>
          {renderStepsCard(percentSolution)}
        </div>
      )}

      {/* Worked Examples */}
      {tab === 'examples' && (
        <div className="space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A7269] dark:text-[#8BA69B]" />
            <input
              type="text"
              value={exampleQuery}
              onChange={(e) => setExampleQuery(e.target.value)}
              placeholder={st.solver.searchExamples}
              className="min-h-[44px] w-full rounded-2xl border border-[#D7E2DC] bg-white ps-10 pe-4 text-sm text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#11201B] dark:text-[#EDF4F0]"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredExamples.map((ex) => (
              <div
                key={ex.id}
                className="rounded-3xl border border-[#D7E2DC] bg-white p-5 dark:border-[#223B32] dark:bg-[#11201B]"
              >
                <span className="inline-block rounded-full bg-[#EBF1EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#065F46] dark:bg-[#182C25] dark:text-[#34D399]">
                  {ex.subject}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                  {ex.title}
                </h3>
                <p className="mt-1 rounded-xl bg-[#F4F7F5] px-3 py-2 text-sm font-medium text-[#0E1F19] dark:bg-[#0D1A15] dark:text-[#EDF4F0]">
                  {ex.problem}
                </p>
                <ol className="mt-3 space-y-1.5 text-xs text-[#425A51] dark:text-[#A9C0B6]">
                  {ex.steps.map((s, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="font-bold tabular-nums text-[#065F46] dark:text-[#34D399]">{i + 1}.</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 border-t border-[#EBF1EE] pt-2.5 text-sm font-bold text-[#044E3A] dark:border-[#1C322A] dark:text-[#6EE7B7]">
                  {st.solver.resultLabel}: {ex.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
