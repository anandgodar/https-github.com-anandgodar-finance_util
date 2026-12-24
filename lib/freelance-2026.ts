/**
 * Freelance take-home for tax year 2026, shared by the FreelanceHub island and
 * the server-rendered prose on /freelance-profit-hub/ so both show the same
 * numbers. Twelve equal months are assumed.
 *
 * Federal tax: lib/estimated-tax-2026.ts (brackets, standard deduction, SE tax
 * on 92.35% of profit, QBI deduction). State tax: the sourced 2026 tables in
 * lib/state-tax-2026 applied to AGI, a rough guide because those tables model
 * wages. The W-2 comparison uses lib/paycheck-engine.ts.
 *
 * Retirement deduction cap: the solo 401(k) limit under age 50, $24,500 plus
 * 20% of profit after half the SE tax, at most $72,000 (IRS Notice 2025-67;
 * Pub. 560). Anything entered above it is still spent but not deducted.
 */
import { computeEstimatedTax, type EstimatedTaxResult } from './estimated-tax-2026';
import { computePaycheck, computeSourcedStateTax } from './paycheck-engine';
import { RETIREMENT_LIMITS_2026 } from './retirement-2026';
import type { FilingStatus, StateTaxSpec } from './state-tax-2026/types';

export interface FreelanceInput {
  monthlyRevenue: number;
  monthlyHours: number;
  /** Schedule C expenses: software, marketing, hardware, workspace. */
  monthlyExpenses: number;
  monthlyHealthInsurance: number;
  monthlyRetirement: number;
  filingStatus: FilingStatus;
  state?: StateTaxSpec;
}

export interface FreelanceResult {
  federal: EstimatedTaxResult;
  /** Annual figures. */
  federalIncomeTax: number;
  seTax: number;
  stateTax: number;
  totalTax: number;
  annualNet: number;
  /** Monthly cash left after tax, expenses, health insurance and retirement. */
  monthlyNet: number;
  monthlyTax: number;
  hourlyRate: number;
  /** Total tax as a share of revenue. */
  taxShareOfRevenue: number;
  /** W-2 salary with the same take-home pay, if that job covered the same health and retirement amounts. */
  equivalentSalary: number;
}

const clean = (n: number) => (Number.isFinite(n) ? Math.max(0, n) : 0);

/** Salary whose 2026 take-home pay equals `net` (no pre-tax deductions). */
export function salaryForNet(net: number, filingStatus: FilingStatus, state?: StateTaxSpec): number {
  if (!(net > 0)) return 0;
  const netOf = (s: number) => computePaycheck({ grossWages: s, filingStatus, state: state ?? null }).net;
  let lo = 0;
  let hi = net;
  while (netOf(hi) < net) hi *= 2;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (netOf(mid) < net) lo = mid;
    else hi = mid;
  }
  return hi;
}

export function computeFreelance(input: FreelanceInput): FreelanceResult {
  const revenue = clean(input.monthlyRevenue) * 12;
  const expenses = clean(input.monthlyExpenses) * 12;
  const health = clean(input.monthlyHealthInsurance) * 12;
  const retirement = clean(input.monthlyRetirement) * 12;
  const base = {
    selfEmploymentIncome: revenue,
    businessExpenses: expenses,
    w2Income: 0,
    withholding: 0,
    priorYearTax: 0,
    priorYearAgi: 0,
    filingStatus: input.filingStatus,
  };
  const before = computeEstimatedTax(base);
  const earned = Math.max(0, before.netProfit - before.seTaxDeduction);
  const retirementCap = Math.min(RETIREMENT_LIMITS_2026.k401 + 0.2 * earned, RETIREMENT_LIMITS_2026.annualAdditions, earned);
  const federal = computeEstimatedTax({ ...base, selfEmployedDeductions: health + Math.min(retirement, retirementCap) });

  const stateTax = input.state ? computeSourcedStateTax(input.state, federal.agi, 0, input.filingStatus, federal.incomeTax).tax : 0;
  const seTax = federal.seTax + federal.additionalMedicare;
  const totalTax = federal.incomeTax + seTax + stateTax;
  const annualNet = revenue - expenses - health - retirement - totalTax;
  const hours = clean(input.monthlyHours);
  return {
    federal,
    federalIncomeTax: federal.incomeTax,
    seTax,
    stateTax,
    totalTax,
    annualNet,
    monthlyNet: annualNet / 12,
    monthlyTax: totalTax / 12,
    hourlyRate: hours > 0 ? annualNet / 12 / hours : 0,
    taxShareOfRevenue: revenue > 0 ? totalTax / revenue : 0,
    equivalentSalary: salaryForNet(annualNet, input.filingStatus, input.state),
  };
}
