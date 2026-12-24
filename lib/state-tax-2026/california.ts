import type { StateTaxSpec } from './types';

const RETRIEVED = '2026-12-24';

const CA_RATE_SCHEDULE = {
  source: 'California Franchise Tax Board, Tax News October 2026: 2026 tax brackets after a 3.4% inflation adjustment',
  sourceUrl: 'https://www.ftb.ca.gov/about-ftb/newsroom/tax-news/2026/10.html',
  retrievedAt: RETRIEVED,
};

const CA_EDD_METHOD_B = {
  source: 'California EDD, 2026 Withholding Schedules — Method B (Exact Calculation Method)',
  sourceUrl: 'https://edd.ca.gov/siteassets/files/pdf_pub_ctr/26methb.pdf',
  retrievedAt: RETRIEVED,
};

const CA_STD_DEDUCTION = {
  source: 'California Franchise Tax Board, Tax News October 2026: 2026 standard deduction $5,900 / $11,800 and personal exemption credit $158',
  sourceUrl: 'https://www.ftb.ca.gov/about-ftb/newsroom/tax-news/2026/10.html',
  retrievedAt: RETRIEVED,
};

const CA_CREDIT_LIMIT = {
  source: 'California Franchise Tax Board, 2025 Form 540 booklet: exemption credits shrink once federal AGI passes $252,203 single, $504,411 joint or $378,310 head of household',
  sourceUrl: 'https://www.ftb.ca.gov/forms/2025/2025-540-booklet.html',
  retrievedAt: RETRIEVED,
};

const CA_SDI = {
  source: 'California EDD, Contribution Rates, Withholding Schedules, and Meals and Lodging Values (2026)',
  sourceUrl: 'https://edd.ca.gov/en/Payroll_Taxes/Rates_and_Withholding',
  retrievedAt: RETRIEVED,
};

const CA_SDI_WAGES = {
  source: 'California EDD, Determine Taxable Wages and Calculate Taxes (SB 951 removed the SDI wage limit from 1 Jan 2024)',
  sourceUrl: 'https://edd.ca.gov/en/Payroll_Taxes/Determine_Taxable_Wages',
  retrievedAt: RETRIEVED,
};

const CA_MHST = {
  source: 'California Franchise Tax Board, legislative analysis of SB 326 (describes the existing 1% Mental Health Services Tax on taxable income over $1 million)',
  sourceUrl: 'https://www.ftb.ca.gov/tax-pros/law/legislation/2023-2024/SB326-071323.pdf',
  retrievedAt: RETRIEVED,
};

const CA_SCHEDULE_S = {
  source: 'California Franchise Tax Board, 2025 Instructions for Schedule S, Other State Tax Credit',
  sourceUrl: 'https://www.ftb.ca.gov/forms/2025/2025-540-s-instructions.html',
  retrievedAt: RETRIEVED,
};

