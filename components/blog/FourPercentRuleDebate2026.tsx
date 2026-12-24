import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const FourPercentRuleDebate2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>📈 Withdrawal Strategy</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Is the 4% Rule Dead? Safe Withdrawal Rates for 2026 and 2027
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          No. The recent estimates have moved up, not down: Morningstar&apos;s starting rate for new 30-year retirees is 4.1% for 2027, up from 3.9% for 2026, and the rule&apos;s author now uses 4.7%. The real weak spot is a retirement much longer than 30 years.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Test your own withdrawal rate</h3>
              <p className="text-sm text-slate-600">
                Enter one withdrawal rate at a time (3%, 3.5%, 4%) and see the portfolio target and the age you reach it.
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.FIRE_PLANNER)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use FIRE Planner →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('origin')} className="text-indigo-600 hover:underline">1. What the 4% rule actually says</button></li>
          <li><button onClick={() => scrollToSection('what-changed')} className="text-indigo-600 hover:underline">2. What newer estimates say</button></li>
          <li><button onClick={() => scrollToSection('inflation')} className="text-indigo-600 hover:underline">3. Inflation and sequence risk</button></li>
          <li><button onClick={() => scrollToSection('alternatives')} className="text-indigo-600 hover:underline">4. What each rate means in dollars</button></li>
          <li><button onClick={() => scrollToSection('flexible')} className="text-indigo-600 hover:underline">5. Making any rate safer</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">6. Frequently asked questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">7. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="origin" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What the 4% rule actually says</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            In 1994 financial planner William Bengen tested U.S. stock and bond returns for retirements starting in every year from 1926.
            A first-year withdrawal of 4%, raised each year with inflation, never emptied a portfolio in less than 33 years. In 1998
            Cooley, Hubbard and Walz of Trinity University ran a similar test on 1926 to 1995 data. With half the money in stocks and
            half in bonds, 4% survived 95% of the 30-year periods.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            You do <strong>not</strong> withdraw 4% of whatever the balance is each year. You take 4% of the starting balance once and then
            adjust that dollar amount for inflation:
          </p>
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl mt-6">
            <div className="text-emerald-900 font-semibold">
              <strong>Hypothetical example:</strong> $1,000,000 portfolio, 3% inflation. Year 1: $40,000. Year 2: $41,200. Year 3:
              $42,436. Year 4: $43,709. The market does not change these amounts.
            </div>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Two limits are easy to miss. Bengen assumed the money sat in tax-deferred accounts and his paper does not subtract fund
            fees, so a 1% yearly fee comes out of your margin. And 4% is the gross withdrawal: income tax is paid from it.
          </p>
        </section>

        <section id="what-changed" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What newer estimates say</h2>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Estimate</th>
                  <th className="text-left p-4 font-black text-slate-900">Starting rate</th>
                  <th className="text-left p-4 font-black text-slate-900">What it covers</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Bengen, 1994</td>
                  <td className="p-4 text-slate-700">4%</td>
                  <td className="p-4 text-slate-700">30-year minimum; U.S. large-company stocks and government bonds</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Bengen, 1994 (longer test)</td>
                  <td className="p-4 text-slate-700">3% to about 3.5%</td>
                  <td className="p-4 text-slate-700">Lasted at least 50 years from every starting year he tested</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Bengen, 2025</td>
                  <td className="p-4 text-slate-700">4.7%</td>
                  <td className="p-4 text-slate-700">30 years, with small, mid-size, micro-cap and international stocks added; same worst-case approach</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Morningstar, for 2026</td>
                  <td className="p-4 text-slate-700">3.9%</td>
                  <td className="p-4 text-slate-700">30 years, 90% chance of money left at the end</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Morningstar, for 2027</td>
                  <td className="p-4 text-slate-700">4.1%</td>
                  <td className="p-4 text-slate-700">30 years, 90% chance of money left at the end</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Morningstar, for 2027</td>
                  <td className="p-4 text-slate-700">3.5%</td>
                  <td className="p-4 text-slate-700">40 years, 90% chance of money left at the end</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The estimates differ because the methods do. Bengen looks for the rate that survived the worst stretch in U.S. history.
            Morningstar projects future returns, so its number moves with the market. It credits higher bond yields for most of the
            2027 increase: its 30-year bond return forecast rose from 4.64% to 5.49%.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The practical reading: around 4% is still a reasonable start for a retirement that begins in your 60s. If the money has to
            last 40 years or more, both sources point to about 3.5%.
          </p>
        </section>

        <section id="inflation" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Inflation and sequence risk</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            A bad market stretch early in retirement can permanently reduce a portfolio. A lower starting rate or the ability to cut spending is what protects you.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            This is called <strong>sequence-of-returns risk</strong>. When you are withdrawing, losses early on force you to
            sell more shares at low prices, and those shares are not there for the recovery. The order of returns matters,
            not just the average.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Hypothetical retiree</th>
                  <th className="text-left p-4 font-black text-slate-900">Returns, years 1 to 10</th>
                  <th className="text-left p-4 font-black text-slate-900">Balance after 10 years</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Bad years first</td>
                  <td className="p-4 text-slate-700">−20%, −10%, 5%, 10%, 15%, 15%, 10%, 5%, 8%, 12%</td>
                  <td className="p-4 font-bold text-slate-900">$893,519</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Good years first</td>
                  <td className="p-4 text-slate-700">Same returns in reverse order</td>
                  <td className="p-4 font-bold text-slate-900">$1,114,419</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Both start with $1,000,000, withdraw a flat $40,000 at the start of each year, and earn the same 5% average
            return. With no withdrawals, both would end at the same $1,536,505. With withdrawals, the retiree who hit the
            bad years first ends about $220,900 behind. Raise the withdrawals 3% a year for inflation and the balances become $809,881 and $1,062,735, a gap of about $252,900. To see how inflation erodes purchasing power, read{' '}
            <a href="/blog/inflation-calculator-million-worth-retirement/" className="text-indigo-600 font-semibold hover:underline">what $1 million will really be worth</a>.
          </p>
        </section>

        <section id="alternatives" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What each rate means in dollars</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The right rate depends on how long the money must last and how far you can cut spending in a bad year.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Withdrawal rate</th>
                  <th className="text-left p-4 font-black text-slate-900">Year-1 income from $1M</th>
                  <th className="text-left p-4 font-black text-slate-900">Portfolio needed for $40k/yr</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-slate-900">3.0%</td><td className="p-4 text-slate-700">$30,000</td><td className="p-4 text-slate-700">$1,333,333</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-slate-900">3.5%</td><td className="p-4 text-slate-700">$35,000</td><td className="p-4 text-slate-700">$1,142,857</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">4.0%</td><td className="p-4 text-slate-700">$40,000</td><td className="p-4 text-slate-700">$1,000,000</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-slate-900">4.5%</td><td className="p-4 text-slate-700">$45,000</td><td className="p-4 text-slate-700">$888,889</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-slate-900">5.0%</td><td className="p-4 text-slate-700">$50,000</td><td className="p-4 text-slate-700">$800,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Dropping from 4% to 3% needs a third more money for the same income, which can mean several extra years of work. Our{' '}
            <a href="/blog/fire-calculator-guide-2025/" className="text-indigo-600 font-semibold hover:underline">FIRE number guide</a>{' '}
            turns each rate into a target and shows how to adjust it for tax and Social Security.
          </p>
        </section>

        <section id="flexible" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Making any withdrawal rate safer</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            A fixed, inflation-adjusted withdrawal is the most rigid approach. Many retirees can reduce risk without simply
            choosing a lower number:
          </p>
          <ul className="list-disc list-inside space-y-2 text-lg text-slate-700">
            <li><strong>Spending flexibility:</strong> Skip the inflation raise or trim discretionary spending after a down year. Even small cuts early on reduce the shares you must sell at low prices.</li>
            <li><strong>A cash or short-term bond buffer:</strong> Holding a year or two of spending outside stocks can let you avoid selling during a crash.</li>
            <li><strong>Delaying Social Security:</strong> For anyone born in 1943 or later, benefits grow 8% for each full year you wait past full retirement age, up to 70. A larger lifetime income reduces what the portfolio must supply.</li>
            <li><strong>Part-time income:</strong> Earning even $10,000 a year in the first years of retirement means withdrawing $10,000 less at the riskiest time.</li>
            <li><strong>Tax planning:</strong> Choosing which accounts to draw from (taxable, traditional or Roth) changes how much you must withdraw to net the same spending. </li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            Early retirees should also plan for health insurance before Medicare. The ACA premium tax credit stops at 400% of the federal poverty level again: $62,600 for a single person for 2026 coverage and $63,840 for 2027. A larger traditional withdrawal can push you over it. Our{' '}<a href="/aca-health-insurance-subsidy-calculator/" className="text-indigo-600 font-semibold hover:underline">ACA subsidy calculator</a>{' '}shows the effect.
          </p>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently asked questions</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Is the 4% rule still valid?</h3>
              <p className="text-slate-700">
                As a starting point for about 30 years, yes. Morningstar&apos;s estimate for people retiring in 2027 is 4.1%, close to the original rule. For 40 years its estimate is 3.5%.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Does the 4% rule include taxes?</h3>
              <p className="text-slate-700">
                No. The 4% is the gross withdrawal. If your money is in a traditional 401(k) or IRA, part of each
                withdrawal goes to income tax.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">What happens if I withdraw 5%?</h3>
              <p className="text-slate-700">
                Bengen called a 5% start risky for a 30-year retirement. It can suit a shorter one, or someone who can cut spending after bad years.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Should I recalculate every year?</h3>
              <p className="text-slate-700">
                Reviewing yearly is sensible. If your portfolio has grown well ahead of plan you may be able to spend more;
                if it has fallen sharply, a temporary cut can protect the plan. Run scenarios in the{' '}
                <a href="/early-retirement-fire-planner/" className="text-indigo-600 font-semibold hover:underline">FIRE planner</a>.
              </p>
            </div>
          </div>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li><a href="https://www.financialplanningassociation.org/sites/default/files/2021-04/MAR04%20Determining%20Withdrawal%20Rates%20Using%20Historical%20Data.pdf" className="text-indigo-600 hover:underline">Bengen, &quot;Determining Withdrawal Rates Using Historical Data&quot;</a> (Journal of Financial Planning, 1994; 2004 reprint)</li>
            <li><a href="https://www.advisorperspectives.com/articles/2025/08/29/bill-bengen-boosts-the-4-rule-to-4-7" className="text-indigo-600 hover:underline">Advisor Perspectives, Bengen&apos;s 4.7% update</a> (August 2025)</li>
            <li><a href="https://www.aaii.com/journal/article/will-your-savings-last-what-the-withdrawal-rate-studies-show" className="text-indigo-600 hover:underline">AAII Journal, &quot;Will Your Savings Last?&quot;</a>, which reviews the 1998 study by Cooley, Hubbard and Walz (the Trinity study)</li>
            <li><a href="https://www.morningstar.com/retirement/morningstars-safe-withdrawal-rate-went-up-should-you-change-your-retirement-spending" className="text-indigo-600 hover:underline">Morningstar, safe withdrawal rate for 2027</a> (30-year and 40-year horizons)</li>
            <li><a href="https://www.morningstar.com/retirement/why-starting-safe-withdrawal-rates-are-looking-better-2027-retirees" className="text-indigo-600 hover:underline">Morningstar, why the 2027 rate rose</a> (90% success rate, bond return forecasts)</li>
            <li><a href="https://www.ssa.gov/oact/ProgData/ar_drc.html" className="text-indigo-600 hover:underline">Social Security Administration, delayed retirement credits</a></li>
            <li><a href="https://www.govinfo.gov/content/pkg/FR-2025-01-17/html/2025-01377.htm" className="text-indigo-600 hover:underline">HHS 2025 poverty guidelines</a> and <a href="https://www.govinfo.gov/content/pkg/FR-2026-01-15/html/2026-00755.htm" className="text-indigo-600 hover:underline">HHS 2026 poverty guidelines</a></li>
          </ul>
          <p className="text-sm text-slate-500 italic">
            This article is educational and not individualized financial or investment advice. The balance examples are our own calculations.
          </p>
        </section>
      </article>
    </div>
  );
};

export default FourPercentRuleDebate2026;
