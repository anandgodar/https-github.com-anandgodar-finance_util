import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const StudentLoanRefinanceMath2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>⏱️ 6 min read</span>
          <span>•</span>
          <span>🎓 Student Loans</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Should You Refinance Your Student Loans? The Math You Need to Know
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          On $60,000 with 10 years left, cutting the rate from 7% to 5.5% saves about $5,500 of interest if you keep the same term. Stretching to
          15 years costs more than not refinancing. With federal loans you also give up income-driven plans and forgiveness for good.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Simulate your new monthly payment</h3>
              <p className="text-sm text-slate-600">
                Compare the payment and total interest of your current loan and an offer.
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.LOAN_COMPARE)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Loan Comparison →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('what')} className="text-indigo-600 hover:underline">1. What refinancing actually does</button></li>
          <li><button onClick={() => scrollToSection('math')} className="text-indigo-600 hover:underline">2. Refinancing math: a worked example</button></li>
          <li><button onClick={() => scrollToSection('tradeoffs')} className="text-indigo-600 hover:underline">3. Federal protections you lose</button></li>
          <li><button onClick={() => scrollToSection('when')} className="text-indigo-600 hover:underline">4. When refinancing makes sense</button></li>
          <li><button onClick={() => scrollToSection('steps')} className="text-indigo-600 hover:underline">5. Step-by-step: how to evaluate an offer</button></li>
          <li><button onClick={() => scrollToSection('mistakes')} className="text-indigo-600 hover:underline">6. Common mistakes</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">7. FAQ</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">8. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="what" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What refinancing actually does</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Refinancing means a <strong>private lender</strong> (a bank, credit union, or online lender) pays off your
            existing student loans and gives you one new private loan with a new interest rate, a new term, and new
            rules. The rate you get depends mostly on your credit score, income, existing debts, and whether you add a
            cosigner. You can usually choose a fixed rate or a variable rate, and a term somewhere between about 5 and 20
            years.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            This is not the same as a federal <strong>Direct Consolidation Loan</strong>. Federal consolidation combines
            federal loans into one federal loan at the weighted average of your old rates (rounded up slightly), so it does
            not lower your rate, but it keeps the loan federal. Private refinancing can lower the rate, but a refinanced
            federal loan is no longer a federal loan, and that change cannot be undone.
          </p>
          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-xl">
            <p className="text-indigo-900 font-semibold text-lg mb-2">💡 The two questions that matter</p>
            <p className="text-indigo-800">
              1) Does the new loan cost less in <strong>total</strong> (not just per month)? 2) Are you willing to give up
              every federal benefit attached to the loans you refinance? If the answer to either is no, refinancing
              probably isn&apos;t worth it.
            </p>
          </div>
        </section>

        <section id="math" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The math: interest savings vs term length</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            A lower rate can reduce total interest, but extending the term can offset savings. Compare total interest and
            payoff timelines, not just the monthly payment.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Hypothetical example:</strong> you owe $60,000 at 7% with 10 years left. A lender offers a 5.5% fixed
            rate (both rates are illustrative, not current market quotes). Here is how the term you pick changes the
            outcome, using standard amortization:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Scenario</th>
                  <th className="text-left p-4 font-black text-slate-900">Monthly Payment</th>
                  <th className="text-left p-4 font-black text-slate-900">Total Interest</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Keep: 7%, 10 years</td>
                  <td className="p-4 text-slate-700">$696.65</td>
                  <td className="p-4 font-bold text-slate-900">$23,598</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Refi: 5.5%, 7 years</td>
                  <td className="p-4 text-slate-700">$862.20</td>
                  <td className="p-4 font-bold text-slate-900">$12,425</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Refi: 5.5%, 10 years</td>
                  <td className="p-4 text-slate-700">$651.16</td>
                  <td className="p-4 font-bold text-slate-900">$18,139</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Refi: 5.5%, 15 years</td>
                  <td className="p-4 text-slate-700">$490.25</td>
                  <td className="p-4 font-bold text-slate-900">$28,245</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Keeping the same 10-year term saves about <strong>$5,459</strong> in interest and $45 a month. The 15-year
            option feels best at checkout because the payment drops by about $206, yet it costs roughly{' '}
            <strong>$4,647 more</strong> in interest than not refinancing at all. The 7-year option saves the most, but
            only if the higher payment fits your budget. You can plug your own numbers into the{' '}
            <a href="/loan-comparison-tool/" className="text-indigo-600 font-semibold hover:underline">loan comparison tool</a>{' '}
            or see the amortization schedule in the{' '}
            <a href="/loan-emi-calculator/" className="text-indigo-600 font-semibold hover:underline">loan payment calculator</a>.
          </p>
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl mt-6">
            <p className="text-emerald-900 font-semibold text-lg mb-2">✅ Federal loans: count the auto pay cut first</p>
            <p className="text-emerald-800">
              Eligible federal Direct Loans enrolled in auto pay by December 31, 2026 get a 1-point rate cut through June 30, 2028 (0.25 points after that). In this example, keeping the 7% federal loan with that cut and the same $696.65 payment brings interest down to about $21,100, so refinancing at 5.5% saves about $3,000 instead of $5,459. If you only need a lower payment, an income-driven plan may give it without losing federal protections.
            </p>
          </div>
        </section>

        <section id="tradeoffs" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Federal protections you give up</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            When a federal loan is refinanced into a private loan, it loses its federal benefits permanently. You cannot
            move it back into the federal system later. The main protections you give up:
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Income-driven repayment plans:</strong> payments tied to your income instead of your balance, including the Repayment Assistance Plan (RAP), which opened on July 1, 2026.</li>
            <li>• <strong>Public Service Loan Forgiveness eligibility:</strong> payments on a private loan never count toward PSLF.</li>
            <li>• <strong>Deferment and forbearance options:</strong> federal pauses for unemployment, economic hardship, military service, and similar situations. (Hardship and unemployment deferments end for loans made on or after July 1, 2027.) Private lenders may offer some forbearance, but terms are set by the lender.</li>
            <li>• <strong>Death and disability discharge:</strong> federal loans are discharged on the borrower&apos;s death or total and permanent disability; private lender policies vary.</li>
            <li>• <strong>Fixed federal rates:</strong> federal loans have fixed rates for life. A variable-rate private loan can become more expensive if rates rise.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            The federal plans changed in 2026: SAVE ended, RAP opened on July 1, and borrowers with any loan paid out since then can use only RAP or
            the Tiered Standard plan. Our{' '}<a href="/blog/student-loan-repayment-strategies-2025/" className="text-indigo-600 font-semibold hover:underline">student loan repayment guide</a>{' '}
            shows what RAP and IBR would cost at your income, so you know what you&apos;d be trading away.
          </p>
        </section>

        <section id="when" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">When refinancing makes sense</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Refinancing can be smart if you have stable income, high-interest private loans, and no plans to use federal
            programs. Always run the numbers first.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-emerald-200 rounded-xl p-6">
              <h3 className="font-bold text-emerald-700 text-lg mb-2">✅ Usually a better fit</h3>
              <ul className="space-y-1 text-slate-700">
                <li>• You hold <strong>private</strong> loans at a high rate (nothing federal to lose)</li>
                <li>• Your income is stable and you have an emergency fund</li>
                <li>• Your credit has improved since you first borrowed</li>
                <li>• You can keep the same or a shorter term</li>
                <li>• You don&apos;t work, or plan to work, in public service</li>
              </ul>
            </div>
            <div className="bg-white border border-red-200 rounded-xl p-6">
              <h3 className="font-bold text-red-700 text-lg mb-2">❌ Usually a poor fit</h3>
              <ul className="space-y-1 text-slate-700">
                <li>• You&apos;re pursuing PSLF or another forgiveness program</li>
                <li>• Your payment would be much lower on an income-driven plan</li>
                <li>• Your job or income is uncertain</li>
                <li>• The rate cut is small or only available as a variable rate</li>
                <li>• You&apos;d need a much longer term to afford the payment</li>
              </ul>
            </div>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            You also don&apos;t have to refinance everything. Many borrowers refinance only their private loans, or only
            their highest-rate federal loans, and leave the rest federal as a safety net.
          </p>
        </section>

        <section id="steps" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Step-by-step: how to evaluate an offer</h2>
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">1. List every loan</h3>
              <p className="text-slate-700">Note each balance, rate, remaining term, and whether it is federal or private. Your federal loans are listed in your studentaid.gov account.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">2. Price your federal alternative</h3>
              <p className="text-slate-700">Use the Repayment Calculator at studentaid.gov to see your payment under the plans available to you. That is the baseline a private offer has to beat.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">3. Prequalify with several lenders</h3>
              <p className="text-slate-700">Many lenders show estimated rates with a soft credit check. Compare the APR, fixed vs variable, any fees, and the exact term.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">4. Compare total cost at the same term</h3>
              <p className="text-slate-700">Calculate total interest for your current loans and each offer over the same number of years, as in the table above.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">5. Read the hardship and cosigner terms</h3>
              <p className="text-slate-700">Check what forbearance the lender offers, what happens on death or disability, and whether a cosigner can be released later.</p>
            </div>
          </div>
        </section>

        <section id="mistakes" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Common mistakes</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Judging by monthly payment alone.</strong> A longer term can turn a lower rate into a higher total cost.</li>
            <li>• <strong>Refinancing federal loans while unsure about your career.</strong> A future public-service job could have made PSLF valuable.</li>
            <li>• <strong>Picking variable just because it starts lower.</strong> On a 10- to 15-year loan, rates can move a lot.</li>
            <li>• <strong>Forgetting the tax deduction still applies.</strong> Interest on a refinanced education loan can still count toward the student loan interest deduction, up to $2,500 a year. For 2026 it phases out between $85,000 and $100,000 of modified AGI ($175,000 to $205,000 filing jointly). For 2027 the ranges are $90,000 to $105,000 and $180,000 to $210,000.</li>
            <li>• <strong>Skipping the emergency fund.</strong> Without federal hardship options, a cash cushion matters more. See our <a href="/blog/6-month-emergency-fund-rule/" className="text-indigo-600 font-semibold hover:underline">emergency fund guide</a>.</li>
          </ul>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Can I move a refinanced loan back to federal?</h3>
              <p className="text-slate-700">No. Once a private lender pays off your federal loan, the new loan is private for good.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Does refinancing hurt my credit?</h3>
              <p className="text-slate-700">A formal application usually triggers a hard inquiry, which can cause a small, temporary dip. Prequalification with a soft check does not.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Can I refinance more than once?</h3>
              <p className="text-slate-700">Generally yes. If your credit or income improves, or rates fall, you can refinance a private loan again with another lender.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Is federal consolidation a cheaper alternative?</h3>
              <p className="text-slate-700">It won&apos;t lower your rate. It keeps the loan federal, but it counts as a new loan, so check with your servicer first: one made after July 1, 2026 can limit you to RAP or the Tiered Standard plan.</p>
            </div>
          </div>
          <p className="text-sm text-slate-500">This article is educational and not individualized financial advice.</p>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <a href="https://studentaid.gov/sites/default/files/IncomeDrivenRepayment-en-us.pdf" className="text-indigo-600 font-semibold hover:underline">Federal Student Aid: income-driven repayment plan request</a>: payment formulas, eligibility and the July 1, 2028 end of PAYE and ICR</li>
            <li>• <a href="https://studentaid.gov/sites/default/files/MasterPromissoryNoteMPNDirectSubsidizedLoansandDirectUnsubsidizedLoans-en-us.pdf" className="text-indigo-600 font-semibold hover:underline">Federal Student Aid: Master Promissory Note</a>: Tiered Standard terms and RAP benefits</li>
            <li>• <a href="https://edfinancial.studentaid.gov/lower-payment-options" className="text-indigo-600 font-semibold hover:underline">Edfinancial (federal loan servicer)</a>: plan rules, the 1% auto pay reduction and its December 31, 2026 deadline</li>
            <li>• <a href="https://www.ed.gov/media/document/rise-final-rule-fact-sheet-113947.pdf" className="text-indigo-600 font-semibold hover:underline">U.S. Department of Education: final rule fact sheet</a>: new loan limits</li>
            <li>• <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" className="text-indigo-600 font-semibold hover:underline">IRS Rev. Proc. 2025-32</a>: 2026 student loan interest income limits</li>
            <li>• <a href="https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" className="text-indigo-600 font-semibold hover:underline">IRS Rev. Proc. 2026-35</a>: 2027 student loan interest income limits</li>
          </ul>
          <p className="text-sm text-slate-500">Examples use standard monthly amortization and hypothetical rates.</p>
        </section>
      </article>
    </div>
  );
};

export default StudentLoanRefinanceMath2026;