export const CALIFORNIA: StateTaxSpec = {
  code: 'CA',
  slug: 'california',
  name: 'California',
  taxYear: 2026,
  rateLead: '1%–12.3% tax + 1.3% SDI',
  summary:
    'California taxes wages on nine brackets from 1% to 12.3% (plus a 1% mental health services tax on taxable income over $1 million), after a $5,900 standard deduction for a single filer and less a $158 exemption credit, and every California paycheck also carries a 1.3% State Disability Insurance contribution on all wages in 2026.',
  wageTax: {
    kind: 'brackets',
    single: [
      { upTo: 11456, rate: 0.01 },
      { upTo: 27157, rate: 0.02 },
      { upTo: 42861, rate: 0.04 },
      { upTo: 59498, rate: 0.06 },
      { upTo: 75197, rate: 0.08 },
      { upTo: 384109, rate: 0.093 },
      { upTo: 460927, rate: 0.103 },
      { upTo: 768213, rate: 0.113 },
      { upTo: 1000000, rate: 0.123 },
      { upTo: null, rate: 0.133 },
    ],
    married: [
      { upTo: 22912, rate: 0.01 },
      { upTo: 54314, rate: 0.02 },
      { upTo: 85722, rate: 0.04 },
      { upTo: 118996, rate: 0.06 },
      { upTo: 150394, rate: 0.08 },
      { upTo: 768218, rate: 0.093 },
      { upTo: 921854, rate: 0.103 },
      { upTo: 1000000, rate: 0.113 },
      { upTo: 1536426, rate: 0.123 },
      { upTo: null, rate: 0.133 },
    ],
    hoh: [
      { upTo: 22927, rate: 0.01 },
      { upTo: 54316, rate: 0.02 },
      { upTo: 70018, rate: 0.04 },
      { upTo: 86654, rate: 0.06 },
      { upTo: 102356, rate: 0.08 },
      { upTo: 522385, rate: 0.093 },
      { upTo: 626864, rate: 0.103 },
      { upTo: 1000000, rate: 0.113 },
      { upTo: 1044771, rate: 0.123 },
      { upTo: null, rate: 0.133 },
    ],
    ...CA_RATE_SCHEDULE,
  },
  deduction: {
    kind: 'standard',
    single: 5900,
    married: 11800,
    hoh: 11800,
    ...CA_STD_DEDUCTION,
  },
  adjustments: {
    // $158 per filer for 2026. The phase-out start is the 2025 figure; above it the credit is dropped, which overstates tax by at most $158 per filer.
    credit: {
      single: 158,
      married: 316,
      hoh: 158,
      tiers: {
        single: [{ upTo: 252203, value: 158 }, { upTo: null, value: 0 }],
        married: [{ upTo: 504411, value: 316 }, { upTo: null, value: 0 }],
        hoh: [{ upTo: 378310, value: 158 }, { upTo: null, value: 0 }],
      },
      ...CA_CREDIT_LIMIT,
    },
  },
  payrollDeductions: [
    {
      id: 'ca-sdi',
      label: 'State Disability Insurance (SDI)',
      rate: 0.013,
      wageBase: null,
      ...CA_SDI,
    },
  ],
  lines: [
    {
      label: 'California state income tax',
      rateText: '1% to 12.3% (nine brackets), after the standard deduction',
      computed: true,
      detail:
        'Single filers: 1% to $11,456, 2% to $27,157, 4% to $42,861, 6% to $59,498, 8% to $75,197, 9.3% to $384,109, 10.3% to $460,927, 11.3% to $768,213, 12.3% above. Joint filers get roughly doubled thresholds (Schedule Y); head of household uses Schedule Z.',
      ...CA_RATE_SCHEDULE,
    },
    {
      label: 'Mental Health Services Tax',
      rateText: '1% on taxable income over $1,000,000',
      computed: true,
      detail: 'Added on top of the 12.3% bracket, for a 13.3% top marginal rate. It applies to the slice of taxable income above $1 million regardless of filing status.',
      ...CA_MHST,
    },
    {
      label: 'Standard deduction',
      rateText: '$5,900 single / $11,800 joint or head of household (2026)',
      computed: true,
      detail: 'Subtracted from wages before the brackets apply. The FTB raised it from $5,706 and $11,412 for 2026.',
      ...CA_STD_DEDUCTION,
    },
    {
      label: 'Personal exemption credit',
      rateText: '$158 single or head of household / $316 joint (2026)',
      computed: true,
      detail: 'Comes off the tax itself. It shrinks for high incomes (from $252,203 of federal income for a single filer in 2025), so the calculator drops it above that point. The $491 credit per dependent is not counted.',
      ...CA_STD_DEDUCTION,
    },
    {
      label: 'State Disability Insurance (SDI)',
      rateText: '1.3% of all wages (2026), no wage cap',
      computed: true,
      detail:
        'Withheld from employees to fund disability and Paid Family Leave benefits. SB 951 removed the taxable wage limit and maximum withholding from 1 January 2024, so a $150,000 salary pays $1,950 a year.',
      ...CA_SDI_WAGES,
    },
    {
      label: 'Local income tax',
      rateText: 'None',
      computed: true,
      detail: 'No California city or county withholds an income tax from employee wages.',
      ...CA_RATE_SCHEDULE,
    },
  ],
  notes: [
    {
      title: 'No reciprocal agreements',
      body:
        'California has no reciprocal wage agreements with any state. Compensation for services has its source where the work is performed, so a nonresident who works in California owes California tax on those wages, and a California resident working elsewhere is taxed by California on all income and claims a credit on Schedule S for tax paid to the work state. For Arizona, Guam, Oregon and Virginia the credit runs the other way: the California resident claims it on the nonresident return of that state instead.',
      ...CA_SCHEDULE_S,
    },
    {
      title: 'SDI is now uncapped',
      body:
        'Until 2023 SDI stopped at a wage ceiling (about $153,000). Since 2024 it applies to every dollar of wages, and the rate rose to 1.3% for 2026. On a $200,000 salary that is $2,600 a year on top of income tax, which is why a California paycheck looks lighter than the bracket table alone suggests.',
      ...CA_SDI,
    },
    {
      title: 'Your withholding lags the brackets by a year',
      body:
        'The FTB sets each year\'s brackets in the autumn, after employers have already loaded that year\'s withholding tables. The EDD\'s 2026 tables use the older 2025 thresholds and the $5,706 deduction, while your 2026 return uses the higher 2026 figures on this page. For a single filer on $60,000 the difference is roughly $60 a year, which comes back at filing.',
      ...CA_EDD_METHOD_B,
    },
  ],
  neighbors: [
    { slug: 'nevada', name: 'Nevada', why: 'borders California; no income tax' },
    { slug: 'arizona', name: 'Arizona', why: 'borders California; flat 2.5%' },
    { slug: 'oregon', name: 'Oregon', why: 'borders California; reverse-credit state' },
    { slug: 'washington', name: 'Washington', why: 'West Coast comparison; no income tax' },
  ],
  _meta: {
    taxYear: 2026,
    retrievedAt: RETRIEVED,
    description:
      '2026 brackets and standard deduction from the FTB\'s October 2026 Tax News, with the 1% Mental Health Services Tax over $1 million. SDI 1.3%, no wage cap, from EDD 2026 rates. The $158 personal exemption credit is applied below the 2025 phase-out threshold.',
  },
};
