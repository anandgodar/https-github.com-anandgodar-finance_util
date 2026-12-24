import type { StateTaxSpec } from './types';

const RETRIEVED = '2026-12-24';

const RI_2026 = {
  source: 'Rhode Island Division of Taxation, Advisory 2025-22, inflation-adjusted amounts for tax year 2026: one rate schedule for all filers, standard deduction, $5,250 exemption, phase-out from $261,000 to $290,800',
  sourceUrl: 'https://tax.ri.gov/sites/g/files/xkgbur541/files/2025-11/ADV_2025_22_Inflation_Adjustments.pdf',
  retrievedAt: RETRIEVED,
};

const RI_TDI = {
  source: 'Rhode Island Department of Labor and Training, 2026 UI and TDI tax rates — TDI contribution rate 1.1% for 2026; TDI taxable wage base $100,000',
  sourceUrl: 'https://dlt.ri.gov/press-releases/2026-tax-rates-unemployment-insurance-and-temporary-disability-insurance',
  retrievedAt: RETRIEVED,
};

const RI_BRACKETS = [
  { upTo: 82050, rate: 0.0375 },
  { upTo: 186450, rate: 0.0475 },
  { upTo: null, rate: 0.0599 },
];

export const RHODE_ISLAND: StateTaxSpec = {
  code: 'RI',
  slug: 'rhode-island',
  name: 'Rhode Island',
  taxYear: 2026,
  rateLead: '3.75%–5.99% tax + 1.1% TDI',
  summary:
    'Rhode Island taxes income at 3.75% up to $82,050, 4.75% up to $186,450 and 5.99% above — one schedule for every filing status — after an $11,200 standard deduction and $5,250 exemption for a single filer; employees also pay 1.1% of the first $100,000 of wages for Temporary Disability Insurance in 2026.',
  wageTax: { kind: 'brackets', single: RI_BRACKETS, married: RI_BRACKETS, hoh: RI_BRACKETS, ...RI_2026 },
  deduction: {
    kind: 'standard',
    single: 16450,
    married: 32900,
    hoh: 22050,
    // Standard deduction + one exemption (two jointly), reduced to 80/60/40/20/0% for each $7,450 (or part) of income above $261,000.
    tiers: [
      { upTo: 261000, single: 16450, married: 32900, hoh: 22050 },
      { upTo: 268450, single: 13160, married: 26320, hoh: 17640 },
      { upTo: 275900, single: 9870, married: 19740, hoh: 13230 },
      { upTo: 283350, single: 6580, married: 13160, hoh: 8820 },
      { upTo: 290800, single: 3290, married: 6580, hoh: 4410 },
      { upTo: null, single: 0, married: 0, hoh: 0 },
    ],
    ...RI_2026,
  },
  payrollDeductions: [{ id: 'ri-tdi', label: 'Temporary Disability Insurance', rate: 0.011, wageBase: 100000, ...RI_TDI }],
  lines: [
    {
      label: 'Rhode Island state income tax',
      rateText: '3.75% / 4.75% / 5.99%',
      computed: true,
      detail: 'Taxable income up to $82,050 is taxed at 3.75%, $82,050 to $186,450 at 4.75% and above that at 5.99%, for every filing status. Rhode Island adjusts the thresholds each year.',
      ...RI_2026,
    },
    {
      label: 'Standard deduction and exemption',
      rateText: '$11,200 + $5,250 single / $22,400 + $10,500 joint / $16,800 + $5,250 head of household',
      computed: true,
      detail:
        'Both phase out once modified federal AGI exceeds $261,000: for each $7,450 or part of the excess the allowed share falls to 80%, 60%, 40% and 20%, and nothing is allowed above $290,800. Dependents\' exemptions are not counted here.',
      ...RI_2026,
    },
    {
      label: 'Temporary Disability Insurance',
      rateText: '1.1% of wages to $100,000 (2026)',
      computed: true,
      detail: 'The TDI rate falls from 1.3% in 2025 to 1.1% in 2026 while the wage base rises from $89,200 to $100,000, so the maximum is $1,100 a year. On $60,000 it is $660.',
      ...RI_TDI,
    },
  ],
  notes: [
    {
      title: 'One schedule for everyone',
      body:
        'Rhode Island uses the same three brackets for single, joint and head-of-household returns; only the standard deduction and number of exemptions differ. A single filer on $60,000 has $43,550 of taxable income and owes 3.75% of it, about $1,633.',
      ...RI_2026,
    },
    {
      title: 'TDI is employee-paid',
      body:
        'Rhode Island\'s Temporary Disability Insurance is a payroll contribution withheld from wages. For 2026 the Department of Labor and Training cut the rate to 1.1% and raised the taxable wage base to $100,000.',
      ...RI_TDI,
    },
    {
      title: 'The $261,000 cliff steps',
      body:
        'Rhode Island takes the standard deduction and exemption away in five steps, not gradually. One dollar over $261,000 of modified federal income costs a single filer 20% of the combined $16,450, or $3,290 of deduction, which is about $197 of tax at 5.99%. The same loss repeats every $7,450 until nothing is left above $290,800.',
      ...RI_2026,
    },
  ],
  neighbors: [
    { slug: 'massachusetts', name: 'Massachusetts', why: 'borders Rhode Island; 5% plus surtax and PFML' },
    { slug: 'connecticut', name: 'Connecticut', why: 'borders Rhode Island; 2%–6.99% plus Paid Leave' },
    { slug: 'new-york', name: 'New York', why: 'Northeast comparison; 3.9%–10.9%' },
    { slug: 'new-hampshire', name: 'New Hampshire', why: 'New England; no tax on wages' },
  ],
  _meta: {
    taxYear: 2026,
    retrievedAt: RETRIEVED,
    description:
      'Rhode Island 2026 rate schedule, standard deduction, exemption and phase-out from Division of Taxation Advisory 2025-22; 2026 TDI 1.1% to $100,000 from the Department of Labor and Training.',
  },
};
