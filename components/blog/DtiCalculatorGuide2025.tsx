'use client';

import React from 'react';
import { ToolType } from '../../types';
import AdPlacement from '../AdPlacement';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const DtiCalculatorGuide2025: React.FC<BlogProps> = ({ onNavigate }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-24">
      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>📅 Updated December 2026</span>
          <span>•</span>
          <span>⏱️ 5 min read</span>
          <span>•</span>
          <span>🏦 Mortgages</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          DTI Calculator Guide 2026: What Debt-to-Income Ratio Lenders Want
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Debt-to-income ratio (DTI) is your monthly debt payments divided by your gross monthly income. Fannie Mae allows up to 50% on
          loans approved by its software and 36% to 45% on loans a person reviews. FHA, VA and USDA each use different numbers. This
          guide shows how to work out yours and which limit applies.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Calculate Your DTI</h3>
              <p className="text-sm text-slate-600">Use our DTI calculator to see your front-end and back-end ratios.</p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.DTI_CALCULATOR)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Open DTI Calculator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('what-is-dti')} className="text-indigo-600 hover:underline">1. What is DTI?</button></li>
          <li><button onClick={() => scrollToSection('what-counts')} className="text-indigo-600 hover:underline">2. What counts (and what doesn&apos;t)</button></li>
          <li><button onClick={() => scrollToSection('example')} className="text-indigo-600 hover:underline">3. Step-by-step example</button></li>
          <li><button onClick={() => scrollToSection('28-36-rule')} className="text-indigo-600 hover:underline">4. DTI limits by loan type</button></li>
          <li><button onClick={() => scrollToSection('student-loans')} className="text-indigo-600 hover:underline">5. Student loans and DTI</button></li>
          <li><button onClick={() => scrollToSection('improve')} className="text-indigo-600 hover:underline">6. How to improve DTI</button></li>
          <li><button onClick={() => scrollToSection('mistakes')} className="text-indigo-600 hover:underline">7. Common mistakes</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">8. DTI FAQ</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">9. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="what-is-dti" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What is DTI?</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>DTI = total monthly debt payments ÷ gross monthly income.</strong> Gross means before taxes and payroll
            deductions. If you use take-home pay, your ratio will look worse than the one a lender calculates.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Mortgage lenders may look at two versions:
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Front-end ratio (housing ratio):</strong> the housing payment alone ÷ gross monthly income. The housing payment is the full PITI: principal, interest, property taxes and homeowners insurance, plus any mortgage insurance and HOA dues.</li>
            <li>• <strong>Back-end ratio (total DTI):</strong> the housing payment <em>plus</em> all other monthly debt payments ÷ gross monthly income. When people say &quot;DTI&quot; they usually mean this one.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            Fannie Mae sets a limit only on the back-end ratio. FHA&apos;s manual rules and USDA set both.
          </p>
        </section>

        <section id="what-counts" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What counts (and what doesn&apos;t)</h2>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Item</th>
                  <th className="text-left p-4 font-black text-slate-900">Is it in your DTI?</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Proposed housing payment</td>
                  <td className="p-4 text-slate-700">Yes: principal, interest, taxes, insurance, mortgage insurance and HOA dues. It replaces your current rent.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Car loan or other installment loan</td>
                  <td className="p-4 text-slate-700">Yes if more than 10 payments remain. Fannie Mae still counts a shorter one if the payment is big enough to affect your ability to pay.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Car lease</td>
                  <td className="p-4 text-slate-700">Yes, however few months are left.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Credit cards</td>
                  <td className="p-4 text-slate-700">The minimum payment, not the balance. If no minimum is reported or documented, Fannie Mae uses 5% of the balance.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Student loans</td>
                  <td className="p-4 text-slate-700">Yes, even when deferred. The amount used depends on the loan program (see below).</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Alimony and child support you pay</td>
                  <td className="p-4 text-slate-700">Yes if more than 10 months remain.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">A debt you co-signed</td>
                  <td className="p-4 text-slate-700">Yes, unless you can show 12 months of on-time payments made by the other person.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Utilities, phone, groceries, subscriptions</td>
                  <td className="p-4 text-slate-700">No.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Income taxes, health insurance, 401(k) contributions</td>
                  <td className="p-4 text-slate-700">No.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The 10-payment, lease, 5% and 12-month rules above are Fannie Mae&apos;s. Other programs are similar but not identical, so ask
            your lender how they will treat an unusual debt.
          </p>
        </section>

        <section id="example" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Step-by-step example</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Hypothetical example:</strong> a buyer earns $84,000 a year, or <strong>$7,000</strong> gross per
            month. Their debts are a $450 car payment, a $300 student loan payment, and $100 of credit card minimums, for
            $850 a month. The home they want would cost $1,900 a month in PITI.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Step</th>
                  <th className="text-left p-4 font-black text-slate-900">Calculation</th>
                  <th className="text-left p-4 font-black text-slate-900">Result</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Front-end ratio</td>
                  <td className="p-4 text-slate-700">$1,900 ÷ $7,000</td>
                  <td className="p-4 font-bold text-slate-900">27.1%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Total monthly debt</td>
                  <td className="p-4 text-slate-700">$1,900 + $850</td>
                  <td className="p-4 font-bold text-slate-900">$2,750</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Back-end ratio</td>
                  <td className="p-4 text-slate-700">$2,750 ÷ $7,000</td>
                  <td className="p-4 font-bold text-slate-900">39.3%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The front-end ratio fits the traditional 28% guideline, but the back-end ratio is above 36%. Working
            backward: 36% of $7,000 is $2,520; subtract the $850 of other debt and the traditional guideline points to a
            housing payment of about <strong>$1,670</strong>. At a 43% back-end limit, the same math allows about $2,160.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Now suppose the buyer pays off the car first. Total debt drops to $2,300, and the back-end ratio falls to
            about <strong>32.9%</strong>, comfortably inside the traditional guideline. For comparison, a $500-a-month raise without paying off the car would only bring the ratio down to 36.7%. To turn a target payment into a home price, see{' '}
            <a href="/blog/how-much-house-can-i-afford-2025/" className="text-indigo-600 font-semibold hover:underline">how much house you can afford</a>{' '}
            and the{' '}
            <a href="/mortgage-payment-calculator/" className="text-indigo-600 font-semibold hover:underline">mortgage payment calculator</a>.
          </p>
        </section>

        <section id="28-36-rule" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">DTI limits by loan type</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            There is no single legal limit. Each program publishes its own, and a lender can be stricter. These are the figures in each
            agency&apos;s own rulebook, checked in December 2026:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Loan type</th>
                  <th className="text-left p-4 font-black text-slate-900">Maximum ratios</th>
                  <th className="text-left p-4 font-black text-slate-900">How it works</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Conventional, Fannie Mae</td>
                  <td className="p-4 text-slate-700">50% total through its Desktop Underwriter software; 36% on manual review, up to 45% with enough credit score and reserves</td>
                  <td className="p-4 text-slate-700">No separate front-end limit.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Conventional, Freddie Mac</td>
                  <td className="p-4 text-slate-700">45% total on manual review</td>
                  <td className="p-4 text-slate-700">Its Loan Product Advisor software weighs the ratio with the rest of your file.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">FHA, manual review</td>
                  <td className="p-4 text-slate-700">31% housing / 43% total</td>
                  <td className="p-4 text-slate-700">37% / 47% with one compensating factor, 40% / 50% with two, both with a score of 580 or higher. Compensating factors include cash reserves, a small rise in your housing payment and enough residual income. Loans scored by FHA&apos;s automated system follow that system&apos;s decision instead.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">VA</td>
                  <td className="p-4 text-slate-700">41% total</td>
                  <td className="p-4 text-slate-700">A guideline, not a cap. The VA also checks residual income, the money left after major bills. Above 41%, a loan can still be approved with a written justification, or without that extra review if residual income beats the guideline by at least 20%.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">USDA guaranteed</td>
                  <td className="p-4 text-slate-700">34% housing / 41% total</td>
                  <td className="p-4 text-slate-700">USDA raised the housing figure from 29% in 2024. On manual review the total can go to 44% on a purchase with compensating factors and scores of 680 or higher.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-xl font-bold text-slate-900">What about 28/36 and 43%?</h3>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>28/36</strong> (housing under 28% of gross income, all debt under 36%) is a traditional budgeting guideline. It is a
            useful comfort zone, but no program in the table uses it as a cutoff.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>43%</strong> used to matter more. Federal &quot;qualified mortgage&quot; rules once set a 43% DTI limit for most loans. The
            Consumer Financial Protection Bureau replaced it with a test based on the loan&apos;s price, so 43% is no longer a general
            legal ceiling. It lives on as FHA&apos;s basic manual limit.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Being <em>approved</em> at 45% or 50% is not the same as being <em>comfortable</em> there. The ratio uses income before tax, and
            it leaves out groceries, childcare, utilities and retirement saving.
          </p>
        </section>

        <section id="student-loans" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Student loans can change your DTI by loan type</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            If your credit report shows a payment above zero, lenders generally use that payment or the one you document. The programs differ
            when the reported payment is $0, for example in deferment or on an income-driven plan:
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Fannie Mae:</strong> a documented $0 income-driven payment can count as $0. For a deferred loan the lender uses 1% of the balance or a full repayment amount.</li>
            <li>• <strong>FHA and USDA:</strong> 0.5% of the balance.</li>
            <li>• <strong>Freddie Mac:</strong> some amount above zero must always be counted.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Hypothetical example:</strong> $40,000 of deferred student loans and $7,000 of gross monthly income. At 1% the lender counts
            $400 a month, which adds 5.7 points of DTI. At 0.5% it counts $200, or 2.9 points. That gap can decide which program fits you.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Federal plans also changed in July 2026. Our <a href="/blog/student-loan-repayment-strategies-2025/" className="text-indigo-600 font-semibold hover:underline">student loan repayment guide</a>{' '}
            covers the new payment rules.
          </p>
        </section>

        <section id="improve" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How to improve DTI</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Using the buyer above ($7,000 a month, 39.3% to start), here is what each move does:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Change</th>
                  <th className="text-left p-4 font-black text-slate-900">New back-end DTI</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Pay off the credit cards ($100 minimums gone)</td>
                  <td className="p-4 text-slate-700">37.9%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Earn $500 more a month</td>
                  <td className="p-4 text-slate-700">36.7%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Choose a home that costs $250 a month less</td>
                  <td className="p-4 text-slate-700">35.7%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Pay off the car ($450 payment gone)</td>
                  <td className="p-4 text-slate-700">32.9%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Eliminate whole payments.</strong> Paying a small loan to zero removes its payment. Paying down part of a large installment loan usually leaves the required payment, and your DTI, unchanged.</li>
            <li>• <strong>Check loans near the end.</strong> An installment loan with 10 or fewer payments left may already be excluded.</li>
            <li>• <strong>Document an income-driven student loan payment</strong> so the lender does not have to use a percentage of the balance.</li>
            <li>• <strong>Add a co-borrower</strong> if it fits your situation. Their income counts, and so do their debts.</li>
            <li>• <strong>Don&apos;t open new credit before closing.</strong> A new car loan or store card can undo a preapproval.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            If you have several debts to clear, the <a href="/blog/snowball-vs-avalanche-debt-payoff/" className="text-indigo-600 font-semibold hover:underline">snowball vs avalanche guide</a>{' '}
            explains how to order them. For DTI alone, start with the debt that has the biggest payment for the smallest balance.
          </p>
        </section>

        <section id="mistakes" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Common mistakes</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Using net pay.</strong> Lenders use gross income, so your own math should too.</li>
            <li>• <strong>Forgetting taxes and insurance.</strong> Principal and interest alone understate the housing payment, sometimes by hundreds of dollars a month.</li>
            <li>• <strong>Counting irregular income.</strong> Bonuses, overtime and self-employment income usually need a documented history before a lender counts them.</li>
            <li>• <strong>Leaving out deferred student loans.</strong> No payment due today does not mean zero in your DTI.</li>
          </ul>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">DTI FAQ</h2>
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Does DTI include rent?</h3>
              <p className="text-slate-700">If you are applying for a mortgage on the home you will live in, the lender uses the proposed new housing payment instead of your current rent. If you are working out your ratio as a renter, count the rent.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">What DTI is too high for a mortgage?</h3>
              <p className="text-slate-700">Above 50% rules out Fannie Mae loans and FHA&apos;s manual review. Between 45% and 50%, approval usually depends on automated underwriting or, for FHA, two compensating factors. Below 36%, DTI is unlikely to be what stops you.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Is FHA more flexible than a conventional loan?</h3>
              <p className="text-slate-700">Not always. FHA&apos;s basic manual limit is 31/43, while Fannie Mae&apos;s software can approve up to 50% with no housing limit. FHA is more flexible on credit scores and down payment.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Does DTI affect my credit score?</h3>
              <p className="text-slate-700">Not directly, because income is not part of your credit report. High card balances raise both your DTI and your credit utilization, and utilization does affect scores.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Do other lenders use DTI?</h3>
              <p className="text-slate-700">Yes. Auto, personal loan and card lenders often consider your debts and income, but they set their own limits.</p>
            </div>
          </div>
          <p className="text-sm text-slate-500">This article is educational and not individualized financial advice.</p>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <a href="https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios" className="text-indigo-600 font-semibold hover:underline">Fannie Mae Selling Guide B3-6-02</a>: 36%, 45% and 50% limits</li>
            <li>• <a href="https://selling-guide.fanniemae.com/sel/b3-6-05/monthly-debt-obligations" className="text-indigo-600 font-semibold hover:underline">Fannie Mae Selling Guide B3-6-05</a>: which debts count, student loans, leases and co-signed debt</li>
            <li>• <a href="https://www.hud.gov/sites/default/files/hudclips/documents/2026-11hsgml.pdf" className="text-indigo-600 font-semibold hover:underline">HUD Mortgagee Letter 2026-11</a>: FHA manual underwriting ratios</li>
            <li>• <a href="https://archives.hud.gov/news/2021/2021-13hsgml.pdf" className="text-indigo-600 font-semibold hover:underline">HUD Mortgagee Letter 2021-13</a>: FHA student loan payments</li>
            <li>• <a href="https://www.ecfr.gov/current/title-38/chapter-I/part-36/subpart-B/section-36.4340" className="text-indigo-600 font-semibold hover:underline">38 CFR 36.4340</a>: VA 41% standard and residual income</li>
            <li>• <a href="https://www.rd.usda.gov/media/file/download/usda-rd-ratio-analysis-training-08072024.pdf" className="text-indigo-600 font-semibold hover:underline">USDA Rural Development ratio training</a>: 34/41 ratios, waivers and student loans</li>
            <li>• <a href="https://www.consumerfinance.gov/rules-policy/final-rules/qualified-mortgage-definition-under-truth-lending-act-regulation-z-general-qm-loan-definition/" className="text-indigo-600 font-semibold hover:underline">CFPB General Qualified Mortgage rule</a>: removal of the 43% limit</li>
          </ul>
          <p className="text-sm text-slate-500">The Freddie Mac figures come from section 5401.2 of its Seller/Servicer Guide. Program rules change; your lender applies the version in force on your application date.</p>
        </section>
      </article>


      <AdPlacement size="responsive" position="bottom" />

      <div className="mt-12 space-y-6">
        <h3 className="text-2xl font-black text-slate-900">Related Calculators & Guides</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate?.(ToolType.DTI_CALCULATOR)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">🏦 DTI Calculator</h4>
            <p className="text-sm text-slate-600">Check mortgage qualification ratios.</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.MORTGAGE_CALC)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">🏡 Mortgage Calculator</h4>
            <p className="text-sm text-slate-600">Estimate total monthly housing costs.</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DtiCalculatorGuide2025;
