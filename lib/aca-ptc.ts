/**
 * ACA premium tax credit rules, shared by the ACASubsidyCalculator island and
 * the server-rendered prose on /aca-health-insurance-subsidy-calculator/, so
 * both show the same numbers.
 *
 * Every figure here is read from a primary source (checked 2026-12-10):
 *  - Applicable percentage tables: IRS Rev. Proc. 2025-25 sec. 3.01 (2026
 *    coverage) and Rev. Proc. 2026-26 sec. 3.01 (2027 coverage).
 *  - Poverty guidelines: HHS, Federal Register Vol. 90 No. 11 (17 Jan 2025)
 *    and Vol. 91 No. 10 (15 Jan 2026). Alaska and Hawaii have their own.
 *  - Premium tax credits for a coverage year use the PRIOR year's guidelines
 *    ("For 2026, the 2025 federal poverty lines are used", 2026 Form 8962
 *    instructions, draft of 20 Oct 2026). Medicaid uses the current year's.
 *  - No credit above 400% FPL and no repayment cap from tax year 2026 on
 *    (2026 Form 8962 instructions, What's New): the ARPA/IRA enhanced credit
 *    ended after 2025 and no extension had been enacted when these were read.
 */

export type CoverageYear = 2026 | 2027;
/** [from % FPL, to % FPL, initial applicable %, final applicable %] */
export type Band = [number, number, number, number];
type Region = 'contiguous' | 'alaska' | 'hawaii';
type Guideline = { base: number; add: number };

/** HHS poverty guidelines: first person + each additional person. */
export const POVERTY_GUIDELINES: Record<2025 | 2026, Record<Region, Guideline> & { source: string; sourceUrl: string }> = {
  2025: {
    contiguous: { base: 15650, add: 5500 },
    alaska: { base: 19550, add: 6880 },
    hawaii: { base: 17990, add: 6330 },
    source: 'HHS 2025 poverty guidelines, Federal Register Vol. 90 No. 11 (17 Jan 2025)',
    sourceUrl: 'https://www.govinfo.gov/content/pkg/FR-2025-01-17/html/2025-01377.htm',
  },
  2026: {
    contiguous: { base: 15960, add: 5680 },
    alaska: { base: 19950, add: 7100 },
    hawaii: { base: 18360, add: 6530 },
    source: 'HHS 2026 poverty guidelines, Federal Register Vol. 91 No. 10 (15 Jan 2026)',
    sourceUrl: 'https://www.govinfo.gov/content/pkg/FR-2026-01-15/html/2026-00755.htm',
  },
};

export const COVERAGE_RULES: Record<CoverageYear, {
  ptcGuidelineYear: 2025 | 2026;
  /** Medicaid uses the current year's guidelines; 2027's are published in January 2027. */
  medicaidGuidelineYear: 2025 | 2026;
  revProc: string;
  revProcUrl: string;
  bands: Band[];
}> = {
  2026: {
    ptcGuidelineYear: 2025,
    medicaidGuidelineYear: 2026,
    revProc: 'Rev. Proc. 2025-25',
    revProcUrl: 'https://www.irs.gov/pub/irs-drop/rp-25-25.pdf',
    bands: [[0, 133, 2.1, 2.1], [133, 150, 3.14, 4.19], [150, 200, 4.19, 6.6], [200, 250, 6.6, 8.44], [250, 300, 8.44, 9.96], [300, 400, 9.96, 9.96]],
  },
  2027: {
    ptcGuidelineYear: 2026,
    medicaidGuidelineYear: 2026,
    revProc: 'Rev. Proc. 2026-26',
    revProcUrl: 'https://www.irs.gov/pub/irs-drop/rp-26-26.pdf',
    bands: [[0, 133, 2.15, 2.15], [133, 150, 3.23, 4.3], [150, 200, 4.3, 6.78], [200, 250, 6.78, 8.66], [250, 300, 8.66, 10.22], [300, 400, 10.22, 10.22]],
  },
};

