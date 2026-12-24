import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const FinancialOrderOfOperations2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>⏱️ 5 min read</span>
          <span>•</span>
          <span>🧭 Financial Strategy</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Where Should Your Next Dollar Go? The Financial Order of Operations
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          A month of cash, then the full employer match, then high-interest debt, then a full emergency fund, then an HSA and IRA, then more 401(k). Here is why, with 2026 and 2027 limits and a worked example.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Check your emergency fund first</h3>
              <p className="text-sm text-slate-600">
                Emergency Guard shows how many months your cash covers at your spending level.
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.EMERGENCY_FUND)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Emergency Guard →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('flow')} className="text-indigo-600 hover:underline">1. The flowchart in words</button></li>
          <li><button onClick={() => scrollToSection('emergency')} className="text-indigo-600 hover:underline">2. Emergency fund first</button></li>
          <li><button onClick={() => scrollToSection('match')} className="text-indigo-600 hover:underline">3. Employer match and high-interest debt</button></li>
          <li><button onClick={() => scrollToSection('accounts')} className="text-indigo-600 hover:underline">4. Tax-advantaged accounts (2026 and 2027 limits)</button></li>
          <li><button onClick={() => scrollToSection('example')} className="text-indigo-600 hover:underline">5. Worked example</button></li>
          <li><button onClick={() => scrollToSection('exceptions')} className="text-indigo-600 hover:underline">6. When to change the order</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">7. Frequently asked questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">8. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="flow" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The order of operations</h2>
          
          <p className="text-lg text-slate-700 leading-relaxed">
            Deal with the risks that can cause a crisis first, then take the highest guaranteed returns, then move to goals with lower or uncertain ones.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Step</th>
                  <th className="text-left p-4 font-black text-slate-900">Action</th>
                  <th className="text-left p-4 font-black text-slate-900">Why here</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">0</td><td className="p-4 text-slate-700">Cover essentials and minimum debt payments</td><td className="p-4 text-slate-700">Missed payments bring fees, credit damage and collections</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">1</td><td className="p-4 text-slate-700">Starter emergency fund (about one month of expenses)</td><td className="p-4 text-slate-700">Keeps small surprises off a credit card</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">2</td><td className="p-4 text-slate-700">Contribute enough to get the full employer match</td><td className="p-4 text-slate-700">An immediate return that is hard to beat</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">3</td><td className="p-4 text-slate-700">Pay off high-interest debt (credit cards, many personal loans)</td><td className="p-4 text-slate-700">Card accounts carrying a balance paid 22.36% on average in the third quarter of 2026; clearing one is a guaranteed return of that rate</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">4</td><td className="p-4 text-slate-700">Full emergency fund (3 to 6 months)</td><td className="p-4 text-slate-700">Protects investments from forced selling</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">5</td><td className="p-4 text-slate-700">HSA (if eligible) and IRA</td><td className="p-4 text-slate-700">Tax advantages, more investment choices</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">6</td><td className="p-4 text-slate-700">Increase 401(k) toward the annual limit</td><td className="p-4 text-slate-700">More tax-advantaged room</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">7</td><td className="p-4 text-slate-700">Taxable investing, extra mortgage payments, other goals</td><td className="p-4 text-slate-700">Flexible money once the basics are covered</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="emergency" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Emergency fund before everything else</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Cash keeps a job loss or repair off a credit card and stops you selling investments at a bad time. Keep it in an FDIC-insured savings account. The starter fund
            is deliberately small so you can move on to the match and high-interest debt quickly; you come back to build the
            full 3 to 6 months later. Households with one income, variable pay or self-employment income often aim for the
            higher end. Our guide to the{' '}
            <a href="/blog/6-month-emergency-fund-rule/" className="text-indigo-600 font-semibold hover:underline">6-month emergency fund rule</a>{' '}
            helps you size it.
          </p>
        </section>

        <section id="match" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Match beats most investments</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            A 50% match (50 cents per dollar on the first 6% of pay is a common formula) is an immediate 50% return on those dollars,
            before any market growth. Check whether your plan has a vesting schedule; unvested match money can be forfeited
            if you leave early.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Paying off a credit card at 24% APR is equivalent to earning a guaranteed 24%, far above the S&amp;P 500&apos;s long-run return of about 10.0% a year (1928 to 2025, with large losses along the way). Where to draw the line for &quot;high interest&quot; is a judgment call. A cutoff around 7% to 8% puts credit cards and the average 24-month personal loan (11.90%) in this step. Lower-rate debt such as many mortgages can usually be paid on schedule while you
            invest. The{' '}
            <a href="/blog/snowball-vs-avalanche-debt-payoff/" className="text-indigo-600 font-semibold hover:underline">snowball vs. avalanche guide</a>{' '}
            compares two ways to attack multiple debts.
          </p>
        </section>

        <section id="accounts" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Tax-advantaged accounts: 2026 and 2027 limits</h2>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Account</th>
                  <th className="text-left p-4 font-black text-slate-900">2026</th>
                  <th className="text-left p-4 font-black text-slate-900">2027</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">HSA</td>
                  <td className="p-4 text-slate-700">$4,400 self-only, $8,750 family</td>
                  <td className="p-4 text-slate-700">$4,500 self-only, $9,000 family</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">HSA extra at 55 and over</td>
                  <td className="p-4 text-slate-700">$1,000</td>
                  <td className="p-4 text-slate-700">$1,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">IRA (Traditional and Roth combined)</td>
                  <td className="p-4 text-slate-700">$7,500, plus $1,100 at 50 and over</td>
                  <td className="p-4 text-slate-700">$7,500, plus $1,100 at 50 and over</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Roth IRA income range, single</td>
                  <td className="p-4 text-slate-700">$153,000 to $168,000</td>
                  <td className="p-4 text-slate-700">$158,000 to $173,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Roth IRA income range, married filing jointly</td>
                  <td className="p-4 text-slate-700">$242,000 to $252,000</td>
                  <td className="p-4 text-slate-700">$250,000 to $260,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">401(k), 403(b), governmental 457</td>
                  <td className="p-4 text-slate-700">$24,500, plus $8,000 at 50 and over or $11,250 at 60 to 63</td>
                  <td className="p-4 text-slate-700">$25,500, plus $8,500 at 50 and over or $11,750 at 60 to 63</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            You need an HSA-eligible health plan for the HSA. Since January 2026 that includes bronze and catastrophic plans available on
            an ACA marketplace. HSA contributions through payroll also skip Social Security and Medicare tax. You can still
            contribute to an IRA for 2026 until April 15, 2027. If you are 50 or older and earned more than $150,000 from your employer in
            2025, your 2026 401(k) catch-up has to be Roth; for 2027 the test is $155,000 of 2026 wages.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Whether to choose Roth or traditional depends mainly on your tax rate now versus in retirement; see{' '}
            <a href="/blog/roth-vs-traditional-401k-tax-bracket-bet/" className="text-indigo-600 font-semibold hover:underline">Roth vs. traditional 401(k)</a>.
          </p>
        </section>

        <section id="example" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Worked example</h2>
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl">
            <p className="text-emerald-900 font-semibold text-lg">
              📊 <strong>Hypothetical example:</strong> A single filer earns $70,000. Their employer matches 50% of
              contributions up to 6% of pay, and they owe $6,000 on a credit card at 24% APR.
            </p>
            <ul className="mt-2 space-y-1 text-base text-emerald-900">
              <li>• <strong>Step 1:</strong> Save one month of expenses in a savings account.</li>
              <li>• <strong>Step 2:</strong> Contribute 6% ($4,200 a year) to get the full $2,100 match.</li>
              <li>• <strong>Step 3:</strong> Send $600 a month to the card. At 24% APR (2% a month) the balance is gone in about 12 months, with roughly $760 of interest. Left unpaid for a year, the balance would grow by about $1,610.</li>
              <li>• <strong>Step 4:</strong> Redirect the $600 a month to finish a 3 to 6 month emergency fund.</li>
              <li>• <strong>Step 5 onward:</strong> Send that $600 to an IRA ($7,500 limit) and then raise the 401(k) contribution.</li>
            </ul>
          </div>
        </section>

        <section id="exceptions" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">When to change the order</h2>
          <ul className="list-disc list-inside space-y-2 text-lg text-slate-700">
            <li><strong>Unstable job or health:</strong> Build the full emergency fund before aggressive debt payoff.</li>
            <li><strong>Debt in collections or past due:</strong> Contact the lender and stabilize payments first. The CFPB has free guidance on dealing with debt collectors.</li>
            <li><strong>Federal student loans:</strong> The SAVE plan has ended. Borrowers still in it get a notice from their servicer and have 90 days to pick another plan, such as the Repayment Assistance Plan that opened July 1, 2026, or be moved to a fixed-payment plan. Settle that at studentaid.gov before you prepay.</li>
            <li><strong>Big near-term goal:</strong> Money needed within a few years (a home down payment, for example) usually belongs in cash or short-term savings, not stocks.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            For a closer look at the trade-off in the middle steps, read{' '}
            <a href="/blog/should-i-pay-off-debt-or-invest-2025/" className="text-indigo-600 font-semibold hover:underline">should I pay off debt or invest</a>.
          </p>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently asked questions</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Should I stop the 401(k) match to pay off credit cards faster?</h3>
              <p className="text-slate-700">
                Usually not. The match is an immediate return on your contribution, which is typically larger than the
                interest you would save. Keep the match and put everything else toward the card.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Do I need 6 months saved before investing at all?</h3>
              <p className="text-slate-700">
                No. A starter fund plus the employer match can happen first. You build the rest alongside or after paying
                off high-interest debt.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Where does an HSA fit if I&apos;m healthy?</h3>
              <p className="text-slate-700">
                If you are eligible, an HSA can be one of the most tax-efficient accounts available, which is why it sits
                before maxing a 401(k). See{' '}
                <a href="/blog/hsa-vs-401k-fica-tax-savings-2026/" className="text-indigo-600 font-semibold hover:underline">HSA vs. 401(k)</a>.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Should I pay extra on my mortgage?</h3>
              <p className="text-slate-700">
                It is a guaranteed return equal to your rate, but money in home equity is hard to access. Most people
                handle it after retirement savings and the emergency fund are on track.
              </p>
            </div>
          </div>
        </section>

        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li><a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" className="text-indigo-600 hover:underline">IRS, 2026 401(k) and IRA limits</a> (Notice 2025-67)</li>
            <li><a href="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500" className="text-indigo-600 hover:underline">IRS, 2027 401(k) and IRA limits</a> (Notice 2026-66)</li>
            <li><a href="https://www.irs.gov/pub/irs-drop/rp-25-19.pdf" className="text-indigo-600 hover:underline">IRS Rev. Proc. 2025-19, 2026 HSA limits</a>; <a href="https://www.irs.gov/pub/irs-drop/rp-26-24.pdf" className="text-indigo-600 hover:underline">IRS Rev. Proc. 2026-24, 2027 HSA limits</a>, and <a href="https://www.irs.gov/publications/p969" className="text-indigo-600 hover:underline">IRS Publication 969</a></li>
            <li><a href="https://www.irs.gov/pub/irs-drop/n-26-05.pdf" className="text-indigo-600 hover:underline">IRS Notice 2026-5</a> (bronze and catastrophic plans and HSAs)</li>
            <li><a href="https://www.irs.gov/pub/irs-drop/n-25-67.pdf" className="text-indigo-600 hover:underline">IRS Notice 2025-67</a> and <a href="https://www.irs.gov/pub/irs-drop/n-26-66.pdf" className="text-indigo-600 hover:underline">IRS Notice 2026-66</a> (Roth catch-up wage thresholds)</li>
            <li><a href="https://www.federalreserve.gov/releases/g19/20261207/" className="text-indigo-600 hover:underline">Federal Reserve, Consumer Credit G.19</a> (card and personal loan rates)</li>
            <li><a href="https://studentaid.gov/articles/save/" className="text-indigo-600 hover:underline">StudentAid.gov, choosing a new plan after SAVE</a></li>
            <li><a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html" className="text-indigo-600 hover:underline">Aswath Damodaran, NYU Stern: annual returns on stocks, bonds and bills</a> (averages are our calculation)</li>
          </ul>
          <p className="text-sm text-slate-500 italic">
            This article is educational and not individualized financial advice.
          </p>
        </section>
      </article>
    </div>
  );
};

export default FinancialOrderOfOperations2026;
