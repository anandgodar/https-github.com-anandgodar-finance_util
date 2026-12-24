/**
 * Paycheck engine: federal income tax, FICA and state wage tax for one year
 * of W-2 wages. Shared by the SalaryCalculator island and the server-rendered
 * take-home tables on the state paycheck pages, so both show the same numbers.
 *
 * Federal and FICA parameters come from `lib/state-tax-2026/federal.ts`
 * (IRS Rev. Proc. 2025-32, SSA 2026 fact sheet). State parameters come
 * either from a sourced `StateTaxSpec` (lib/state-tax-2026/<state>.ts) or,
 * for states not yet sourced, from a legacy flat/bracket spec supplied by
 * the caller.
 */

import { FEDERAL_2026, FICA_2026 } from './state-tax-2026/federal';
import type { Bracket, DeductionPhase, FilingStatus, StateAdjustments, StateTaxSpec, StatusTiers } from './state-tax-2026/types';

export type { FilingStatus };

/**
 * Marginal tax on `taxable` across ascending brackets (upTo = bracket ceiling).
 * A bracket's optional `base` is added once, when taxable income exceeds that
 * bracket's floor (see `Bracket` in state-tax-2026/types.ts).
 */
export function taxFromBrackets(taxable: number, brackets: Bracket[]): number {
  let tax = 0;
  let floor = 0;
  for (const b of brackets) {
    if (taxable <= floor) break;
    const ceiling = b.upTo ?? Infinity;
    const slice = Math.min(taxable, ceiling) - floor;
    tax += (b.base ?? 0) + slice * b.rate;
    floor = ceiling;
  }
  return tax;
}

/** One phase-out rule applied to `income` (see DeductionPhase). */
export function phasedAmount(p: DeductionPhase, income: number): number {
  const excess = Math.max(0, income - p.start);
  let reduction = 0;
  if (excess > 0) {
    if (p.step && p.perStep !== undefined) reduction = p.perStep * Math.ceil(excess / p.step);
    else reduction = (p.rate ?? 0) * excess;
  }
  return Math.max(p.floor ?? 0, p.amount - reduction);
}

/** Value from a per-status step table (see StatusTiers). */
export function tierValue(tiers: StatusTiers, income: number, filingStatus: FilingStatus): number {
  const list = tiers[filingStatus];
  const tier = list.find((t) => t.upTo === null || income <= t.upTo) ?? list[list.length - 1];
  return tier.value;
}

/** Deduction for a filing status, honouring income tiers or phase-outs when the spec has them. */
export function stateDeductionFor(spec: StateTaxSpec, adjustedWages: number, filingStatus: FilingStatus): number {
  const d = spec.deduction;
  if (d.phaseout) {
    const phases = d.phaseout[filingStatus];
    const phased = phases.length ? Math.max(...phases.map((p) => phasedAmount(p, adjustedWages))) : 0;
    return phased + (d.additional?.[filingStatus] ?? 0);
  }
  if (d.tiers && d.tiers.length > 0) {
    const tier = d.tiers.find((t) => t.upTo === null || adjustedWages <= t.upTo) ?? d.tiers[d.tiers.length - 1];
    return tier[filingStatus];
  }
  return d[filingStatus];
}

/** New York supplemental tax for one filer (see benefitRecapture in types.ts). `schedule` is the rate-schedule tax. */
export function recapturedBenefit(
  r: NonNullable<StateAdjustments['benefitRecapture']>,
  brackets: Bracket[],
  taxable: number,
  income: number,
  schedule: number,
  filingStatus: FilingStatus
): number {
  const layers = r.layers[filingStatus];
  const i = layers.reduce((last, l, k) => (taxable > l.over ? k : last), 0);
  const { over, incomeOver, rate } = layers[i];
  const phased = Math.min(1, Math.max(0, income - incomeOver) / r.phaseIn);
  if (i === 0) return Math.max(0, rate * taxable - schedule) * phased;
  const already = layers[i - 1].rate * over - taxFromBrackets(over, brackets);
  return already + (rate - layers[i - 1].rate) * over * phased;
}

export interface FederalResult {
  standardDeduction: number;
  taxableIncome: number;
  tax: number;
}

/** Federal income tax after the standard deduction (no credits). */
export function computeFederalTax(adjustedWages: number, filingStatus: FilingStatus): FederalResult {
  const standardDeduction = FEDERAL_2026.standardDeduction[filingStatus];
  const taxableIncome = Math.max(0, adjustedWages - standardDeduction);
  return {
    standardDeduction,
    taxableIncome,
    tax: taxFromBrackets(taxableIncome, FEDERAL_2026.brackets[filingStatus]),
  };
}

export interface FicaResult {
  socialSecurity: number;
  medicare: number;
  additionalMedicare: number;
  total: number;
}

/**
 * Employee FICA on FICA wages. Pre-tax 401(k) deferrals do NOT reduce FICA
 * wages; Section 125 (cafeteria plan) health premiums do, so callers pass
 * gross wages minus those premiums (IRS cafeteria plan FAQs: salary reduction
 * contributions "generally are not subject to FICA").
 */
