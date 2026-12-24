import { ToolType } from '../types';

/**
 * Every calculator and guide, grouped and named once. The home page, the side
 * menu, the blog index and the sitemap page all read from here, so a page that
 * is added or removed changes everywhere at the same time.
 */
export type NavItem = { id: ToolType; label: string; desc: string };
export type NavGroup = { title: string; hub?: ToolType; items: NavItem[] };

export const calculatorGroups: NavGroup[] = [
  {
    title: 'Pay and taxes',
    hub: ToolType.TAX_CALCULATORS_HUB,
    items: [
      { id: ToolType.SALARY_CALC, label: 'Paycheck calculator', desc: 'Take-home pay after federal tax, state tax, Social Security and Medicare, for all 50 states and DC.' },
      { id: ToolType.FREELANCE_PROFIT, label: '1099 tax calculator', desc: 'What a contractor keeps after self-employment and income tax, and the W-2 salary that matches it.' },
      { id: ToolType.QUARTERLY_TAX, label: 'Quarterly estimated tax', desc: 'The four payments and the safe harbor amount that avoids an underpayment penalty.' },
      { id: ToolType.CHILD_TAX_CREDIT, label: 'Child tax credit', desc: 'The credit you can claim and how much of it can come back as a refund.' },
      { id: ToolType.ACA_SUBSIDY, label: 'ACA subsidy', desc: 'The premium tax credit for 2027 marketplace plans, and where it stops.' },
      { id: ToolType.CRYPTO_TAX_LOSS, label: 'Crypto tax loss', desc: 'What a realized loss saves this year and what carries over to the next.' }
    ]
  },
  {
    title: 'Home and loans',
    hub: ToolType.MORTGAGE_CALCULATORS_HUB,
    items: [
      { id: ToolType.MORTGAGE_CALC, label: 'Mortgage payment', desc: 'Principal, interest, property tax, insurance and PMI, and the month PMI can come off.' },
      { id: ToolType.DTI_CALCULATOR, label: 'Debt-to-income ratio', desc: 'Your front-end and back-end ratio next to the limits lenders publish.' },
      { id: ToolType.LOAN_COMPARE, label: 'Loan comparison', desc: 'Two loans side by side, or a refinance with the month it pays for itself.' },
      { id: ToolType.EMI_CALC, label: 'Loan payment (EMI)', desc: 'The monthly payment on any fixed-rate loan and what extra payments save.' },
      { id: ToolType.CREDIT_CARD_PAYOFF, label: 'Credit card payoff', desc: 'Payoff date and interest, highest rate first or smallest balance first.' }
    ]
  },
  {
    title: 'Retirement and saving',
    hub: ToolType.RETIREMENT_CALCULATORS_HUB,
    items: [
      { id: ToolType.RETIREMENT_OPTIMIZER, label: '401(k) and IRA', desc: 'A 401(k) with match, a traditional IRA and a Roth IRA compared after tax.' },
      { id: ToolType.FIRE_PLANNER, label: 'Early retirement (FIRE)', desc: 'The portfolio you need, the year you reach it and how often it lasts in simulations.' },
      { id: ToolType.NET_WORTH, label: 'Net worth', desc: 'What you own minus what you owe.' },
      { id: ToolType.EMERGENCY_FUND, label: 'Emergency fund', desc: 'How much to hold and how long it takes to save.' }
    ]
  },
  {
    title: 'Investing',
    hub: ToolType.INVESTMENT_CALCULATORS_HUB,
    items: [
      { id: ToolType.INVESTMENT_CALC, label: 'Investment growth', desc: 'Compound growth from a starting amount and monthly contributions, before and after inflation.' },
      { id: ToolType.DRIP_CALCULATOR, label: 'Dividend reinvestment', desc: 'What reinvesting dividends adds compared with taking the cash.' },
      { id: ToolType.EXCEL_MODELER, label: 'DCF valuation', desc: 'A discounted cash flow value for a company, with a sensitivity grid.' },
      { id: ToolType.OPTIONS_STRATEGY_VISUALIZER, label: 'Options profit and loss', desc: 'Profit, loss and breakevens at expiration.' },
      { id: ToolType.CURRENCY_CONV, label: 'Currency converter', desc: 'What a bank markup and fee cost you against a dated reference rate.' }
    ]
  }
];

export type GuideGroup = { title: string; items: ToolType[] };