export const DEFAULT_COVERAGE_YEAR: CoverageYear = 2027;

const regionFor = (stateCode?: string): Region =>
  stateCode === 'AK' ? 'alaska' : stateCode === 'HI' ? 'hawaii' : 'contiguous';

/** Poverty guideline in dollars for a household (48 states + DC unless AK/HI). */
export function povertyLine(guidelineYear: 2025 | 2026, size: number, stateCode?: string): number {
  const g = POVERTY_GUIDELINES[guidelineYear][regionFor(stateCode)];
  return g.base + Math.max(0, Math.round(size || 1) - 1) * g.add;
}

/** The poverty line a coverage year's premium tax credit is measured against. */
export const ptcPovertyLine = (year: CoverageYear, size: number, stateCode?: string) =>
  povertyLine(COVERAGE_RULES[year].ptcGuidelineYear, size, stateCode);

/**
 * Applicable percentage for household income as % of FPL: linear within
 * each band, as the Rev. Procs. prescribe. null above 400% (no credit).
 */
export function applicablePercentage(fplPct: number, bands: Band[]): number | null {
  if (fplPct > 400) return null;
  const band = bands.find(([, to]) => fplPct < to) ?? bands[bands.length - 1];
  const [from, to, start, end] = band;
  if (to === from || start === end) return start;
  const position = Math.max(0, Math.min(1, (fplPct - from) / (to - from)));
  return start + (end - start) * position;
}

export interface CreditResult {
  povertyLine: number;
  fplPct: number;
  /** Applicable percentage, or null when no credit (below 100% or above 400% FPL). */
  applicablePct: number | null;
  expectedAnnual: number;
  expectedMonthly: number;
  /** Credit, only when a benchmark premium is supplied. */
  creditAnnual: number | null;
  creditMonthly: number | null;
  /** Benchmark premium left to pay after the credit, monthly. */
  netBenchmarkMonthly: number | null;
}

/**
 * Premium tax credit = benchmark (second-lowest-cost Silver) premium minus
 * the expected contribution (household income x applicable percentage),
 * never below zero. Below 100% FPL there is generally no credit.
 */
export function computePremiumCredit(input: {
  income: number;
  size: number;
  year: CoverageYear;
  stateCode?: string;
  benchmarkMonthly?: number | null;
}): CreditResult {
  const line = ptcPovertyLine(input.year, input.size, input.stateCode);
  const fplPct = line > 0 ? (Math.max(0, input.income || 0) / line) * 100 : 0;
  // Form 8962 drops the decimals of the percentage before looking up the
  // applicable figure (3.997 -> 399), and only income strictly above 4.0 x the
  // poverty line counts as over 400% (2026 instructions, Worksheet 2). The
  // figure itself is listed to four decimals (0.01%) in Table 2.
  const looked = fplPct < 100 || fplPct > 400 ? null : applicablePercentage(Math.floor(fplPct + 1e-9), COVERAGE_RULES[input.year].bands);
  const applicablePct = looked === null ? null : Math.round(looked * 100) / 100;
  const expectedAnnual = applicablePct === null ? 0 : (Math.max(0, input.income || 0) * applicablePct) / 100;
  const benchmark = input.benchmarkMonthly && input.benchmarkMonthly > 0 ? input.benchmarkMonthly : null;
  const creditAnnual = benchmark === null ? null : applicablePct === null ? 0 : Math.max(0, benchmark * 12 - expectedAnnual);
  return {
    povertyLine: line,
    fplPct,
    applicablePct,
    expectedAnnual,
    expectedMonthly: expectedAnnual / 12,
    creditAnnual,
    creditMonthly: creditAnnual === null ? null : creditAnnual / 12,
    netBenchmarkMonthly: benchmark === null || creditAnnual === null ? null : Math.max(0, benchmark - creditAnnual / 12),
  };
}

/** Income at which the credit ends (400% FPL) for a household. */
export const cliffIncome = (year: CoverageYear, size: number, stateCode?: string) => ptcPovertyLine(year, size, stateCode) * 4;