export function computeFica(ficaWages: number, filingStatus: FilingStatus): FicaResult {
  const ss = Math.min(ficaWages, FICA_2026.socialSecurity.wageBase) * FICA_2026.socialSecurity.rate;
  const medicare = ficaWages * FICA_2026.medicare.rate;
  const threshold = FICA_2026.medicare.additionalThreshold[filingStatus];
  const additional = Math.max(0, ficaWages - threshold) * FICA_2026.medicare.additionalRate;
  return { socialSecurity: ss, medicare, additionalMedicare: additional, total: ss + medicare + additional };
}

/** Legacy per-state spec shape used by SalaryCalculator for unsourced states. */
export interface LegacyStateSpec {
  rate: number;
  stdDeduction: number;
  brackets?: Array<{ limit: number | null; rate: number }>;
}

export interface StateResult {
  deduction: number;
  taxable: number;
  tax: number;
  /** Employee payroll contributions (NJ UI/TDI/FLI, PA UC). Empty when none. */
  payroll: Array<{ id: string; label: string; amount: number }>;
  payrollTotal: number;
  sourced: boolean;
}

/**
 * Employee payroll contributions whose wage base leaves out health premiums
 * paid through a Section 125 plan (each rule read 2026-12-24):
 *  - California SDI: EDD Information Sheet DE 231EB, salary reductions for
 *    health cover in a qualified cafeteria plan are "Not Subject".
 *  - Rhode Island TDI: Department of Labor and Training employer tax FAQ,
 *    "Section 125 cafeteria plans are excluded from the definition of wages".
 *  - Alaska UI: Unemployment Insurance Tax Handbook, accident or health
 *    insurance chosen in a cafeteria plan is not reportable.
 *  - Paid Leave Oregon: OAR 471-070-0455 with ORS 657.115.
 *  - Connecticut Paid Leave: ctpaidleave.org, benefits excluded for FICA are
 *    excluded here too. Delaware Paid Leave: Employer and TPA Guide, FICA wages.
 *  - Vermont Child Care Contribution: Department of Taxes, "Box 1 wages".
 * Massachusetts, Minnesota, New Jersey and Colorado count these premiums as
 * wages. No rule was found for New York, Pennsylvania, Washington, Hawaii,
 * Maine or Oregon's transit tax, so those stay on gross pay.
 */
const PAYROLL_EXCLUDES_SECTION_125 = new Set([
  'ca-sdi',
  'ri-tdi',
  'ak-ui',
  'or-paid-leave',
  'ct-paid-leave',
  'de-paid-leave',
  'vt-ccc',
]);

/** State wage tax from a sourced spec (brackets by filing status, deductions, payroll lines). */
export function computeSourcedStateTax(
  spec: StateTaxSpec,
  adjustedWages: number,
  grossWages: number,
  filingStatus: FilingStatus,
  /** Federal income tax for the year; used only by states that let it be deducted (Alabama, Oregon). */
  federalTax = 0,
  /** Health premiums paid through a Section 125 plan; some payroll contributions leave them out. */
  cafeteria = 0
): StateResult {
  const adj = spec.adjustments;
  let deduction = stateDeductionFor(spec, adjustedWages, filingStatus);
  if (adj?.federalTaxDeduction) {
    const cap = tierValue(adj.federalTaxDeduction.capTiers, adjustedWages, filingStatus);
    deduction += Math.min(Math.max(0, federalTax), cap);
  }
  const taxable = Math.max(0, adjustedWages - deduction);
  let tax = 0;
  if (spec.wageTax.kind === 'flat') tax = taxable * spec.wageTax.rate;
  else if (spec.wageTax.kind === 'brackets') tax = taxFromBrackets(taxable, spec.wageTax[filingStatus]);

  if (adj && spec.wageTax.kind !== 'none') {
    for (const a of adj.addOns ?? []) tax += tierValue(a.tiers, a.basis === 'taxable' ? taxable : adjustedWages, filingStatus);
    if (adj.benefitRecapture && spec.wageTax.kind === 'brackets') {
      tax += recapturedBenefit(adj.benefitRecapture, spec.wageTax[filingStatus], taxable, adjustedWages, tax, filingStatus);
    }
    if (adj.taxReductionRate) tax *= 1 - tierValue(adj.taxReductionRate.tiers, adjustedWages, filingStatus);
    if (adj.minimumTax && adjustedWages > adj.minimumTax.incomeOver) tax = Math.max(tax, adj.minimumTax.rate * adjustedWages);
    if (adj.credit) {
      const c = adj.credit;
      let credit = c.tiers ? tierValue(c.tiers, adjustedWages, filingStatus) : c[filingStatus];
      if (c.phaseoutStart && c.phaseoutRate) credit = Math.max(0, credit - c.phaseoutRate * Math.max(0, adjustedWages - c.phaseoutStart[filingStatus]));
      tax = Math.max(0, tax - credit);
    }
  }

  const payroll = spec.payrollDeductions.map((p) => ({
    id: p.id,
    label: p.label,
    amount: Math.min(PAYROLL_EXCLUDES_SECTION_125.has(p.id) ? Math.max(0, grossWages - cafeteria) : grossWages, p.wageBase ?? Infinity) * p.rate,
  }));
  const payrollTotal = payroll.reduce((s, p) => s + p.amount, 0);
  return { deduction, taxable, tax, payroll, payrollTotal, sourced: true };
}