export const guideGroups: GuideGroup[] = [
  {
    title: 'Paychecks and withholding',
    items: [
      ToolType.BLOG_TAKE_HOME_PAY, ToolType.BLOG_TAX_BRACKETS, ToolType.BLOG_OVERTIME_TAX, ToolType.BLOG_NO_TAX_ON_TIPS,
      ToolType.BLOG_BONUS_TAX, ToolType.BLOG_RSU_WITHHOLDING, ToolType.BLOG_W4_MULTIPLE_JOBS, ToolType.BLOG_SECOND_JOB_BRACKET,
      ToolType.BLOG_SS_REFUND, ToolType.BLOG_MAX_401K, ToolType.BLOG_HSA_VS_401K
    ]
  },
  {
    title: 'State and local tax',
    items: [
      ToolType.BLOG_CA_TX_TAKE_HOME, ToolType.BLOG_FLORIDA_MOVE, ToolType.BLOG_RAISE_MOVE, ToolType.BLOG_REMOTE_WORK_TAXES,
      ToolType.BLOG_MIDYEAR_MOVE, ToolType.BLOG_LOCAL_TAX_GAP, ToolType.BLOG_PAYROLL_GAP
    ]
  },
  {
    title: 'Self-employment',
    items: [
      ToolType.BLOG_QUARTERLY_TAX, ToolType.BLOG_SE_TAX, ToolType.BLOG_1099_W2, ToolType.BLOG_TAX_DEDUCTIONS,
      ToolType.BLOG_HOME_OFFICE, ToolType.BLOG_LLC_SOLE_PROP, ToolType.BLOG_SEP_SOLO401K, ToolType.BLOG_ACA_FREELANCERS
    ]
  },
  { title: 'Credits and investment tax', items: [ToolType.BLOG_CTC_2025, ToolType.BLOG_CRYPTO_WASH_SALE] },
  {
    title: 'Buying a home',
    items: [
      ToolType.BLOG_DTI_GUIDE, ToolType.BLOG_HOW_MUCH_HOUSE, ToolType.BLOG_PITI_EXPLAINED, ToolType.BLOG_500K_COST,
      ToolType.BLOG_PMI_MATH, ToolType.BLOG_POINTS_BREAK_EVEN, ToolType.BLOG_RENT_BUY_2026, ToolType.BLOG_BIWEEKLY
    ]
  },
  {
    title: 'Paying off debt',
    items: [
      ToolType.BLOG_SNOWBALL_AVALANCHE, ToolType.BLOG_CC_MIN_PAY, ToolType.BLOG_DEBT_OR_INVEST, ToolType.BLOG_STUDENT_LOANS,
      ToolType.BLOG_STUDENT_LOAN_REFI, ToolType.BLOG_CAR_LOAN_72
    ]
  },
  {
    title: 'Retirement and investing',
    items: [
      ToolType.BLOG_FIRE_GUIDE, ToolType.BLOG_FOUR_PERCENT, ToolType.BLOG_COAST_FIRE, ToolType.BLOG_COST_WAITING,
      ToolType.BLOG_401K_VS_IRA, ToolType.BLOG_ROTH_TRADITIONAL, ToolType.BLOG_ROTH_TRAD_401K, ToolType.BLOG_LUMP_SUM_DCA,
      ToolType.BLOG_INFLATION_MILLION
    ]
  },
  {
    title: 'Planning',
    items: [ToolType.BLOG_ORDER_OPS, ToolType.BLOG_EMERGENCY_RULE, ToolType.BLOG_NET_WORTH_PERCENTILE, ToolType.BLOG_BUDGETING]
  },
  {
    title: 'Stock valuation and options',
    items: [ToolType.ACADEMY_DCF_GUIDE, ToolType.ACADEMY_WACC_GUIDE, ToolType.ACADEMY_GREEKS_GUIDE, ToolType.ACADEMY_IRON_CONDOR]
  }
];

export const learnItems: NavItem[] = [
  { id: ToolType.BLOG_INDEX, label: 'Guides', desc: '' },
  { id: ToolType.INVESTMENT_ACADEMY, label: 'Funds compared', desc: '' },
  { id: ToolType.VALUATION_ACADEMY, label: 'Valuation and options', desc: '' },
  { id: ToolType.FAQ, label: 'Questions and answers', desc: '' },
  { id: ToolType.METHODOLOGY, label: 'How we calculate', desc: '' }
];
