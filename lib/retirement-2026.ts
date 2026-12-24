/**
 * Retirement account comparison for tax year 2026, shared by the
 * RetirementOptimizer island and the server-rendered prose on
 * /retirement-account-optimizer/.
 *
 * Sources (checked 2026-12-24):
 *  - Contribution limits, catch-ups, Roth and traditional IRA phase-outs, the
 *    $72,000 annual additions limit and $360,000 compensation cap: IRS Notice
 *    2025-67. The 2027 figures: IRS Notice 2026-66 and IR-2026-136.
 *  - Roth catch-up rule: from 2026, catch-ups must be Roth if prior-year FICA
 *    wages from the employer were over $150,000 (same notice). The income
 *    entered here stands in for those wages.
 *  - Social Security formula: 90% / 32% / 15% of average indexed monthly
 *    earnings with the 2026 bend points $1,286 and $7,749 (SSA, Office of the
 *    Chief Actuary, bend points table).
 *
 * Everything is in today's dollars: the return is after inflation, and the
 * contribution stays level in real terms (the IRS limits are indexed too).
 */
import { FICA_2026 } from './state-tax-2026/federal';

export const RETIREMENT_LIMITS_2026 = {
  k401: 24500,
  k401CatchUp: 8000,
  /** Ages 60 to 63, instead of the regular catch-up. */
  k401CatchUp60to63: 11250,
  ira: 7500,
  iraCatchUp: 1100,
  /** Above this much of last year's FICA wages from the employer, catch-ups must be Roth. */
  rothCatchUpWages: 150000,
  annualAdditions: 72000,
  compensationCap: 360000,
  rothPhaseOut: { single: [153000, 168000], married: [242000, 252000] } as Record<RetirementFiling, [number, number]>,
  /** Traditional IRA deduction, contributor covered by a workplace plan. */
  deductionPhaseOut: { single: [81000, 91000], married: [129000, 149000] } as Record<RetirementFiling, [number, number]>,
};

export const RETIREMENT_LIMITS_2027 = { k401: 25500, k401CatchUp: 8500, k401CatchUp60to63: 11750, ira: 7500, iraCatchUp: 1100 };

export const SS_BEND_POINTS_2026 = [1286, 7749] as const;

/** 'single' also covers head of household; both share the IRA phase-outs. */
export type RetirementFiling = 'single' | 'married';

export interface RetirementInput {
  age: number;
  retirementAge: number;
  income: number;
  currentSavings: number;
  monthlyContribution: number;
  /** Employer match: dollar for dollar on contributions up to this % of pay. */
  matchPct: number;
  /** Federal marginal rate, %, now and in retirement. */
  taxBracket: number;
  /** Annual return after inflation, %. */
  realReturn: number;
  annualExpenses: number;
  filing: RetirementFiling;
}

export interface AccountResult {
  /** Your own yearly contribution after the limits. */
  contribution: number;
  match: number;
  /** Part of the contribution that lowers this year's tax. */
  deductible: number;
  taxSavings: number;
  /** What the contribution costs your take-home pay each year. */
  netCost: number;
  /** After-tax balance at retirement, existing savings included. */
  afterTaxValue: number;
}

export interface RetirementResult {
  years: number;
  k401Limit: number;
  iraLimit: number;
  k401: AccountResult;
  traditionalIra: AccountResult;
  rothIra: AccountResult;
  /** Existing savings at retirement after tax (treated as pre-tax money). */
  existingAfterTax: number;
  /** Estimated Social Security benefit at full retirement age, per year. */
  socialSecurity: number;
  target: number;
  bestAfterTax: number;
  readinessPct: number;
}

const clean = (n: number) => (Number.isFinite(n) ? Math.max(0, n) : 0);

export function k401LimitForAge(age: number): number {
  const L = RETIREMENT_LIMITS_2026;
  if (age >= 60 && age <= 63) return L.k401 + L.k401CatchUp60to63;
  return age >= 50 ? L.k401 + L.k401CatchUp : L.k401;
}

export const iraLimitForAge = (age: number) =>
  RETIREMENT_LIMITS_2026.ira + (age >= 50 ? RETIREMENT_LIMITS_2026.iraCatchUp : 0);

/** IRA amount left after an income phase-out: rounded up to $10, at least $200 until it reaches zero (26 U.S.C. 219(g)(2)). */
export function phasedIraLimit(limit: number, magi: number, [from, to]: [number, number]): number {
  if (magi <= from) return limit;
  if (magi >= to) return 0;
  const reduced = Math.ceil(((limit * (to - magi)) / (to - from)) / 10 - 1e-9) * 10;
  return Math.min(limit, Math.max(200, reduced));
}

