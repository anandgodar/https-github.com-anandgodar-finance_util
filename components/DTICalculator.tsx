import React, { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import CalculatorFAQ from './CalculatorFAQ';
import ToolSources from './ToolSources';
import { ToolType } from '../types';
import { clampNumber } from '../lib/clamp-number';

// #region calc
/** Front-end and back-end debt-to-income ratios. `ratio` is null when debts exist but income is zero. */
const computeDti = (income: number, housing: number, otherDebts: number[]) => {
  const totalMonthlyIncome = clampNumber(income, 0, 1e9);
  const housingPayment = clampNumber(housing, 0, 1e9);
  const totalMonthlyDebts = housingPayment + otherDebts.reduce((sum, d) => sum + clampNumber(d, 0, 1e9), 0);
  const ratio = (amount: number) =>
    totalMonthlyIncome > 0 ? (amount / totalMonthlyIncome) * 100 : amount > 0 ? null : 0;
  return {
    totalMonthlyIncome,
    totalMonthlyDebts,
    frontEndRatio: ratio(housingPayment),
    backEndRatio: ratio(totalMonthlyDebts),
  };
};

/** Bands follow the 36% guideline, the 43% FHA standard and the 50% Fannie Mae automated limit. */
const dtiBand = (backEndRatio: number | null) => {
  if (backEndRatio === null)
    return { status: 'no income', statusColor: 'red', statusMessage: 'Enter your gross monthly income to get a ratio.' };
  if (backEndRatio > 50)
    return { status: 'very high', statusColor: 'red', statusMessage: 'Above 50%, the ceiling in Fannie Mae\'s automated system and FHA manual underwriting. Expect to need less debt, more income or a smaller loan.' };
  if (backEndRatio > 43)
    return { status: 'high', statusColor: 'orange', statusMessage: 'Between 43% and 50%. Some programs still allow this, usually with strong credit, reserves or automated approval.' };
  if (backEndRatio > 36)
    return { status: 'elevated', statusColor: 'yellow', statusMessage: 'Between 36% and 43%. Above the traditional guideline, but inside the standard 43% FHA limit.' };
  if (backEndRatio > 28)
    return { status: 'within guideline', statusColor: 'blue', statusMessage: 'At or under the traditional 36% guideline for total debt.' };
  return { status: 'low', statusColor: 'emerald', statusMessage: 'Your debt payments take a small share of your gross income.' };
};
// #endregion calc

interface DTICalculatorProps {
  onNavigate?: (tool: ToolType) => void;
}

const DTICalculator: React.FC<DTICalculatorProps> = ({ onNavigate }) => {
  // Monthly Income
  const [grossMonthlyIncome, setGrossMonthlyIncome] = useState<number>(7500);
  const [additionalIncome, setAdditionalIncome] = useState<number>(0);

  // Monthly Debt Payments
  const [mortgageOrRent, setMortgageOrRent] = useState<number>(2000);
  const [carPayments, setCarPayments] = useState<number>(400);
  const [studentLoans, setStudentLoans] = useState<number>(300);
  const [creditCards, setCreditCards] = useState<number>(150);
  const [personalLoans, setPersonalLoans] = useState<number>(0);
  const [otherDebts, setOtherDebts] = useState<number>(0);

  const calculations = useMemo(() => {
    const dti = computeDti(grossMonthlyIncome + additionalIncome, mortgageOrRent, [
      carPayments,
      studentLoans,
      creditCards,
      personalLoans,
      otherDebts,
    ]);
    const maxDebtAt36 = dti.totalMonthlyIncome * 0.36;
    return {
      ...dti,
      ...dtiBand(dti.backEndRatio),
      maxHousingAt28: dti.totalMonthlyIncome * 0.28,
      maxDebtAt36,
      maxDebtAt43: dti.totalMonthlyIncome * 0.43,
      remainingDebtCapacity: maxDebtAt36 - dti.totalMonthlyDebts,
    };
  }, [grossMonthlyIncome, additionalIncome, mortgageOrRent, carPayments, studentLoans, creditCards, personalLoans, otherDebts]);

  const pct = (ratio: number | null) => (ratio === null ? 'n/a' : `${ratio.toFixed(1)}%`);
  const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

  const pieData = [
    { name: 'Income Left Before Tax', value: Math.max(0, calculations.totalMonthlyIncome - calculations.totalMonthlyDebts), color: '#10b981' },
    { name: 'Debt Payments', value: calculations.totalMonthlyDebts, color: '#ef4444' }
  ];

  const debtBreakdown = [
    { name: 'Housing', value: mortgageOrRent, color: '#6366f1' },
    { name: 'Auto', value: carPayments, color: '#8b5cf6' },
    { name: 'Student Loans', value: studentLoans, color: '#ec4899' },
    { name: 'Credit Cards', value: creditCards, color: '#f59e0b' },
    { name: 'Personal Loans', value: personalLoans, color: '#14b8a6' },
    { name: 'Other', value: otherDebts, color: '#64748b' }
  ].filter(item => item.value > 0);

  return (
    <article className="max-w-7xl mx-auto space-y-12 animate-in fade-in duration-500 pb-24">
      {/* Header */}
      <header className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 p-10 md:p-16 rounded-[4rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -mr-32"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-4 py-1.5 bg-blue-500 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg">Mortgage Qualifier</span>
            <span className="text-blue-200 font-bold text-[10px] uppercase tracking-widest">28/36 Guideline</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">
            Debt-to-Income <span className="text-blue-300">Ratio Calculator</span>
          </h1>
          <p className="text-lg text-blue-100 max-w-3xl font-medium leading-relaxed">
            Add up your monthly debt payments and compare them with your gross income, the way mortgage lenders do. The traditional guideline is housing at or under 28% and all debt at or under 36%; many loan programs allow more.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-2xl">
              <div className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">Your DTI Ratio</div>
              <div className="text-3xl font-black">{pct(calculations.backEndRatio)}</div>
            </div>
            <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-2xl">
              <div className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">Status</div>
              <div className={`text-2xl font-black text-${calculations.statusColor}-300`}>{calculations.status.toUpperCase()}</div>
            </div>
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-1 space-y-6">
          <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-6">Monthly Income</h3>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Gross Monthly Income</label>
                <input aria-label="Gross Monthly Income"
                  type="number" inputMode="decimal"
                  value={grossMonthlyIncome}
                  onChange={(e) => setGrossMonthlyIncome(Number(e.target.value))}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all text-lg font-semibold"
                />
                <p className="text-xs text-slate-500 mt-1">Before taxes (salary, wages)</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Additional Income (Optional)</label>
                <input aria-label="Additional Income (Optional)"
                  type="number" inputMode="decimal"
                  value={additionalIncome}
                  onChange={(e) => setAdditionalIncome(Number(e.target.value))}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all text-lg font-semibold"
                />
                <p className="text-xs text-slate-500 mt-1">Bonuses, rental, side income</p>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-6">Monthly Debt Payments</h3>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Housing Payment</label>
                <input aria-label="Housing Payment"
                  type="number" inputMode="decimal"
                  value={mortgageOrRent}
                  onChange={(e) => setMortgageOrRent(Number(e.target.value))}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all text-lg font-semibold"
                />
                <p className="text-xs text-slate-500 mt-1">Applying for a mortgage? Use the new payment including tax, insurance and HOA</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Car Payments</label>
                <input aria-label="Car Payments"
                  type="number" inputMode="decimal"
                  value={carPayments}
                  onChange={(e) => setCarPayments(Number(e.target.value))}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all text-lg font-semibold"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Student Loans</label>
                <input aria-label="Student Loans"
                  type="number" inputMode="decimal"
                  value={studentLoans}
                  onChange={(e) => setStudentLoans(Number(e.target.value))}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all text-lg font-semibold"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Credit Card Minimums</label>
                <input aria-label="Credit Card Minimums"
                  type="number" inputMode="decimal"
                  value={creditCards}
                  onChange={(e) => setCreditCards(Number(e.target.value))}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all text-lg font-semibold"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Personal Loans</label>
                <input aria-label="Personal Loans"
                  type="number" inputMode="decimal"
                  value={personalLoans}
                  onChange={(e) => setPersonalLoans(Number(e.target.value))}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all text-lg font-semibold"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Other Debts</label>
                <input aria-label="Other Debts"
                  type="number" inputMode="decimal"
                  value={otherDebts}
                  onChange={(e) => setOtherDebts(Number(e.target.value))}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all text-lg font-semibold"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-2 space-y-8">
          {/* DTI Status Card */}
          <section className={`bg-gradient-to-br from-${calculations.statusColor}-50 to-white p-8 rounded-3xl border-2 border-${calculations.statusColor}-200 shadow-lg`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black text-slate-900">Your DTI Analysis</h3>
              <div className={`px-6 py-2 bg-${calculations.statusColor}-500 text-white rounded-full font-black text-sm uppercase tracking-wider`}>
                {calculations.status}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <div className="text-sm font-bold text-slate-600 mb-2">Front-End Ratio (Housing Only)</div>
                <div className="text-4xl font-black text-indigo-600 mb-2">{pct(calculations.frontEndRatio)}</div>
                <div className="text-xs text-slate-500">Guideline: 28% or less</div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <div className="text-sm font-bold text-slate-600 mb-2">Back-End Ratio (All Debt)</div>
                <div className="text-4xl font-black text-rose-600 mb-2">{pct(calculations.backEndRatio)}</div>
                <div className="text-xs text-slate-500">Guideline: 36% or less</div>
              </div>
            </div>

            <div className={`bg-${calculations.statusColor}-100 border-2 border-${calculations.statusColor}-300 rounded-2xl p-6`}>
              <p className="text-slate-800 font-semibold leading-relaxed">{calculations.statusMessage}</p>
            </div>
          </section>

          {/* Income vs Debt Visualization */}
          <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-6">Income vs Debt Breakdown</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: any) => `$${Number(value).toLocaleString()}`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={debtBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {debtBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: any) => `$${Number(value).toLocaleString()}`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* Maximum Affordable Debt */}
          <section className="bg-gradient-to-br from-indigo-50 to-white p-8 rounded-3xl border border-indigo-200 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-6">What Each Limit Allows on Your Income</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-2xl border-2 border-emerald-300">
                <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2">Housing (28%)</div>
                <div className="text-3xl font-black text-emerald-600">{usd(calculations.maxHousingAt28)}</div>
                <div className="text-xs text-slate-500 mt-2">per month</div>
              </div>

              <div className="bg-white p-6 rounded-2xl border-2 border-blue-300">
                <div className="text-xs font-bold text-blue-700 uppercase tracking-wider mb-2">All debt (36%)</div>
                <div className="text-3xl font-black text-blue-600">{usd(calculations.maxDebtAt36)}</div>
                <div className="text-xs text-slate-500 mt-2">per month</div>
              </div>

              <div className="bg-white p-6 rounded-2xl border-2 border-orange-300">
                <div className="text-xs font-bold text-orange-700 uppercase tracking-wider mb-2">All debt, FHA standard (43%)</div>
                <div className="text-3xl font-black text-orange-600">{usd(calculations.maxDebtAt43)}</div>
                <div className="text-xs text-slate-500 mt-2">per month</div>
              </div>
            </div>

            <div className="mt-6 bg-indigo-100 border-2 border-indigo-300 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">💡</span>
                <span className="font-black text-indigo-900">Room Under the 36% Guideline</span>
              </div>
              <p className="text-slate-700">
                {calculations.remainingDebtCapacity >= 0 ? (
                  <>Your payments are <strong>{usd(calculations.remainingDebtCapacity)}/month</strong> under the 36% guideline for total debt.</>
                ) : (
                  <>Your payments are <strong>{usd(-calculations.remainingDebtCapacity)}/month</strong> over the 36% guideline for total debt.</>
                )}
              </p>
            </div>
          </section>

          {/* Program limits */}
          <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-4">DTI Limits by Loan Program</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-900">
                    <th className="py-2 pr-4">Program</th><th className="py-2 pr-4">Standard (housing / total)</th><th className="py-2">How far it can stretch</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr className="border-b border-slate-100"><td className="py-2 pr-4">Fannie Mae conventional</td><td className="py-2 pr-4">36% total</td><td className="py-2">45% with set credit score and reserves; 50% through its automated system</td></tr>
                  <tr className="border-b border-slate-100"><td className="py-2 pr-4">FHA (manual underwriting)</td><td className="py-2 pr-4">31% / 43%</td><td className="py-2">Up to 40% / 50% with a 580+ score and two compensating factors</td></tr>
                  <tr className="border-b border-slate-100"><td className="py-2 pr-4">VA</td><td className="py-2 pr-4">41% total</td><td className="py-2">Can be exceeded; the lender also tests residual income</td></tr>
                  <tr><td className="py-2 pr-4">USDA guaranteed</td><td className="py-2 pr-4">29% / 41%</td><td className="py-2">Up to 32% / 44% on manual purchase files with a 680+ score and a compensating factor</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-3">Individual lenders can set stricter limits than the program.</p>
          </section>
        </div>
      </div>

      {/* AdPlacement */}

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="Debt-to-Income Ratio Calculator"
        calculatorUrl="https://quantcurb.com/debt-to-income-ratio-calculator/"
        faqs={[
          {
            question: "What is debt-to-income ratio and how do I calculate it?",
            answer: "Debt-to-income ratio is your total monthly debt payments divided by your gross (before tax) monthly income. With $2,500 of payments and $7,500 of income it is $2,500 / $7,500 = 33.3%. Lenders use it, with your credit and savings, to judge whether you can carry a new loan."
          },
          {
            question: "What is a good debt-to-income ratio?",
            answer: "The traditional guideline is 36% or less for all debt, with 28% or less going to housing. That is not a hard cut-off: Fannie Mae's automated system accepts up to 50%, and FHA's standard manual limit is 43%. A lower ratio leaves you more room in the budget whatever a lender would approve."
          },
          {
            question: "What is the 28/36 rule for debt-to-income ratio?",
            answer: "It is a rule of thumb: housing costs at or under 28% of gross monthly income (the front-end ratio) and all debt payments at or under 36% (the back-end ratio). On $7,500 a month that is $2,100 for housing and $2,700 for all debt, so $600 would be left for car, student loan and card payments."
          },
          {
            question: "What debts are included in DTI ratio?",
            answer: "Count the housing payment, car loans and leases, student loans, minimum credit card payments, personal loans, and alimony or child support you pay. For a mortgage, the housing part includes property tax, homeowners insurance, mortgage insurance and HOA dues. Leave out groceries, utilities, phone bills, health or car insurance and income tax."
          },
          {
            question: "What is the maximum DTI ratio for a mortgage?",
            answer: "It depends on the program. Fannie Mae: 36% on manually underwritten loans, 45% with higher credit and reserves, 50% through its automated system. FHA manual underwriting: 43%, up to 50% with two compensating factors. VA: 41% is the standard, but it can be exceeded when residual income is strong. USDA guaranteed loans: 41%, up to 44% with a waiver."
          },
          {
            question: "How can I lower my debt-to-income ratio?",
            answer: "Only two things move it: smaller monthly payments or higher gross income. Paying off a loan with a small balance and a large payment helps most per dollar, because the whole payment disappears. Paying extra on a loan without finishing it does not change the ratio, since the required payment stays the same. A lower-priced home or a larger down payment cuts the housing part. Asking for a higher card limit helps your credit utilization, not your DTI."
          },
          {
            question: "Does DTI include rent or just mortgage?",
            answer: "For a personal budget, count your rent. When you apply for a mortgage on a home you will live in, the lender replaces your rent with the proposed housing payment (principal, interest, property tax, insurance and HOA dues). Enter that figure in the Housing Payment box to see the ratio a lender would see."
          },
          {
            question: "What is front-end vs back-end DTI ratio?",
            answer: "Front-end is the housing payment alone divided by gross income. Back-end is every debt payment, housing included, divided by gross income. When someone says DTI without saying which, they usually mean the back-end ratio."
          }
        ]}
      />

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'Fannie Mae Selling Guide B3-6-02: Debt-to-Income Ratios', url: 'https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios' },
          { label: 'HUD Mortgagee Letter 2014-02: FHA manual underwriting ratios', url: 'https://www.hud.gov/sites/documents/14-02ml.pdf' },
          { label: '38 CFR 36.4340: VA underwriting standards', url: 'https://www.law.cornell.edu/cfr/text/38/36.4340' },
          { label: 'USDA Rural Development HB-1-3555, Chapter 11: Ratio Analysis', url: 'https://www.rd.usda.gov/files/3555-1chapter11.pdf' },
        ]}
      />
    </article>
  );
};

export default DTICalculator;
