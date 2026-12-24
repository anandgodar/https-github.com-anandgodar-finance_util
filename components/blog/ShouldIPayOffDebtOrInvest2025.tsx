'use client';

import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const ShouldIPayOffDebtOrInvest2025: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>⏱️ 6 min read</span>
          <span>•</span>
          <span>💰 Debt and Investing</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Should I Pay Off Debt or Invest? Compare Your Rate With a Sure 5%
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          With 10-year Treasury bonds paying about 5% and new mortgages above 7%, the old rule of thumb needs an update. Here are three simple bands for your interest rate, what each kind of debt costs right now, and one example run three ways over five years.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">See how fast a card balance clears</h3>
              <p className="text-sm text-slate-600">Enter your cards, rates and extra payment to get a payoff date and the interest saved.</p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.CREDIT_CARD_PAYOFF)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use the Debt Strategist →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('answer')} className="text-indigo-600 hover:underline">1. The short answer</button></li>
          <li><button onClick={() => scrollToSection('rates')} className="text-indigo-600 hover:underline">2. What borrowing costs now</button></li>
          <li><button onClick={() => scrollToSection('returns')} className="text-indigo-600 hover:underline">3. What investing has paid</button></li>
          <li><button onClick={() => scrollToSection('order')} className="text-indigo-600 hover:underline">4. An order that works for most people</button></li>
          <li><button onClick={() => scrollToSection('example')} className="text-indigo-600 hover:underline">5. Worked example: three ways to use $1,000 a month</button></li>
          <li><button onClick={() => scrollToSection('caution')} className="text-indigo-600 hover:underline">6. When the rate is not the deciding factor</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">7. Frequently asked questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">8. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="answer" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The short answer</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Paying down a debt earns you its interest rate, for certain. Investing might earn more, or less. So the useful question is not &quot;is my rate below 10%?&quot; but &quot;what else could I earn <strong>without taking market risk</strong>?&quot; In late December 2026 a 10-year US Treasury bond paid about 5%. That gives three bands:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Your debt&apos;s rate</th>
                  <th className="p-4 font-black text-slate-900">What to do with spare money</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Above about 8%</td>
                  <td className="p-4 text-slate-700">Pay it off first. Only an employer 401(k) match beats it</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">About 4% to 8%</td>
                  <td className="p-4 text-slate-700">Close call. Paying it off is a strong, safe return; splitting is reasonable</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Below about 4%</td>
                  <td className="p-4 text-slate-700">Pay the minimum. You can earn that much in Treasury bonds even after tax, or take market risk for more</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">A Treasury bond held to maturity pays its rate, but the interest is taxed: 5.02% is about 3.9% after federal tax in the 22% bracket, which is why the lower line sits at 4%. The upper line is our judgment. Move both when Treasury yields move.</p>
        </section>

        <section id="rates" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What borrowing costs now</h2>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Type of debt</th>
                  <th className="p-4 font-black text-slate-900">Recent rate</th>
                  <th className="p-4 font-black text-slate-900">Band</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Credit cards that carry a balance</td>
                  <td className="p-4 text-slate-700">22.36% average (August 2026)</td>
                  <td className="p-4 text-slate-700">Pay first</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Personal loan, 24 months</td>
                  <td className="p-4 text-slate-700">11.90% average (August 2026)</td>
                  <td className="p-4 text-slate-700">Pay first</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Federal PLUS loan, 2026-27</td>
                  <td className="p-4 text-slate-700">9.07%</td>
                  <td className="p-4 text-slate-700">Pay first, but see the note on forgiveness</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">New car loan, 60 months</td>
                  <td className="p-4 text-slate-700">7.54% average (August 2026)</td>
                  <td className="p-4 text-slate-700">Close call</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">30-year mortgage, new</td>
                  <td className="p-4 text-slate-700">7.15% average (December 17, 2026)</td>
                  <td className="p-4 text-slate-700">Close call</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Federal undergraduate loan, 2026-27</td>
                  <td className="p-4 text-slate-700">6.52%</td>
                  <td className="p-4 text-slate-700">Close call</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Mortgage from 2020 or 2021</td>
                  <td className="p-4 text-slate-700">Often around 3%</td>
                  <td className="p-4 text-slate-700">Pay the minimum</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">Sources: Federal Reserve G.19, Freddie Mac, US Department of Education. Your own rate is on your statement and is the only one that counts. The 3% mortgage is an illustration.</p>
          <p className="text-lg text-slate-700 leading-relaxed">
            This table is why old advice can mislead. &quot;Always invest instead of prepaying the mortgage&quot; made sense at 3%. At 7.15% it is no longer obvious.
          </p>
        </section>

        <section id="returns" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What investing has paid, and what it can do in a bad year</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            From 1928 to 2025 the S&P 500 grew about 10.0% a year with dividends, before inflation. It also fell 36.6% in 2008 and 18.0% in 2022. A 22% card costs more than twice the long-run average, so no sensible return assumption beats paying it off. A 6.5% loan costs less than the average, but paying it down wins in every year the market does badly.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Two things tilt the comparison:
          </p>
          <ul className="list-disc list-inside space-y-2 text-lg text-slate-700">
            <li><strong>An employer match.</strong> A match of 50 cents or a dollar for each dollar you put in is an instant 50% or 100% gain. Take all of it, even with card debt.</li>
            <li><strong>Tax.</strong> Mortgage interest lowers your tax only if you itemize, and most people take the standard deduction ($16,100 single or $32,200 joint for 2026; $16,600 and $33,200 for 2027). Up to $2,500 a year of student loan interest is deductible without itemizing, below an income limit.</li>
          </ul>
        </section>

        <section id="order" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">An order that works for most people</h2>
          <ol className="list-decimal list-inside space-y-2 text-lg text-slate-700">
            <li>Pay every minimum on time.</li>
            <li>Contribute enough to the 401(k) to get the full match.</li>
            <li>Keep a starter cushion of about one month of essential costs, so the next surprise does not go on a card.</li>
            <li>Clear everything above about 8%, highest rate first.</li>
            <li>Build the cushion up to three to six months. Our <a href="/emergency-fund-guard/" className="text-indigo-600 font-semibold hover:underline">emergency fund calculator</a> sizes it.</li>
            <li>Then split what is left between tax-advantaged accounts and any debt in the middle band.</li>
          </ol>
          <p className="text-lg text-slate-700 leading-relaxed">
            For step 6, the 2026 limits are $24,500 for a 401(k), $7,500 for an IRA and $4,400 (self-only) or $8,750 (family) for an HSA. For 2027 they are $25,500, $7,500 and $4,500 or $9,000. The <a href="/blog/financial-order-of-operations/" className="text-indigo-600 font-semibold hover:underline">financial order of operations</a> covers the whole sequence.
          </p>
        </section>

        <section id="example" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Worked example: three ways to use $1,000 a month</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Hypothetical:</strong> $5,000 on a card at 22%, a $20,000 student loan at 6.52% with ten years left (payment $227), and $1,000 a month on top of that payment. Here is where each plan leaves you after five years: investments minus remaining debt.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Plan</th>
                  <th className="p-4 font-black text-slate-900">Card gone in</th>
                  <th className="p-4 font-black text-slate-900">If investments earn 4%</th>
                  <th className="p-4 font-black text-slate-900">7%</th>
                  <th className="p-4 font-black text-slate-900">10%</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Spread it: $600 card, $300 invest, $100 loan</td>
                  <td className="p-4 text-slate-700">10 months</td>
                  <td className="p-4 text-slate-700">$48,554</td>
                  <td className="p-4 text-slate-700">$52,355</td>
                  <td className="p-4 text-slate-700">$56,512</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Card, then loan, then invest</td>
                  <td className="p-4 text-slate-700">6 months</td>
                  <td className="p-4 text-slate-700">$49,862</td>
                  <td className="p-4 text-slate-700">$52,295</td>
                  <td className="p-4 text-slate-700">$54,880</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Card, then invest, loan minimum</td>
                  <td className="p-4 text-slate-700">6 months</td>
                  <td className="p-4 text-slate-700">$48,291</td>
                  <td className="p-4 text-slate-700">$52,613</td>
                  <td className="p-4 text-slate-700">$57,341</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">Monthly compounding, steady returns, no tax. Once a debt is gone its money goes to investing. In the spread plan, money left over goes to the card until it is cleared.</p>
          <p className="text-lg text-slate-700 leading-relaxed">
            What it shows:
          </p>
          <ul className="list-disc list-inside space-y-2 text-lg text-slate-700">
            <li>Clearing the card first costs $294 in card interest; spreading the money costs $476. Never invest beyond the match while a card is charging 22%.</li>
            <li>For the 6.52% loan, the two card-first plans finish about $320 apart at a 7% return. It is close to a coin flip, and paying the loan carries no risk.</li>
            <li>The break-even is the loan&apos;s own rate. Earn more than 6.52% and investing wins; earn less and the loan was the better choice.</li>
          </ul>
        </section>

        <section id="caution" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">When the interest rate is not the deciding factor</h2>
          <ul className="list-disc list-inside space-y-2 text-lg text-slate-700">
            <li><strong>You are working toward loan forgiveness.</strong> With Public Service Loan Forgiveness, extra payments mostly shrink the amount that would have been forgiven. The repayment plans changed under the 2025 tax law, so read our <a href="/blog/student-loan-repayment-strategies-2025/" className="text-indigo-600 font-semibold hover:underline">student loan repayment guide</a> before prepaying a federal loan.</li>
            <li><strong>You may need the money soon.</strong> Cash sent to a loan is hard to get back. Savings are not.</li>
            <li><strong>The rate can rise.</strong> Treat a variable-rate loan as if it were already a point or two higher.</li>
            <li><strong>You are close to retiring.</strong> Being without a mortgage payment lowers what you must withdraw in a bad market.</li>
            <li><strong>The debt keeps you up at night.</strong> In the middle band the money difference is small, so choosing the calmer option costs little.</li>
          </ul>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently asked questions</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Should I pay off my mortgage or invest?</h3>
              <p className="text-slate-700">Look at your rate. Near 3%, invest or hold Treasuries. Near 7%, extra payments are a good guaranteed return: on a new $300,000, 30-year loan at 7.15%, an extra $300 a month ends it 113 months early and saves about $157,000 of interest.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Should I invest while I have credit card debt?</h3>
              <p className="text-slate-700">Only up to the employer match. After that the card comes first.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Which debt should I pay first?</h3>
              <p className="text-slate-700">The highest rate saves the most. The smallest balance gives a quicker win. Compare both in <a href="/blog/snowball-vs-avalanche-debt-payoff/" className="text-indigo-600 font-semibold hover:underline">snowball or avalanche</a>.</p>
            </div>
          </div>
          <p className="text-sm text-slate-500">This article is educational and not individualized financial advice.</p>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li>Federal Reserve, <a href="https://www.federalreserve.gov/releases/g19/20261207/" className="text-indigo-600 font-semibold hover:underline">G.19 Consumer Credit, December 7, 2026</a> and <a href="https://www.federalreserve.gov/releases/h15/" className="text-indigo-600 font-semibold hover:underline">H.15 interest rates</a> (10-year Treasury 5.02% on December 22, 2026)</li>
            <li>Freddie Mac, <a href="https://www.freddiemac.com/pmms" className="text-indigo-600 font-semibold hover:underline">Primary Mortgage Market Survey</a></li>
            <li>US Department of Education, <a href="https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-06-04/interest-rates-federal-direct-loans-first-disbursed-between-july-1-2026-and-june-30-2027" className="text-indigo-600 font-semibold hover:underline">federal student loan rates for 2026-27</a></li>
            <li>Aswath Damodaran, NYU Stern, <a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html" className="text-indigo-600 font-semibold hover:underline">returns on stocks, bonds and bills, 1928 to 2025</a> (yearly average is our calculation)</li>
            <li>IRS, <a href="https://www.irs.gov/taxtopics/tc456" className="text-indigo-600 font-semibold hover:underline">Topic 456, student loan interest</a>; <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500" className="text-indigo-600 font-semibold hover:underline">2027 retirement limits</a>; <a href="https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts" className="text-indigo-600 font-semibold hover:underline">2027 standard deduction</a>; <a href="https://www.irs.gov/pub/irs-drop/rp-26-24.pdf" className="text-indigo-600 font-semibold hover:underline">2027 HSA limits</a></li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default ShouldIPayOffDebtOrInvest2025;
