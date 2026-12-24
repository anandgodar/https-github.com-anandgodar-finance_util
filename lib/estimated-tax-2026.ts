/**
 * 2026 federal estimated tax (Form 1040-ES) for a sole proprietor, shared by
 * the QuarterlyTaxCalculator island and the server-rendered prose on
 * /quarterly-estimated-tax-calculator/, so both show the same numbers.
 *
 * Sources (checked 2026-12-10):
 *  - Brackets, standard deduction: lib/state-tax-2026/federal.ts
 *    (IRS Rev. Proc. 2025-32); the 2026 Form 1040-ES worksheet repeats the
 *    $16,100 / $32,200 / $24,150 standard deductions and the $184,500
 *    social security wage base.
 *  - Self-employment tax: 92.35% of net earnings; 12.4% up to the wage base
 *    less W-2 social security wages, 2.9% Medicare on all (Schedule SE). Half
 *    of it is deducted from income. Additional Medicare Tax 0.9% above
 *    $200,000 / $250,000 joint (IRS Topic 751).
 *  - Qualified business income deduction: 20%, limited to 20% of taxable
 *    income; applied only below the 2026 threshold ($201,750; $403,500 joint,
 *    Rev. Proc. 2025-32 sec. 4.26). Above it the W-2-wage and service-business
 *    limits can cut it, so it is left out (the estimate then runs high).
 *    From 2026 a taxpayer with at least $1,000 of active QBI gets at least
 *    $400 (26 U.S.C. 199A(i)).
 *  - A net loss is carried into AGI (Schedule C loss offsets W-2 pay); no SE
 *    tax is due on it. The section 461(l) excess-loss limit is not modeled.
 *  - Required annual payment: the smaller of 90% of 2026 tax or 100% of 2025
 *    tax (110% if 2025 AGI was over $150,000); no estimates are required if
 *    you expect to owe under $1,000 after withholding (2026 Form 1040-ES).
 *  - Due dates: 15 Apr 2026, 15 Jun 2026, 15 Sep 2026, 15 Jan 2027
 *    (2026 Form 1040-ES). The January payment is not needed if the 2026
 *    return is filed and fully paid by 1 Feb 2027.
 *  - Underpayment rate, set each quarter: 6% Apr-Jun 2026, 7% Jul-Sep and
 *    Oct-Dec 2026 (IRS quarterly interest rates page), 8% Jan-Mar 2027 (IRS
 *    release IR-2026-144, 24 Nov 2026). Later quarters are not yet announced.
 */

import { FEDERAL_2026, FICA_2026 } from './state-tax-2026/federal';
import { taxFromBrackets } from './paycheck-engine';
import type { FilingStatus } from './state-tax-2026/types';

export const ESTIMATED_TAX_2026 = {
  taxYear: 2026,
  seNetEarningsFactor: 0.9235,
  seSocialSecurityRate: 0.124,
  seMedicareRate: 0.029,
  qbiRate: 0.2,
  qbiMinimumDeduction: 400,
  qbiMinimumIncome: 1000,
  qbiThreshold: { single: 201750, married: 403500, hoh: 201750 } as Record<FilingStatus, number>,
  currentYearPct: 0.9,
  priorYearPct: 1.0,
  priorYearHighPct: 1.1,
  highIncomeAgi: 150000,
  minimumOwed: 1000,
  dueDates: [
    { quarter: 'Q1', period: 'Jan 1 - Mar 31', due: 'April 15, 2026', iso: '2026-04-15' },
    { quarter: 'Q2', period: 'Apr 1 - May 31', due: 'June 15, 2026', iso: '2026-06-15' },
    { quarter: 'Q3', period: 'Jun 1 - Aug 31', due: 'September 15, 2026', iso: '2026-09-15' },
    { quarter: 'Q4', period: 'Sep 1 - Dec 31', due: 'January 15, 2027', iso: '2027-01-15' },
  ],
  underpaymentRates: [
    { period: 'April-June 2026', rate: 0.06 },
    { period: 'July-December 2026', rate: 0.07 },
    { period: 'January-March 2027', rate: 0.08 },
  ],
  /** Plain-text summary of underpaymentRates for page copy. */
  underpaymentRatesText: '6% a year for April-June 2026, 7% for July-December 2026 and 8% for January-March 2027 (the IRS resets it every quarter)',
  sources: [
    { label: 'IRS 2026 Form 1040-ES', url: 'https://www.irs.gov/pub/irs-pdf/f1040es.pdf' },
    { label: 'IRS Publication 505 (2026), Tax Withholding and Estimated Tax', url: 'https://www.irs.gov/publications/p505' },
    { label: 'IRS Rev. Proc. 2025-32 (2026 brackets, standard deduction, QBI threshold)', url: 'https://www.irs.gov/irb/2025-45_IRB' },
    { label: 'IRS quarterly interest rates', url: 'https://www.irs.gov/payments/quarterly-interest-rates' },
    { label: 'IRS IR-2026-144: interest rates for the first quarter of 2027', url: 'https://www.irs.gov/newsroom/interest-rates-increase-for-the-first-quarter-of-2027' },
  ],
};

