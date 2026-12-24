import { ToolType } from '../types';

/**
 * Maps blog post slugs to their relevant calculator tools
 * Used for the calculator card under each guide
 */
export const blogToCalculatorMap: Record<string, ToolType> = {
  'how-much-house-can-i-afford-2025': ToolType.MORTGAGE_CALC,
  'should-i-pay-off-debt-or-invest-2025': ToolType.LOAN_COMPARE,
  'how-to-calculate-take-home-pay-2025': ToolType.SALARY_CALC,
  '100k-california-vs-texas-take-home-pay': ToolType.SALARY_CALC,
  'bonus-tax-myth-withholding-vs-liability': ToolType.SALARY_CALC,
  'overtime-tax-myth-withholding-vs-tax-rate': ToolType.SALARY_CALC,
  'excess-social-security-tax-refund-multiple-employers': ToolType.SALARY_CALC,
  'state-disability-paid-leave-payroll-tax-2026': ToolType.SALARY_CALC,
  'rsu-22-percent-withholding-trap': ToolType.SALARY_CALC,
  'net-worth-percentile-by-age-2026': ToolType.NET_WORTH,
  'hsa-vs-401k-fica-tax-savings-2026': ToolType.SALARY_CALC,
  'mid-year-move-part-year-resident-tax-guide-2026': ToolType.SALARY_CALC,
  'raise-vs-relocation-cost-of-living': ToolType.SALARY_CALC,
  'max-out-401k-take-home-pay': ToolType.SALARY_CALC,
  'moving-to-florida-sunshine-tax-savings': ToolType.SALARY_CALC,
  'piti-explained-mortgage-payment-breakdown': ToolType.MORTGAGE_CALC,
  'mortgage-points-break-even-2026': ToolType.MORTGAGE_CALC,
  'pmi-math-how-to-remove-faster': ToolType.MORTGAGE_CALC,
  'rent-vs-buy-5-percent-rule-2026': ToolType.MORTGAGE_CALC,
  '500k-house-monthly-cost-rate-sensitivity': ToolType.MORTGAGE_CALC,
  'biweekly-mortgage-payments-interest-savings': ToolType.EMI_CALC,
  '4-percent-rule-dead-safe-withdrawal-rates': ToolType.FIRE_PLANNER,
  'coast-fire-how-to-retire-early': ToolType.FIRE_PLANNER,
  'cost-of-waiting-compound-interest': ToolType.INVESTMENT_CALC,
  'roth-vs-traditional-401k-tax-bracket-bet': ToolType.RETIREMENT_OPTIMIZER,
  'snowball-vs-avalanche-debt-payoff': ToolType.CREDIT_CARD_PAYOFF,
  '72-month-car-loan-true-cost': ToolType.EMI_CALC,
  'student-loan-refinance-math': ToolType.EMI_CALC,
  'credit-card-minimum-payments-20-years': ToolType.CREDIT_CARD_PAYOFF,
  'financial-order-of-operations': ToolType.EMERGENCY_FUND,
  'inflation-calculator-million-worth-retirement': ToolType.INVESTMENT_CALC,
  '6-month-emergency-fund-rule': ToolType.EMERGENCY_FUND,
  'lump-sum-vs-dollar-cost-averaging': ToolType.INVESTMENT_CALC,
  'roth-ira-vs-traditional-ira-2025': ToolType.RETIREMENT_OPTIMIZER,
  'fire-calculator-guide-2025': ToolType.FIRE_PLANNER,
  'student-loan-repayment-strategies-2025': ToolType.EMI_CALC,
  'tax-brackets-explained-2025': ToolType.SALARY_CALC,
  '401k-vs-ira-comparison-2025': ToolType.RETIREMENT_OPTIMIZER,
  'budgeting-guide-2025': ToolType.EMERGENCY_FUND,
  'dti-calculator-guide-2025': ToolType.DTI_CALCULATOR,
  'no-wash-sale-rule-crypto-tax-loss-harvesting': ToolType.CRYPTO_TAX_LOSS,
  'child-tax-credit-2025-guide': ToolType.CHILD_TAX_CREDIT,
  'quarterly-estimated-taxes-complete-guide': ToolType.QUARTERLY_TAX,
  'self-employment-tax-guide-2025': ToolType.QUARTERLY_TAX,
  'tax-deductions-freelancers-2025': ToolType.QUARTERLY_TAX,
  '1099-vs-w2-comparison-2025': ToolType.FREELANCE_PROFIT,
  'llc-vs-sole-proprietor-2025': ToolType.FREELANCE_PROFIT,
  'sep-ira-vs-solo-401k-2025': ToolType.RETIREMENT_OPTIMIZER,
  'home-office-deduction-2025': ToolType.QUARTERLY_TAX,
  'aca-health-insurance-freelancers-2025': ToolType.ACA_SUBSIDY,
  'w4-multiple-jobs-worksheet-decoded': ToolType.SALARY_CALC,
  'remote-work-taxes-reciprocity-convenience-rule': ToolType.SALARY_CALC,
  'no-tax-on-tips-explained-2025': ToolType.SALARY_CALC,
  'local-income-tax-by-city-2026': ToolType.SALARY_CALC,
  'second-job-marginal-vs-effective-rate': ToolType.SALARY_CALC,
};

/**
 * Get the relevant calculator tool for a blog post slug
 */
export function getCalculatorForBlog(slug: string): ToolType | null {
  return blogToCalculatorMap[slug] || null;
}