/** Social Security primary insurance amount for a career at today's `income`, per year. */
export function estimateSocialSecurity(income: number): number {
  const aime = Math.min(clean(income), FICA_2026.socialSecurity.wageBase) / 12;
  const [b1, b2] = SS_BEND_POINTS_2026;
  const pia = 0.9 * Math.min(aime, b1) + 0.32 * Math.max(0, Math.min(aime, b2) - b1) + 0.15 * Math.max(0, aime - b2);
  return pia * 12;
}

/** Future value of a level monthly deposit; safe at a 0% return. */
function futureValue(monthly: number, monthlyRate: number, months: number): number {
  if (months <= 0) return 0;
  return monthlyRate === 0 ? monthly * months : monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
}

export function computeRetirement(input: RetirementInput): RetirementResult {
  const L = RETIREMENT_LIMITS_2026;
  const age = clean(input.age);
  const income = clean(input.income);
  const years = Math.max(0, clean(input.retirementAge) - age);
  const months = Math.round(years * 12);
  const annualReturn = Number.isFinite(input.realReturn) ? Math.max(-99, input.realReturn) / 100 : 0;
  const monthlyRate = Math.pow(1 + annualReturn, 1 / 12) - 1;
  const t = Math.min(100, clean(input.taxBracket)) / 100;
  const grow = (yearly: number) => futureValue(yearly / 12, monthlyRate, months);
  // You cannot contribute more than you earn.
  const desired = Math.min(clean(input.monthlyContribution) * 12, income);

  const existingAfterTax = clean(input.currentSavings) * Math.pow(1 + monthlyRate, months) * (1 - t);

  // 401(k): the match sits on top of your own limit, inside the $72,000 cap.
  const k401Limit = k401LimitForAge(age);
  const own401k = Math.min(desired, k401Limit);
  const matchable = (Math.min(income, L.compensationCap) * clean(input.matchPct)) / 100;
  const match = Math.min(own401k, matchable, Math.max(0, L.annualAdditions - Math.min(own401k, L.k401)));
  // Higher earners' catch-up goes in as Roth: no deduction now, no tax later.
  const k401PreTax = age >= 50 && income > L.rothCatchUpWages ? Math.min(own401k, L.k401) : own401k;
  const k401: AccountResult = {
    contribution: own401k,
    match,
    deductible: k401PreTax,
    taxSavings: k401PreTax * t,
    netCost: own401k - k401PreTax * t,
    afterTaxValue: existingAfterTax + grow(k401PreTax + match) * (1 - t) + grow(own401k - k401PreTax),
  };

  // Traditional IRA: a match means a workplace plan covers you, so the
  // deduction phases out with income; money that was not deducted comes back
  // tax-free and only its growth is taxed.
  const iraLimit = iraLimitForAge(age);
  const ownIra = Math.min(desired, iraLimit);
  const covered = clean(input.matchPct) > 0;
  const deductible = covered ? Math.min(ownIra, phasedIraLimit(iraLimit, income, L.deductionPhaseOut[input.filing])) : ownIra;
  const iraBalance = grow(ownIra);
  const basis = (ownIra - deductible) * years;
  const traditionalIra: AccountResult = {
    contribution: ownIra,
    match: 0,
    deductible,
    taxSavings: deductible * t,
    netCost: ownIra - deductible * t,
    afterTaxValue: existingAfterTax + iraBalance - Math.max(0, iraBalance - basis) * t,
  };

  const ownRoth = Math.min(desired, phasedIraLimit(iraLimit, income, L.rothPhaseOut[input.filing]));
  const rothIra: AccountResult = {
    contribution: ownRoth,
    match: 0,
    deductible: 0,
    taxSavings: 0,
    netCost: ownRoth,
    afterTaxValue: existingAfterTax + grow(ownRoth),
  };

  const target = clean(input.annualExpenses) * 25;
  const bestAfterTax = Math.max(k401.afterTaxValue, traditionalIra.afterTaxValue, rothIra.afterTaxValue);
  return {
    years,
    k401Limit,
    iraLimit,
    k401,
    traditionalIra,
    rothIra,
    existingAfterTax,
    socialSecurity: estimateSocialSecurity(income),
    target,
    bestAfterTax,
    readinessPct: target > 0 ? (bestAfterTax / target) * 100 : 100,
  };
}