export interface EstimatedTaxInput {
  selfEmploymentIncome: number;
  businessExpenses: number;
  w2Income: number;
  /** Federal income tax withheld from W-2 pay for the year. */
  withholding: number;
  /** Total tax on the 2025 return (Form 1040 line 24). */
  priorYearTax: number;
  priorYearAgi: number;
  filingStatus: FilingStatus;
  /**
   * Self-employed health insurance plus SEP / solo 401(k) contributions
   * (Schedule 1). They reduce AGI and QBI but not self-employment tax, and
   * cannot exceed net profit less half the SE tax.
   */
  selfEmployedDeductions?: number;
}

export interface EstimatedTaxResult {
  netProfit: number;
  seEarnings: number;
  seTax: number;
  seTaxDeduction: number;
  selfEmployedDeductions: number;
  additionalMedicare: number;
  agi: number;
  standardDeduction: number;
  qbiDeduction: number;
  qbiApplied: boolean;
  taxableIncome: number;
  incomeTax: number;
  /** Income tax + SE tax + Additional Medicare Tax (no credits). */
  totalTax: number;
  currentYearTarget: number;
  priorYearTarget: number;
  priorYearPct: number;
  /** Smaller of the two safe harbors. */
  requiredAnnual: number;
  /** Required annual payment minus withholding, never below zero. */
  estimatedPaymentsNeeded: number;
  quarterly: number;
  /** Expected balance after withholding is under $1,000: no estimates required. */
  belowMinimum: boolean;
}

export function computeEstimatedTax(input: EstimatedTaxInput): EstimatedTaxResult {
  const R = ESTIMATED_TAX_2026;
  const fs = input.filingStatus;
  const w2 = Math.max(0, input.w2Income || 0);
  const profitOrLoss = Math.max(0, input.selfEmploymentIncome || 0) - Math.max(0, input.businessExpenses || 0);
  const netProfit = Math.max(0, profitOrLoss);

  // Schedule SE (no SE tax under $400 of net earnings).
  const seEarnings = netProfit * R.seNetEarningsFactor;
  const ssRoom = Math.max(0, FICA_2026.socialSecurity.wageBase - w2);
  const seTax = seEarnings < 400 ? 0 : Math.min(seEarnings, ssRoom) * R.seSocialSecurityRate + seEarnings * R.seMedicareRate;
  const seTaxDeduction = seTax / 2;
  const additionalMedicare =
    Math.max(0, w2 + (seEarnings < 400 ? 0 : seEarnings) - FICA_2026.medicare.additionalThreshold[fs]) * FICA_2026.medicare.additionalRate;

  const selfEmployedDeductions = Math.min(Math.max(0, input.selfEmployedDeductions || 0), Math.max(0, netProfit - seTaxDeduction));
  const agi = Math.max(0, w2 + profitOrLoss - seTaxDeduction - selfEmployedDeductions);
  const standardDeduction = FEDERAL_2026.standardDeduction[fs];
  const beforeQbi = Math.max(0, agi - standardDeduction);
  const qbi = Math.max(0, netProfit - seTaxDeduction - selfEmployedDeductions);
  const qbiApplied = beforeQbi <= R.qbiThreshold[fs];
  const qbiFloor = qbi >= R.qbiMinimumIncome ? Math.min(R.qbiMinimumDeduction, beforeQbi) : 0;
  const qbiDeduction = qbiApplied ? Math.max(Math.min(qbi, beforeQbi) * R.qbiRate, qbiFloor) : 0;
  const taxableIncome = Math.max(0, beforeQbi - qbiDeduction);
  const incomeTax = taxFromBrackets(taxableIncome, FEDERAL_2026.brackets[fs]);
  const totalTax = incomeTax + seTax + additionalMedicare;

  const priorYearPct = (input.priorYearAgi || 0) > R.highIncomeAgi ? R.priorYearHighPct : R.priorYearPct;
  const currentYearTarget = totalTax * R.currentYearPct;
  const priorYearTarget = Math.max(0, input.priorYearTax || 0) * priorYearPct;
  const requiredAnnual = Math.min(currentYearTarget, priorYearTarget);
  const withholding = Math.max(0, input.withholding || 0);
  const estimatedPaymentsNeeded = Math.max(0, requiredAnnual - withholding);
  const belowMinimum = totalTax - withholding < R.minimumOwed;

  return {
    netProfit,
    seEarnings,
    seTax,
    seTaxDeduction,
    selfEmployedDeductions,
    additionalMedicare,
    agi,
    standardDeduction,
    qbiDeduction,
    qbiApplied,
    taxableIncome,
    incomeTax,
    totalTax,
    currentYearTarget,
    priorYearTarget,
    priorYearPct,
    requiredAnnual,
    estimatedPaymentsNeeded,
    quarterly: belowMinimum ? 0 : estimatedPaymentsNeeded / 4,
    belowMinimum,
  };
}