/** State wage tax from the legacy single-filer table (unsourced states). */
export function computeLegacyStateTax(spec: LegacyStateSpec, adjustedWages: number): StateResult {
  const taxable = Math.max(0, adjustedWages - spec.stdDeduction);
  const tax = spec.brackets
    ? taxFromBrackets(
        taxable,
        spec.brackets.map((b) => ({ upTo: b.limit, rate: b.rate }))
      )
    : taxable * spec.rate;
  return { deduction: spec.stdDeduction, taxable, tax, payroll: [], payrollTotal: 0, sourced: false };
}

export interface PaycheckInput {
  /** Annual gross wages including bonus. */
  grossWages: number;
  /** Pre-tax deductions (401(k), health premiums) that reduce income-taxable wages. */
  preTaxDeductions?: number;
  /**
   * The part of `preTaxDeductions` paid through a Section 125 cafeteria plan
   * (employer health premiums). It also escapes FICA; the rest is treated as
   * 401(k) deferrals, which do not.
   */
  cafeteriaDeductions?: number;
  filingStatus?: FilingStatus;
  /** Sourced spec, or legacy spec, or null for a no-tax state. */
  state: StateTaxSpec | LegacyStateSpec | null;
}

export interface PaycheckResult {
  grossWages: number;
  preTaxDeductions: number;
  adjustedWages: number;
  federal: FederalResult;
  fica: FicaResult;
  state: StateResult;
  totalTax: number;
  net: number;
  perPaycheck: { weekly: number; biweekly: number; semimonthly: number; monthly: number };
  effectiveRate: number;
}

/**
 * States whose wage base differs from the federal one for pre-tax deductions:
 *  - Pennsylvania taxes 401(k) deferrals when they are made (PA Dept. of
 *    Revenue REV-415: salary-reduction contributions "are taxable to employees
 *    and should be included in Pennsylvania gross wages").
 *  - New Jersey excludes 401(k) deferrals but taxes Section 125 premiums (NJ
 *    Division of Taxation, Technical Bulletin TB-39(R)).
 */
export function stateTaxableWages(stateCode: string | undefined, grossWages: number, deferrals: number, cafeteria: number): number {
  if (stateCode === 'PA') return Math.max(0, grossWages - cafeteria);
  if (stateCode === 'NJ') return Math.max(0, grossWages - deferrals);
  return Math.max(0, grossWages - deferrals - cafeteria);
}

/** Non-negative finite number: blank, negative or NaN inputs count as 0. */
const clean = (n: number | undefined): number => (Number.isFinite(n) ? Math.max(0, n as number) : 0);

function isSourcedSpec(s: StateTaxSpec | LegacyStateSpec): s is StateTaxSpec {
  return (s as StateTaxSpec).wageTax !== undefined;
}

export function computePaycheck(input: PaycheckInput): PaycheckResult {
  const filingStatus = input.filingStatus ?? 'single';
  const grossWages = clean(input.grossWages);
  // You cannot defer more than you are paid.
  const preTaxDeductions = Math.min(grossWages, clean(input.preTaxDeductions));
  const cafeteria = Math.min(preTaxDeductions, clean(input.cafeteriaDeductions));
  const adjustedWages = Math.max(0, grossWages - preTaxDeductions);

  const federal = computeFederalTax(adjustedWages, filingStatus);
  const fica = computeFica(grossWages - cafeteria, filingStatus);
  const state: StateResult = input.state
    ? isSourcedSpec(input.state)
      ? computeSourcedStateTax(
          input.state,
          stateTaxableWages(input.state.code, grossWages, preTaxDeductions - cafeteria, cafeteria),
          grossWages,
          filingStatus,
          federal.tax,
          cafeteria
        )
      : computeLegacyStateTax(input.state, adjustedWages)
    : { deduction: 0, taxable: 0, tax: 0, payroll: [], payrollTotal: 0, sourced: true };

  const totalTax = federal.tax + fica.total + state.tax + state.payrollTotal;
  const net = grossWages - totalTax - preTaxDeductions;
  return {
    grossWages,
    preTaxDeductions,
    adjustedWages,
    federal,
    fica,
    state,
    totalTax,
    net,
    perPaycheck: { weekly: net / 52, biweekly: net / 26, semimonthly: net / 24, monthly: net / 12 },
    effectiveRate: grossWages > 0 ? totalTax / grossWages : 0,
  };
}

/** Salaries used for the server-rendered take-home table on state pages. */
export const TABLE_SALARIES = [40000, 60000, 80000, 100000, 150000] as const;
