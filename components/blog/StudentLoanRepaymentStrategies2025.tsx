'use client';


import React from 'react';
import { ToolType } from '../../types';
import AdPlacement from '../AdPlacement';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const StudentLoanRepaymentStrategies2025: React.FC<BlogProps> = ({ onNavigate }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-24">
      <header className="space-y-6">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span>📅 Updated December 2026</span>
          <span>•</span>
          <span>⏱️ 8 min read</span>
          <span>•</span>
          <span>🎓 Student Loans</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Student Loan Repayment in 2026: RAP, IBR and the End of SAVE
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
            The federal repayment plans changed on July 1, 2026. The SAVE plan is gone, the new <strong>Repayment Assistance Plan (RAP)</strong>{' '}
          is open, and two older plans close by July 1, 2028. This guide shows which plans you can use, what RAP would cost you, and how to
          pay a loan off faster.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Calculate Your Student Loan Payment
              </h3>
              <p className="text-sm text-slate-600">
                Enter a balance, rate and term, then add an extra monthly payment to see the interest saved
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.EMI_CALC)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Loan Calculator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('repayment-plans')} className="text-indigo-600 hover:underline">1. Which plans you can use</button></li>
          <li><button onClick={() => scrollToSection('income-driven')} className="text-indigo-600 hover:underline">2. Income-driven plans: RAP, IBR and the end of SAVE</button></li>
          <li><button onClick={() => scrollToSection('loan-forgiveness')} className="text-indigo-600 hover:underline">3. Loan forgiveness and taxes</button></li>
          <li><button onClick={() => scrollToSection('refinancing')} className="text-indigo-600 hover:underline">4. Refinancing with a private lender</button></li>
          <li><button onClick={() => scrollToSection('pay-off-faster')} className="text-indigo-600 hover:underline">5. How to pay student loans off faster</button></li>
          <li><button onClick={() => scrollToSection('tax-benefits')} className="text-indigo-600 hover:underline">6. Student loan interest deduction</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">7. Frequently asked questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">8. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="repayment-plans" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Which plans you can use</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            It depends on when your loans were paid out:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Your Direct Loans</th>
                  <th className="text-left p-4 font-black text-slate-900">Plans open to you</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">All paid out before July 1, 2026</td>
                  <td className="p-4 text-slate-700">Standard, Graduated, Extended, RAP, IBR, and (until they close) PAYE and ICR</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Any loan paid out on or after July 1, 2026</td>
                  <td className="p-4 text-slate-700">RAP or Tiered Standard only, <strong>for all your Direct Loans, including the older ones</strong></td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Parent PLUS, or a consolidation that includes one</td>
                  <td className="p-4 text-slate-700">Not eligible for RAP</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The second row is easy to miss. If you have older loans on IBR or PAYE, taking one new federal loan now can move all of them onto the
            new plans.
          </p>
          <h3 className="text-xl font-bold text-slate-900">Fixed-payment plans</h3>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Plan</th>
                  <th className="text-left p-4 font-black text-slate-900">Payment</th>
                  <th className="text-left p-4 font-black text-slate-900">Term</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Standard (older loans)</td>
                  <td className="p-4 text-slate-700">Fixed, at least $50 a month</td>
                  <td className="p-4 text-slate-700">Up to 10 years</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Graduated (older loans)</td>
                  <td className="p-4 text-slate-700">Starts lower, usually rises every two years</td>
                  <td className="p-4 text-slate-700">Up to 10 years</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Extended (older loans)</td>
                  <td className="p-4 text-slate-700">Fixed or graduated; needs more than $30,000 of loans</td>
                  <td className="p-4 text-slate-700">Up to 25 years</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Tiered Standard (new loans)</td>
                  <td className="p-4 text-slate-700">Fixed, at least $50 a month</td>
                  <td className="p-4 text-slate-700">Under $25,000: 10 years<br />$25,000 to under $50,000: 15 years<br />$50,000 to under $100,000: 20 years<br />$100,000 or more: 25 years</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The longer tiers lower the payment but raise the cost. Hypothetical: $60,000 at 7% costs $696.65 a month and about $23,600 of interest
            over 10 years. Over the 20-year tier it is $465.18 a month and about $51,600 of interest. You can always pay extra.
          </p>
        </section>

        <section id="income-driven" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Income-driven plans: RAP, IBR and the end of SAVE</h2>
          <h3 className="text-xl font-bold text-slate-900">How RAP sets your payment</h3>
          <p className="text-lg text-slate-700 leading-relaxed">
            RAP takes a percentage of your whole adjusted gross income (AGI), divides by 12, and subtracts $50 for each dependent you claim. The
            lowest payment is $10 a month.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">AGI</th>
                  <th className="text-left p-4 font-black text-slate-900">Percentage</th>
                  <th className="text-left p-4 font-black text-slate-900">Example payment, no dependents</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$10,000 or less</td>
                  <td className="p-4 text-slate-700">$120 a year</td>
                  <td className="p-4 text-slate-700">$10</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$20,001 to $30,000</td>
                  <td className="p-4 text-slate-700">2%</td>
                  <td className="p-4 text-slate-700">$50 at $30,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$40,001 to $50,000</td>
                  <td className="p-4 text-slate-700">4%</td>
                  <td className="p-4 text-slate-700">$150 at $45,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$50,001 to $60,000</td>
                  <td className="p-4 text-slate-700">5%</td>
                  <td className="p-4 text-slate-700">$229 at $55,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$70,001 to $80,000</td>
                  <td className="p-4 text-slate-700">7%</td>
                  <td className="p-4 text-slate-700">$438 at $75,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$90,001 to $100,000</td>
                  <td className="p-4 text-slate-700">9%</td>
                  <td className="p-4 text-slate-700">$713 at $95,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Over $100,000</td>
                  <td className="p-4 text-slate-700">10%</td>
                  <td className="p-4 text-slate-700">$1,000 at $120,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The percentage goes up one point for each $10,000 of income, from 1% above $10,000 to 10% above $100,000. With two dependents, the
            $55,000 borrower pays $129 instead of $229.
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Unpaid interest is waived.</strong> If you pay in full and on time and the payment does not cover the month&apos;s interest, you do not owe the rest.</li>
            <li>• <strong>Your balance goes down.</strong> If an on-time payment reduces principal by less than $50, the government adds a matching reduction, up to $50 and never more than you paid.</li>
            <li>• <strong>Forgiveness takes longer.</strong> The balance is forgiven after 360 qualifying payments, at least 30 years.</li>
            <li>• <strong>Marriage:</strong> your spouse&apos;s income generally counts only if you file a joint return.</li>
          </ul>
          <h3 className="text-xl font-bold text-slate-900">IBR, PAYE and ICR</h3>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Plan</th>
                  <th className="text-left p-4 font-black text-slate-900">Payment</th>
                  <th className="text-left p-4 font-black text-slate-900">Forgiveness</th>
                  <th className="text-left p-4 font-black text-slate-900">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">IBR</td>
                  <td className="p-4 text-slate-700">15% of discretionary income, or 10% if you were a new borrower on or after July 1, 2014. Never more than the 10-year standard payment.</td>
                  <td className="p-4 text-slate-700">25 years, or 20 for those new borrowers</td>
                  <td className="p-4 text-slate-700">Open to older loans, no closing date announced</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">PAYE</td>
                  <td className="p-4 text-slate-700">10% of discretionary income</td>
                  <td className="p-4 text-slate-700">20 years</td>
                  <td className="p-4 text-slate-700">You must leave before July 1, 2028</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">ICR</td>
                  <td className="p-4 text-slate-700">Up to 20% of discretionary income</td>
                  <td className="p-4 text-slate-700">25 years</td>
                  <td className="p-4 text-slate-700">You must leave before July 1, 2028</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            For IBR, discretionary income is AGI above 150% of the federal poverty guideline. At lower incomes RAP is often close to IBR or cheaper. At
            higher incomes IBR has the advantage of a payment cap. Hypothetical, single borrower on the 10% version of IBR, 2026 poverty guideline
            of $15,960:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">AGI</th>
                  <th className="text-left p-4 font-black text-slate-900">RAP</th>
                  <th className="text-left p-4 font-black text-slate-900">IBR (10%)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$30,000</td>
                  <td className="p-4 text-slate-700">$50</td>
                  <td className="p-4 text-slate-700">$51</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$55,000</td>
                  <td className="p-4 text-slate-700">$229</td>
                  <td className="p-4 text-slate-700">$259</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$75,000</td>
                  <td className="p-4 text-slate-700">$438</td>
                  <td className="p-4 text-slate-700">$426</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$95,000</td>
                  <td className="p-4 text-slate-700">$713</td>
                  <td className="p-4 text-slate-700">$592</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-xl font-bold text-slate-900">If you were in SAVE</h3>
          <p className="text-lg text-slate-700 leading-relaxed">
            A court ended SAVE in March 2026. Servicers began sending notices on July 1, 2026, in groups, with every borrower due one by the end of the
            year. You have <strong>90 days from your own notice</strong> to choose another plan. If you do not, the servicer puts you in the Standard
            or Tiered Standard plan, which can mean a much higher payment. Check your servicer account for your date.
          </p>
          <h3 className="text-xl font-bold text-slate-900">Two dates to know</h3>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>December 31, 2026:</strong> the deadline to enroll in auto pay for a 1-point rate cut on eligible Direct Loans, which runs through June 30, 2028. The usual auto pay cut is 0.25 points.</li>
            <li>• <strong>July 1, 2028:</strong> PAYE and ICR borrowers must have moved to another plan.</li>
          </ul>
        </section>

        <section id="loan-forgiveness" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Loan forgiveness programs</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Public Service Loan Forgiveness (PSLF):</strong> forgives the rest of your Direct Loans after 120 qualifying monthly payments while you work full time for a government or eligible nonprofit employer. RAP and the other income-driven plans count. Certify your employment regularly at studentaid.gov.</li>
            <li>• <strong>Teacher Loan Forgiveness:</strong> up to $17,500 after five complete, consecutive years of full-time teaching at a qualifying low-income school. The amount depends on the subject you teach, and the same years cannot also count toward PSLF.</li>
            <li>• <strong>Income-driven forgiveness:</strong> the balance left after 20 to 25 years on the older plans or 30 years on RAP.</li>
            <li>• <strong>Borrower defense:</strong> discharge if your school misled you or broke certain laws.</li>
          </ul>
          <h3 className="text-xl font-bold text-slate-900">Is forgiven debt taxed?</h3>
          <p className="text-lg text-slate-700 leading-relaxed">
            Debt forgiven under an <strong>income-driven plan in 2026 or later is generally taxable</strong> federal income, because the temporary
            exclusion ended on December 31, 2025. PSLF, Teacher Loan Forgiveness, and discharges for death or total and permanent disability are not
            taxed. If you owe more than you own when the debt is forgiven, you may be able to exclude some of it with IRS Form 982. State rules vary.
          </p>
        </section>

        <section id="refinancing" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Refinancing with a private lender</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Refinancing replaces your loans with a new private loan. It can lower the rate, but a federal loan that is refinanced permanently loses
            RAP and IBR, PSLF, federal deferment and forbearance, and federal discharge rules.
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Usually a better fit:</strong> private loans at a high rate, a stable income, an emergency fund, and the same or a shorter term.</li>
            <li>• <strong>Usually a poor fit:</strong> you are working toward PSLF, your income is uncertain, or you need a longer term to afford the payment.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            Our{' '}<a href="/blog/student-loan-refinance-math/" className="text-indigo-600 font-semibold hover:underline">student loan refinance math guide</a>{' '}
            works through a full example, including the effect of the federal auto pay rate cut.
          </p>
        </section>

        <section id="pay-off-faster" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How to pay student loans off faster</h2>

          <p className="text-lg text-slate-700 leading-relaxed">
            Extra payments make sense when you are not aiming for forgiveness. If you are, paying more than required can waste money.
          </p>

          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h4 className="font-bold text-slate-900 text-lg mb-3">1. Make Extra Payments</h4>
              <p className="text-slate-700 mb-3">
                Pay more than the minimum payment. Even an extra $50-100/month can shave years off your loan term.
                Always specify that extra payments go toward <strong>principal</strong>, not future payments.
              </p>
              <p className="text-sm text-slate-600 italic">
                Example (hypothetical): $30,000 loan at 6% for 10 years. Standard payment: $333/month, about $9,967 of
                total interest. Add $100/month extra: paid off in about 7 years and 2 months instead of 10, saving roughly
                $3,000 in interest.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h4 className="font-bold text-slate-900 text-lg mb-3">2. Use the Debt Avalanche Method</h4>
              <p className="text-slate-700 mb-3">
                Pay minimums on all loans, then put all extra money toward the loan with the <strong>highest interest rate</strong>.
                Once that's paid off, move to the next highest rate. This saves the most money in interest. See{' '}
                <a href="/blog/snowball-vs-avalanche-debt-payoff/" className="text-indigo-600 font-semibold hover:underline">snowball vs avalanche</a>{' '}
                for a side-by-side example.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h4 className="font-bold text-slate-900 text-lg mb-3">3. Make Bi-Weekly Payments</h4>
              <p className="text-slate-700 mb-3">
                Instead of monthly payments, make half-payments every two weeks. This results in 26 half-payments per year
                (equivalent to 13 full payments), paying off your loan faster. Confirm with your servicer how it applies
                partial and extra payments.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h4 className="font-bold text-slate-900 text-lg mb-3">4. Use Windfalls Strategically</h4>
              <p className="text-slate-700 mb-3">
                Apply tax refunds, bonuses, raises, and other windfalls directly to your student loan principal.
                In the $30,000, 6%, 10-year example, a $2,000 lump sum applied at the start saves about $1,550 in
                interest and ends the loan about 10 months early.
              </p>
            </div>
          </div>
        </section>

        <section id="tax-benefits" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Student loan interest deduction</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            You can deduct up to $2,500 of interest paid during the year on federal or private education loans, including refinanced ones. You do not need
            to itemize. The deduction shrinks as modified AGI rises and then disappears:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Tax year</th>
                  <th className="text-left p-4 font-black text-slate-900">Single</th>
                  <th className="text-left p-4 font-black text-slate-900">Married filing jointly</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">2026</td>
                  <td className="p-4 text-slate-700">$85,000 to $100,000</td>
                  <td className="p-4 text-slate-700">$175,000 to $205,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">2027</td>
                  <td className="p-4 text-slate-700">$90,000 to $105,000</td>
                  <td className="p-4 text-slate-700">$180,000 to $210,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            It is not available if you are married filing separately or someone else claims you as a dependent. At a 22% tax rate the full $2,500 is worth
            $550.
          </p>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently asked questions</h2>
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Should I pay off student loans or invest?</h3>
              <p className="text-slate-700">Take any employer 401(k) match first. After that, compare your loan rate with a realistic after-tax return. Paying down a 7% loan is a certain 7% saving, while market returns are not guaranteed. See{' '}<a href="/blog/should-i-pay-off-debt-or-invest-2025/" className="text-indigo-600 font-semibold hover:underline">pay off debt or invest</a>.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">What happened to the SAVE plan?</h3>
              <p className="text-slate-700">A court ended it in March 2026. Borrowers get a notice from their servicer and then 90 days to pick RAP, IBR or another plan. Anyone who does not choose is placed in a standard plan.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">How much can new students borrow now?</h3>
              <p className="text-slate-700">For loans made on or after July 1, 2026: graduate students up to $20,500 a year and $100,000 in total, professional students up to $50,000 a year and $200,000 in total, and Parent PLUS up to $20,000 a year and $65,000 per child. Grad PLUS is closed to new borrowers. Some students already enrolled before that date can keep the old limits for up to three years.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Can I still get a hardship deferment?</h3>
              <p className="text-slate-700">On existing loans, yes. Economic hardship and unemployment deferments end for loans made on or after July 1, 2027.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Should I consolidate?</h3>
              <p className="text-slate-700">Check first. A Direct Consolidation Loan is a new loan, so one made now can limit you to the new plans. Ask your servicer how it would affect IBR access and your forgiveness count.</p>
            </div>
          </div>
          <p className="text-sm text-slate-500">This article is educational and not individualized financial advice.</p>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <a href="https://studentaid.gov/sites/default/files/IncomeDrivenRepayment-en-us.pdf" className="text-indigo-600 font-semibold hover:underline">Federal Student Aid: income-driven repayment plan request</a>: payment formulas, eligibility and the July 1, 2028 end of PAYE and ICR</li>
            <li>• <a href="https://studentaid.gov/sites/default/files/MasterPromissoryNoteMPNDirectSubsidizedLoansandDirectUnsubsidizedLoans-en-us.pdf" className="text-indigo-600 font-semibold hover:underline">Federal Student Aid: Master Promissory Note</a>: Tiered Standard terms and RAP benefits</li>
            <li>• <a href="https://www.ed.gov/about/news/press-release/us-department-of-education-announces-next-steps-borrowers-enrolled-unlawful-save-plan" className="text-indigo-600 font-semibold hover:underline">U.S. Department of Education: next steps for SAVE borrowers</a>: end of SAVE and the 90-day notices</li>
            <li>• <a href="https://www.ed.gov/media/document/rise-final-rule-fact-sheet-113947.pdf" className="text-indigo-600 font-semibold hover:underline">U.S. Department of Education: final rule fact sheet</a>: new loan limits</li>
            <li>• <a href="https://edfinancial.studentaid.gov/lower-payment-options" className="text-indigo-600 font-semibold hover:underline">Edfinancial (federal loan servicer)</a>: plan rules, the 1% auto pay reduction and its December 31, 2026 deadline</li>
            <li>• <a href="https://www.taxpayeradvocate.irs.gov/news/tax-tips/what-to-know-about-student-loan-forgiveness-and-your-taxes/2026/03/" className="text-indigo-600 font-semibold hover:underline">Taxpayer Advocate Service</a>: tax on forgiven student loans</li>
            <li>• <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" className="text-indigo-600 font-semibold hover:underline">IRS Rev. Proc. 2025-32</a>: 2026 student loan interest income limits</li>
            <li>• <a href="https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" className="text-indigo-600 font-semibold hover:underline">IRS Rev. Proc. 2026-35</a>: 2027 student loan interest income limits</li>
          </ul>
          <p className="text-sm text-slate-500">Loan payment examples use standard monthly amortization. Confirm your own options in your studentaid.gov account before you switch plans.</p>
        </section>
      </article>


      <AdPlacement size="responsive" position="bottom" />

      <div className="mt-12 space-y-6">
        <h3 className="text-2xl font-black text-slate-900">Related Calculators</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate?.(ToolType.EMI_CALC)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">💳 Loan EMI Calculator</h4>
            <p className="text-sm text-slate-600">Calculate your student loan payment and see how extra payments save interest</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.CREDIT_CARD_PAYOFF)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">💳 Credit Card Payoff Calculator</h4>
            <p className="text-sm text-slate-600">If you also have credit card debt, use this to prioritize which debt to pay first</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.LOAN_COMPARE)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">⚖️ Loan Comparison Tool</h4>
            <p className="text-sm text-slate-600">Compare refinancing offers to see if refinancing makes sense</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.BLOG_DEBT_OR_INVEST)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">📊 Should I Pay Off Debt or Invest?</h4>
            <p className="text-sm text-slate-600">Decide whether to pay off student loans or invest your extra money</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentLoanRepaymentStrategies2025;
