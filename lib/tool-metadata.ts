import { ToolType } from '../types';

// Titles and descriptions for every page. One place only: lib/blog-metadata.ts reads from here.
export const TOOL_METADATA: Record<ToolType, { title: string; desc: string }> = {
  [ToolType.DASHBOARD]: {
    title: "Free US Paycheck, Tax, Mortgage and Retirement Calculators",
    desc: "20 free US money calculators for paychecks, taxes, mortgages, debt and retirement. Each one names its formula, its sources and what it leaves out."
  },
  [ToolType.NET_WORTH]: {
    title: "Net Worth Calculator 2026 - Assets, Liabilities & Wealth",
    desc: "Add up what you own and what you owe to get your net worth, then compare it with 2025 Federal Reserve figures for your age."
  },
  [ToolType.EMERGENCY_FUND]: {
    title: "Emergency Fund Calculator 2026 - How Much Do You Need?",
    desc: "Work out an emergency fund from your monthly essentials: compare 3, 6 and 12 months, and see how long it takes to save at your pace."
  },
  [ToolType.EMI_CALC]: {
    title: "Loan EMI Calculator 2026 - With Extra Payment Savings",
    desc: "Calculate your loan EMI with a reducing-balance calculator. Model principal prepayments and see how much interest extra payments save."
  },
  [ToolType.MORTGAGE_CALC]: {
    title: "Mortgage Payment Calculator 2026 - PITI & PMI",
    desc: "Monthly mortgage payment with principal, interest, property tax, insurance, HOA and PMI, plus the month PMI can come off and what extra payments save."
  },
  [ToolType.SALARY_CALC]: {
    title: "Salary Calculator 2026 - Take-Home Pay After Tax",
    desc: "Free salary calculator: enter your pay and state to see 2026 take-home pay after federal tax, state tax and FICA, per paycheck or per year. 50 states + DC."
  },
  [ToolType.INVESTMENT_CALC]: {
    title: "Investment Growth Calculator 2026 - SIP & Compounding",
    desc: "Model investment growth with compound interest and SIP contributions. Includes dividend reinvestment (DRIP) and goal-based projections."
  },
  [ToolType.LOAN_COMPARE]: {
    title: "Loan Comparison Calculator: Two Offers Side by Side",
    desc: "Compare two loan offers side by side: monthly payment, fees, total interest and the month one becomes cheaper than the other."
  },
  [ToolType.CURRENCY_CONV]: {
    title: "Currency Converter With Markup and Fees",
    desc: "Convert 15 currencies at dated Federal Reserve reference rates or your own rate, and see what a bank's markup and fee cost you."
  },
  [ToolType.CREDIT_CARD_PAYOFF]: {
    title: "Credit Card Payoff Calculator 2026 - Avalanche vs Snowball",
    desc: "Calculate how long it takes to pay off credit card debt. Compare Avalanche vs. Snowball methods and total interest paid."
  },
  [ToolType.FIRE_PLANNER]: {
    title: "FIRE Number Calculator 2026 - Early Retirement, 4% Rule",
    desc: "Calculate your FIRE number using the 4% rule. Covers Lean, Fat, Coast, and Barista FIRE plus geographic arbitrage."
  },
  [ToolType.FREELANCE_PROFIT]: {
    title: "1099 Tax Calculator 2026 - Self-Employment Take-Home Pay",
    desc: "1099 calculator for 2026: self-employment tax, federal and state income tax, the QBI deduction, and the W-2 salary that leaves you with the same pay."
  },
  [ToolType.INVESTMENT_ACADEMY]: {
    title: "Index Funds, ETFs, Active Funds and REITs Compared",
    desc: "Real expense ratios, 15-year results, taxes and a simple three-fund portfolio, with every figure sourced."
  },
  [ToolType.EXCEL_MODELER]: {
    title: "DCF Calculator 2026 - Discounted Cash Flow Valuation",
    desc: "Calculate a stock's intrinsic value with a free DCF calculator: WACC, free cash flow projection, terminal value, and sensitivity analysis."
  },
  [ToolType.RETIREMENT_OPTIMIZER]: {
    title: "401(k) & IRA Calculator 2026 - Contribution Optimizer",
    desc: "Compare a 401(k) with match, a traditional IRA and a Roth IRA after tax, in today's dollars, with 2026 limits and income phase-outs applied."
  },
  [ToolType.DRIP_CALCULATOR]: {
    title: "Dividend Reinvestment (DRIP) Calculator 2026",
    desc: "See what reinvesting dividends adds over time. Set your own yield, dividend growth, share-price growth, tax rate and yearly contribution."
  },
  [ToolType.CRYPTO_TAX_LOSS]: {
    title: "Crypto Tax Loss Calculator 2026: What a Loss Saves",
    desc: "See what a crypto loss saves in 2026: netted against your gains, then up to $3,000 of income, with the carryforward. Covers the pending wash sale bill."
  },
  [ToolType.CHILD_TAX_CREDIT]: {
    title: "Child Tax Credit Calculator - 2026 Eligibility & Refund",
    desc: "Estimate your 2026 child tax credit and how much of it can be refunded, from income, filing status and number of children."
  },
  [ToolType.QUARTERLY_TAX]: {
    title: "Quarterly Estimated Tax Calculator - 2026 Safe Harbor",
    desc: "Work out your 2026 estimated tax payments: the 90% and 100%/110% safe harbor targets, the four due dates and what is still left to pay."
  },
  [ToolType.ACA_SUBSIDY]: {
    title: "Obamacare Subsidy Calculator 2027 (ACA Premium Tax Credit)",
    desc: "Free 2027 ACA subsidy calculator using the IRS Rev. Proc. 2026-26 percentages: estimate your premium tax credit, the 400% FPL cliff and Medicaid eligibility."
  },
  [ToolType.DTI_CALCULATOR]: {
    title: "DTI Calculator 2026 - Will You Qualify for a Mortgage?",
    desc: "Work out your front-end and back-end debt-to-income ratio and compare it with the limits Fannie Mae, FHA, VA and USDA publish."
  },
  [ToolType.OPTIONS_STRATEGY_VISUALIZER]: {
    title: "Options Strategy Visualizer - Multi-Leg P&L Calculator",
    desc: "Build and visualize multi-leg options strategies with interactive P&L diagrams, breakevens, an IV what-if slider, and risk metrics."
  },
  [ToolType.VALUATION_ACADEMY]: {
    title: "Stock Valuation and Options Guides: DCF, WACC, Greeks",
    desc: "Four worked guides: discounted cash flow, cost of capital, options Greeks and the iron condor, each with numbers you can check."
  },
  [ToolType.ACADEMY_DCF_GUIDE]: {
    title: "DCF Valuation: Worked Example With Sensitivity Grid",
    desc: "Value a company step by step with discounted cash flow: project cash flow, set a discount rate, add a terminal value and read the sensitivity grid."
  },
  [ToolType.ACADEMY_WACC_GUIDE]: {
    title: "WACC Explained: Formula, CAPM and a Worked Example",
    desc: "Learn how to calculate WACC step by step: CAPM cost of equity, after-tax cost of debt, market-value weights, a worked example and the most common mistakes."
  },
  [ToolType.ACADEMY_GREEKS_GUIDE]: {
    title: "Options Greeks Explained: Delta, Theta, Vega, Gamma",
    desc: "Delta, gamma, theta and vega explained with one Black-Scholes example option, a time-decay table, position Greeks and a pre-trade checklist for beginners."
  },
  [ToolType.ACADEMY_IRON_CONDOR]: {
    title: "Iron Condor Strategy: Max Loss, Breakevens, Examples",
    desc: "How an iron condor works: a worked example with max profit, max loss (width minus credit x 100), breakevens, strike and width choices, and managing risk."
  },
  [ToolType.BLOG_CTC_2025]: {
    title: "Child Tax Credit 2026: $2,200 Per Child Explained",
    desc: "The 2026 Child Tax Credit is $2,200 per child with up to $1,700 refundable. Learn the SSN rules, $200k/$400k phase-outs and worked ACTC refund examples."
  },
  [ToolType.BLOG_ACA_FREELANCERS]: {
    title: "ACA Health Insurance for Freelancers 2026",
    desc: "2026 ACA guide for freelancers: enhanced subsidies expired, the 400% FPL cliff is back. Premium tax credit math, Medicaid, CSR and MAGI strategies."
  },
  [ToolType.BLOG_QUARTERLY_TAX]: {
    title: "Quarterly Estimated Taxes Guide 2026 - Deadlines & Payments",
    desc: "2026 estimated tax due dates, safe harbor targets, worked examples and what a late payment costs."
  },
  [ToolType.BLOG_SE_TAX]: {
    title: "Self-Employment Tax 2026: Schedule SE Line by Line",
    desc: "2026 Schedule SE line by line: the $184,500 cap, W-2 plus side income, and what lowers the 15.3%."
  },
  [ToolType.BLOG_TAX_DEDUCTIONS]: {
    title: "Tax Deductions for Freelancers 2026: Full Guide",
    desc: "2026 freelancer write-offs: 72.5¢ and 76¢ mileage, home office, 100% bonus depreciation, health insurance, retirement plans and QBI, with examples."
  },
  [ToolType.BLOG_1099_W2]: {
    title: "1099 vs W-2 in 2026: Taxes, Benefits & Pay Compared",
    desc: "Compare 1099 contractor and W-2 employee pay in 2026: 15.3% self-employment tax, benefits value, the rate you need to break even, and worked scenarios."
  },
  [ToolType.BLOG_LLC_SOLE_PROP]: {
    title: "LLC vs Sole Proprietor 2026: Taxes, Costs, S-Corp",
    desc: "LLC vs sole proprietor for 2026: liability protection, state fees, and S-corp math with QBI included. See what an S-corp election really saves."
  },
  [ToolType.BLOG_SEP_SOLO401K]: {
    title: "SEP-IRA vs Solo 401(k) 2026: Limits Compared",
    desc: "SEP-IRA vs Solo 401(k) for 2026: $72,000 limit, $24,500 deferral, catch-ups, Roth options and deadlines, with contribution math at every income."
  },
  [ToolType.BLOG_HOME_OFFICE]: {
    title: "Home Office Deduction 2026: Simplified vs Regular",
    desc: "Home office deduction for 2026: $5/sq ft simplified method vs actual expenses, who qualifies, income limits, depreciation recapture and worked examples."
  },
  [ToolType.BLOG_HOW_MUCH_HOUSE]: {
    title: "How Much House Can I Afford? The 28/36 Rule Worked Out",
    desc: "Home price by income at today's average mortgage rate, using the 28/36 guideline, with the math shown for 10% and 20% down."
  },
  [ToolType.BLOG_DEBT_OR_INVEST]: {
    title: "Pay Off Debt or Invest? Compare Your Rate With 5%",
    desc: "Three interest-rate bands, December 2026 borrowing rates, and one example run three ways over five years."
  },
  [ToolType.BLOG_TAKE_HOME_PAY]: {
    title: "How to Calculate Take-Home Pay in 2026, Step by Step",
    desc: "From gross salary to net pay in 2026: pre-tax deductions, federal brackets, FICA and state tax, with worked paychecks you can check."
  },
  [ToolType.BLOG_CA_TX_TAKE_HOME]: {
    title: "$100k in California vs. Texas: 2026 Take-Home Pay",
    desc: "What a $100,000 salary takes home in California and Texas in 2026, line by line, and how far each paycheck goes using federal price-level data."
  },
  [ToolType.BLOG_BONUS_TAX]: {
    title: "Bonus Tax Myth: 22% Withholding vs What You Owe",
    desc: "Bonuses aren't taxed at a higher rate. Learn how 22% supplemental withholding and the aggregate method work, with 2026 examples of refunds and bills."
  },
  [ToolType.BLOG_OVERTIME_TAX]: {
    title: "Overtime Tax Myth: Why Your Check Got Hit Harder",
    desc: "Overtime is taxed at the same rates as other pay. See when withholding runs high, how the 2026 overtime deduction works, and what comes back."
  },
  [ToolType.BLOG_RAISE_MOVE]: {
    title: "Is a $10,000 Raise Worth Moving For? 2026 Math",
    desc: "What a $10,000 raise nets after 2026 taxes, how federal price-level data changes the answer by state, and how long moving costs take to earn back."
  },
  [ToolType.BLOG_MAX_401K]: {
    title: "Maxing Out Your 401(k): The Real Take-Home Cost",
    desc: "A $24,500 401(k) contribution costs less than $24,500 of take-home pay. See 2026 limits and the real paycheck cost at $60k, $100k, $150k and $250k."
  },
  [ToolType.BLOG_FLORIDA_MOVE]: {
    title: "Moving to Florida: Real Tax Savings vs. NY & NJ",
    desc: "What leaving New York or New Jersey for Florida saves in 2026: income tax, the SALT offset, homestead rules for newcomers, and residency tests."
  },
  [ToolType.BLOG_PITI_EXPLAINED]: {
    title: "PITI Explained: What's in Your Mortgage Payment",
    desc: "PITI is principal, interest, taxes and insurance. See how escrow works, why fixed-rate payments still rise, and a $450,000 home payment line by line."
  },
  [ToolType.BLOG_POINTS_BREAK_EVEN]: {
    title: "Mortgage Points Break-Even: Is Buying Points Worth It?",
    desc: "Should you buy mortgage points in 2026? Break-even math on a $400,000 loan, when points pay off, when to skip them, and how they're taxed."
  },
  [ToolType.BLOG_PMI_MATH]: {
    title: "PMI Removal Math: How to Drop PMI Faster",
    desc: "The 80% and 78% PMI removal rules, how extra payments speed removal, the PMI tax deduction for 2026, and how FHA mortgage insurance differs."
  },
  [ToolType.BLOG_RENT_BUY_2026]: {
    title: "Rent vs Buy 2026: The 5% Rule Explained",
    desc: "The 5% rule compares yearly rent with the cost of owning. At today's mortgage rates it is closer to 6%. See the math and worked examples."
  },
  [ToolType.BLOG_500K_COST]: {
    title: "$500K House Monthly Cost at 6%, 7% and 8% Rates",
    desc: "What a $500,000 house costs per month at 5.5%–8% rates: principal, interest, full PITI, lifetime interest, and how higher rates shrink buying power."
  },
  [ToolType.BLOG_BIWEEKLY]: {
    title: "Bi-Weekly Mortgage Payments: Real Interest Savings",
    desc: "Bi-weekly mortgage payments add one extra payment a year. See the interest saved by loan size and rate, the servicer catch, and a fee-free DIY version."
  },
  [ToolType.BLOG_FOUR_PERCENT]: {
    title: "Is the 4% Rule Dead? Safe Withdrawal Rates in 2026",
    desc: "Morningstar's safe starting rate is 4.1% for 2027. What the 4% rule says, why 40-year retirements need about 3.5%, and how sequence risk works."
  },
  [ToolType.BLOG_COAST_FIRE]: {
    title: "Coast FIRE: How Much You Need to Stop Saving",
    desc: "See how Coast FIRE works, the formula for your coast number, a table of targets by age and return, and the risks of coasting before you hit full FI."
  },
  [ToolType.BLOG_COST_WAITING]: {
    title: "Cost of Waiting: Starting to Invest at 25 vs 35",
    desc: "Starting to invest at 25 instead of 35, worked out at several returns: the gap at 65, what catching up takes, and why the early years count."
  },
  [ToolType.BLOG_ROTH_TRAD_401K]: {
    title: "Roth vs Traditional 401(k): The Tax Bracket Bet",
    desc: "Roth or Traditional 401(k)? See the 2026 math behind the tax bracket bet, worked examples at 12%, 22% and 24%, bracket edges, and when to split."
  },
  [ToolType.BLOG_SNOWBALL_AVALANCHE]: {
    title: "Snowball vs Avalanche: Which Saves More?",
    desc: "Snowball vs avalanche debt payoff compared with a worked example: total interest, payoff dates, when each method wins, and mistakes that slow you down."
  },
  [ToolType.BLOG_CAR_LOAN_72]: {
    title: "72-Month Car Loan: The True Cost Explained",
    desc: "What a 72-month car loan really costs: total interest vs 60 months, negative equity risk, the new car loan interest deduction and smarter ways to buy."
  },
  [ToolType.BLOG_STUDENT_LOAN_REFI]: {
    title: "Student Loan Refinance Math: Is It Worth It?",
    desc: "Run the student loan refinance math: compare total interest by term, see which federal protections you give up, and learn when refinancing makes sense."
  },
  [ToolType.BLOG_CC_MIN_PAY]: {
    title: "Credit Card Minimum Payments: Why They Take 20 Years",
    desc: "See why paying only the credit card minimum can take nearly 20 years, how minimum formulas work, and how a fixed payment can save thousands in interest."
  },
  [ToolType.BLOG_ORDER_OPS]: {
    title: "Financial Order of Operations: Where to Put $1 Next",
    desc: "A step-by-step order for your money: emergency fund, 401(k) match, high-interest debt, HSA, IRA and more, with 2026 contribution limits and an example."
  },
  [ToolType.BLOG_INFLATION_MILLION]: {
    title: "What Will $1 Million Be Worth When You Retire?",
    desc: "See what $1 million buys after 10-30 years of inflation, the formula behind inflation calculators, and how to set an inflation-adjusted retirement goal."
  },
  [ToolType.BLOG_EMERGENCY_RULE]: {
    title: "The 6-Month Emergency Fund Rule: How Much Cash?",
    desc: "Size your emergency fund with the 6-month rule: what expenses count, a worked example, when to hold 3 or 12 months, and where to keep the cash."
  },
  [ToolType.BLOG_LUMP_SUM_DCA]: {
    title: "Lump Sum vs Dollar-Cost Averaging: What Data Says",
    desc: "Lump sum beat dollar-cost averaging about two-thirds of the time historically. See worked examples, when DCA still makes sense, and a hybrid plan."
  },
  [ToolType.BLOG_ROTH_TRADITIONAL]: {
    title: "Roth IRA vs Traditional IRA 2026: Which Is Better?",
    desc: "Roth IRA vs Traditional IRA for 2026: $7,500 limit, Roth income phase-outs, deduction rules, withdrawal rules, and worked examples by tax bracket."
  },
  [ToolType.BLOG_FIRE_GUIDE]: {
    title: "FIRE Calculator 2026: Find Your Early Retirement Number",
    desc: "Calculate your FIRE number with the 4% rule, savings-rate timelines, 2026 401(k)/IRA/HSA limits, and the ACA subsidy cliff early retirees must plan around."
  },
  [ToolType.BLOG_STUDENT_LOANS]: {
    title: "Student Loan Repayment 2026: RAP, IBR and the End of SAVE",
    desc: "Which federal student loan plans are open in 2026, what RAP and IBR cost at different incomes, and what the end of SAVE means for you."
  },
  [ToolType.BLOG_TAX_BRACKETS]: {
    title: "Tax Brackets 2026: Rates, Examples & Effective Rate",
    desc: "2026 federal brackets for single, joint and head of household filers, the 2027 figures, and how marginal and effective rates differ."
  },
  [ToolType.BLOG_401K_VS_IRA]: {
    title: "401(k) vs IRA 2026: Limits, Match & Which to Fund First",
    desc: "Compare 401(k) and IRA rules for 2026: $24,500 vs $7,500 limits, catch-ups, employer match, Roth income limits, withdrawals, and the order to fund them."
  },
  [ToolType.BLOG_BUDGETING]: {
    title: "Monthly Budget Example on a $60,000 Salary (2026)",
    desc: "A line-by-line monthly budget on $3,859 take-home, what it misses, how to fix it, and how it compares with US averages."
  },
  [ToolType.BLOG_DTI_GUIDE]: {
    title: "Debt-to-Income Ratio Limits: FHA, VA, USDA, Fannie Mae",
    desc: "DTI limits for Fannie Mae, FHA, VA and USDA loans, what counts as debt, how student loans are treated, and a worked example."
  },
  [ToolType.BLOG_CRYPTO_WASH_SALE]: {
    title: "Crypto Wash Sale Rule 2026: Can You Sell and Rebuy?",
    desc: "Coins are outside the wash sale rule today, but a House bill would reach back to September 14, 2026. What is law, what is proposed, what a loss is worth."
  },
  [ToolType.BLOG_W4_MULTIPLE_JOBS]: {
    title: "W-4 Multiple Jobs Worksheet Explained (2026)",
    desc: "Three IRS-sanctioned ways to fill out a W-4 for two incomes: checkbox, worksheet, or estimator. A decision tree with worked examples from the 2026 IRS tables."
  },
  [ToolType.BLOG_REMOTE_WORK_TAXES]: {
    title: "Remote Work Taxes: Reciprocity & Convenience Rule",
    desc: "Working remotely for an out-of-state employer without moving can mean two states taxing the same paycheck. Reciprocity, the convenience-of-the-employer rule, and worked examples of each."
  },
  [ToolType.BLOG_SECOND_JOB_BRACKET]: {
    title: "Second Job Taxes: Marginal vs Effective Rate",
    desc: "Taking a second job can push your combined income into a higher tax bracket, but that doesn't mean your first job's pay gets retaxed at the new rate. A worked example and a decision framework."
  },
  [ToolType.BLOG_LOCAL_TAX_GAP]: {
    title: "Local Income Tax by City 2026: Rates and Who Pays",
    desc: "City and county income tax rates for 2026, who pays when they live in one place and work in another, and why paycheck calculators leave them out."
  },
  [ToolType.BLOG_NO_TAX_ON_TIPS]: {
    title: "No Tax on Tips 2026: What the Deduction Really Saves",
    desc: "The no-tax-on-tips deduction lets eligible workers deduct up to $25,000 of tips for 2025-2028. See what it saves, who qualifies, and why FICA applies."
  },
  [ToolType.BLOG_SS_REFUND]: {
    title: "Excess Social Security Refund When You Have Two Employers",
    desc: "Two employers can each withhold Social Security tax up to the same cap. Switch jobs mid-year and the combined excess is a real, missable refund on Schedule 3."
  },
  [ToolType.BLOG_PAYROLL_GAP]: {
    title: "State Disability and Paid Leave Deductions 2026-2027",
    desc: "Employee rates and wage caps for state disability and paid family leave in 13 states for 2026 and 2027, plus Maryland's new deduction."
  },
  [ToolType.BLOG_RSU_WITHHOLDING]: {
    title: "RSU 22% Withholding Trap: What You Really Owe",
    desc: "Employers withhold a flat 22% on RSU vests, but your rate can be 24%, 32% or 35%. Two worked examples show the gap and how to avoid a penalty."
  },
  [ToolType.BLOG_NET_WORTH_PERCENTILE]: {
    title: "Net Worth Percentile by Age: Where Do You Rank?",
    desc: "New 2025 Federal Reserve data: median, 25th, 75th and 90th percentile net worth by age, and how to place your own number."
  },
  [ToolType.BLOG_HSA_VS_401K]: {
    title: "HSA vs 401(k): Why the HSA Saves More Tax (FICA)",
    desc: "401(k) contributions only reduce your income-tax wages. HSA contributions made through payroll also reduce your FICA wages, because they run through a Section 125 cafeteria plan. Worked examples at two income levels show the exact gap."
  },
  [ToolType.BLOG_MIDYEAR_MOVE]: {
    title: "Moved Mid-Year? Part-Year Resident Tax Guide 2026",
    desc: "Some states, including California and New York, set your rate from full-year income even if you moved mid-year. A worked example and a checklist."
  },
  [ToolType.BLOG_INDEX]: {
    title: "Paycheck, Tax, Mortgage and Retirement Guides",
    desc: "Worked guides to US paychecks, taxes, mortgages, debt and retirement, each with its sources listed and the matching calculator linked."
  },
  [ToolType.FAQ]: {
    title: "Money Questions Answered: Taxes, Mortgages, Retirement",
    desc: "Short, checked answers to common US questions on paychecks, taxes, mortgages, retirement accounts and debt, each linked to a calculator or guide."
  },
  [ToolType.METHODOLOGY]: {
    title: "How QuantCurb Calculates: Formulas, Sources and Limits",
    desc: "The formula, source and limits behind every QuantCurb calculator, with the 2026 federal brackets, payroll rates and contribution limits it uses."
  },
  [ToolType.PRIVACY]: {
    title: "Privacy Policy",
    desc: "How QuantCurb handles your data: calculator inputs stay in your browser, plus how we use cookies, Google Analytics and Google AdSense ads."
  },
  [ToolType.TERMS]: {
    title: "Terms of Use",
    desc: "Terms for using QuantCurb: calculators give educational estimates from IRS and state sources, not tax, legal or financial advice. Verify before relying."
  },
  [ToolType.SITEMAP]: {
    title: "All QuantCurb Calculators and Guides",
    desc: "Every QuantCurb calculator and guide on one page, grouped by topic."
  },
  [ToolType.ABOUT]: {
    title: "About QuantCurb: Who Makes It and How It Is Checked",
    desc: "What QuantCurb is, how its figures are checked, how it is paid for, and how to report a mistake."
  },
  [ToolType.CONTACT]: {
    title: "Contact QuantCurb",
    desc: "Email QuantCurb to report a calculator error, a figure that looks out of date, or a feature request."
  },
  [ToolType.DISCLAIMER]: {
    title: "Disclaimer",
    desc: "QuantCurb gives estimates for learning and planning, not financial, tax or legal advice. How advertising works here and what to verify yourself."
  },
  [ToolType.TAX_CALCULATORS_HUB]: {
    title: "Free Tax Calculators 2026 - Income, Quarterly & Credits",
    desc: "Free 2026 tax calculators: income tax, quarterly payments, Child Tax Credit, self-employment tax, and ACA subsidies, all in one place."
  },
  [ToolType.RETIREMENT_CALCULATORS_HUB]: {
    title: "Free Retirement Calculators 2026 - 401(k), IRA & FIRE",
    desc: "Plan retirement and financial independence with a full suite of tools. Compare 401(k), IRA, and Roth strategies, and find your FIRE number."
  },
  [ToolType.MORTGAGE_CALCULATORS_HUB]: {
    title: "Free Mortgage Calculators 2026 - PITI, PMI & More",
    desc: "Estimate mortgage payments, compare loans, and plan your home purchase with a full PITI breakdown and PMI calculations."
  },
  [ToolType.INVESTMENT_CALCULATORS_HUB]: {
    title: "Free Investment Calculators 2026 - Compound Interest & SIP",
    desc: "Free 2026 investment calculators for compound interest, SIP investing, dividend reinvestment, and wealth projection, with full guides."
  }
};

export const toolSlugs = Object.values(ToolType).filter((slug) => !slug.startsWith('blog/'));
