/**
 * Child Tax Credit rules for tax years 2025 and 2026 (the amounts are the
 * same in both years), shared by the ChildTaxCreditCalculator island and the
 * server-rendered prose on /child-tax-credit-calculator/.
 *
 * Sources (checked 2026-12-10):
 *  - $2,200 credit and $1,700 refundable cap for 2026: IRS Rev. Proc. 2025-32,
 *    sec. 4.05 (IRB 2025-45). For 2025: 2025 Schedule 8812 instructions,
 *    What's New ("increased to $2,200"; ACTC "$1,700").
 *  - Phase-out: modified AGI over $400,000 (married filing jointly) or
 *    $200,000 (all other statuses); the excess is rounded UP to the next
 *    $1,000 and the credit drops by 5% of it, i.e. $50 per $1,000
 *    (2026 Schedule 8812, lines 10-11).
 *  - Refundable part (ACTC): the smaller of the credit left after phase-out,
 *    $1,700 x qualifying children, and 15% of earned income over $2,500
 *    (2026 Schedule 8812, lines 16a-20). This assumes the credit is not
 *    already used up against income tax; see `computeCtc`.
 *  - Credit for other dependents: $500 each (2026 Schedule 8812, line 7).
 *  - EITC limits for 2026 (completed phase-out amounts, investment income
 *    cap $12,200): Rev. Proc. 2025-32, sec. 4.06.
 */

export type CtcFilingStatus = 'single' | 'married' | 'hoh';

export const CTC_RULES = {
  taxYears: [2025, 2026] as const,
  perChild: 2200,
  refundablePerChild: 1700,
  otherDependent: 500,
  phaseOutThreshold: { single: 200000, married: 400000, hoh: 200000 } as Record<CtcFilingStatus, number>,
  phaseOutPerThousand: 50,
  earnedIncomeFloor: 2500,
  refundableRate: 0.15,
  sources: [
    { label: 'IRS Rev. Proc. 2025-32, sec. 4.05 (2026 credit and refundable amounts)', url: 'https://www.irs.gov/irb/2025-45_IRB' },
    { label: 'IRS 2026 Schedule 8812 (Form 1040)', url: 'https://www.irs.gov/pub/irs-pdf/f1040s8.pdf' },
    { label: 'IRS 2025 Instructions for Schedule 8812', url: 'https://www.irs.gov/pub/irs-pdf/i1040s8.pdf' },
  ],
};

/** 2026 EITC: income at which the credit reaches zero, by qualifying children (Rev. Proc. 2025-32 sec. 4.06). */
export const EITC_2026_COMPLETED_PHASEOUT: Record<'married' | 'other', [number, number, number, number]> = {
  married: [26820, 58863, 65899, 70244],
  other: [19540, 51593, 58629, 62974],
};
export const EITC_2026_INVESTMENT_INCOME_LIMIT = 12200;

export interface CtcInput {
  children: number;
  otherDependents: number;
  filingStatus: CtcFilingStatus;
  magi: number;
  /** Earned income (wages, net self-employment). Defaults to MAGI. */
  earnedIncome?: number;
}

export interface CtcResult {
  baseCtc: number;
  baseOdc: number;
  baseTotal: number;
  threshold: number;
  /** Excess over the threshold rounded up to the next $1,000. */
  roundedExcess: number;
  reduction: number;
  /** Credit after phase-out (CTC + ODC). */
  credit: number;
  /** Most that can be paid as a refund (ACTC) if the credit exceeds your income tax. */
  maxRefundable: number;
  /** The rest, usable only against income tax. */
  nonRefundable: number;
  eitcLimit: number;
  eitcPossible: boolean;
}

const clampInt = (n: number) => Math.max(0, Math.floor(Number.isFinite(n) ? n : 0));

/**
 * Lowest whole-dollar MAGI at which the credit for `children` qualifying
 * children (and no other dependents) is fully phased out. Because Schedule
 * 8812 rounds the excess UP to the next $1,000, the final $50 step is taken
 * as soon as MAGI is $1 over the last full $1,000 before the credit runs out:
 * one child ($2,200 = 44 steps) is gone from $243,001 single, not $244,000.
 */
export function ctcGoneAtMagi(children: number, filingStatus: CtcFilingStatus): number {
  const steps = Math.ceil((clampInt(children) * CTC_RULES.perChild) / CTC_RULES.phaseOutPerThousand);
  return CTC_RULES.phaseOutThreshold[filingStatus] + (steps - 1) * 1000 + 1;
}

export function computeCtc(input: CtcInput): CtcResult {
  const children = clampInt(input.children);
  const others = clampInt(input.otherDependents);
  const magi = Math.max(0, input.magi || 0);
  const earned = Math.max(0, input.earnedIncome ?? magi);

  const baseCtc = children * CTC_RULES.perChild;
  const baseOdc = others * CTC_RULES.otherDependent;
  const baseTotal = baseCtc + baseOdc;

  const threshold = CTC_RULES.phaseOutThreshold[input.filingStatus];
  const excess = Math.max(0, magi - threshold);
  const roundedExcess = Math.ceil(excess / 1000) * 1000;
  const reduction = (roundedExcess / 1000) * CTC_RULES.phaseOutPerThousand;
  const credit = Math.max(0, baseTotal - reduction);

  // Schedule 8812: line 14 is the part of the credit used against income
  // tax; line 16a (credit minus line 14) is what can become refundable. With
  // no tax to absorb it, the refundable amount is the smallest of the credit,
  // $1,700 x children (line 16b) and 15% of earned income over $2,500
  // (lines 18a-20). Any income tax you owe uses the credit up first.
  const earnedCap = Math.max(0, earned - CTC_RULES.earnedIncomeFloor) * CTC_RULES.refundableRate;
  const maxRefundable = Math.min(credit, children * CTC_RULES.refundablePerChild, earnedCap);

  const eitcKids = Math.min(children, 3);
  const eitcLimit = EITC_2026_COMPLETED_PHASEOUT[input.filingStatus === 'married' ? 'married' : 'other'][eitcKids];
  const eitcPossible = earned > 0 && magi < eitcLimit && earned < eitcLimit;

  return {
    baseCtc,
    baseOdc,
    baseTotal,
    threshold,
    roundedExcess,
    reduction,
    credit,
    maxRefundable,
    nonRefundable: credit - maxRefundable,
    eitcLimit,
    eitcPossible,
  };
}
