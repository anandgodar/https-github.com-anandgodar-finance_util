import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const CaliforniaVsTexasTakeHome2025: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>🌴 Salary & Taxes</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          $100k in California vs. Texas: Where Does Your Dollar Go Further?
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          On a <strong>$100,000 salary in 2026</strong>, a single worker takes home about $79,180 in Texas and $72,811 in California. That is $6,369 a year, or $531 a month. Below is every line of that math, the same comparison at six salaries, and how far prices widen the gap.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Compare your exact take-home pay</h3>
              <p className="text-sm text-slate-600">
                Enter your salary, 401(k) rate and filing status, pick one state, then switch to the other.
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.SALARY_CALC)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Salary Estimator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('take-home')} className="text-indigo-600 hover:underline">1. Take-home pay at $100k, line by line</button></li>
          <li><button onClick={() => scrollToSection('salaries')} className="text-indigo-600 hover:underline">2. The gap at other salaries</button></li>
          <li><button onClick={() => scrollToSection('withholding')} className="text-indigo-600 hover:underline">3. Why a California paycheck is even smaller</button></li>
          <li><button onClick={() => scrollToSection('401k')} className="text-indigo-600 hover:underline">4. What a 401(k) contribution changes</button></li>
          <li><button onClick={() => scrollToSection('costs')} className="text-indigo-600 hover:underline">5. Price levels: metro by metro</button></li>
          <li><button onClick={() => scrollToSection('winner')} className="text-indigo-600 hover:underline">6. What a Texas offer has to pay</button></li>
          <li><button onClick={() => scrollToSection('beyond')} className="text-indigo-600 hover:underline">7. Taxes this comparison leaves out</button></li>
          <li><button onClick={() => scrollToSection('mistakes')} className="text-indigo-600 hover:underline">8. Common comparison mistakes</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">9. FAQ</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">10. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="take-home" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Take-home pay at $100k, line by line</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Example: a single filer with $100,000 of W-2 wages in 2026, the standard deduction and no pre-tax deductions.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Line item (annual)</th>
                  <th className="text-left p-4 font-black text-slate-900">Texas</th>
                  <th className="text-left p-4 font-black text-slate-900">California</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Gross salary</td>
                  <td className="p-4 text-slate-700">$100,000</td>
                  <td className="p-4 text-slate-700">$100,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Federal income tax (taxable income $83,900)</td>
                  <td className="p-4 text-slate-700">$13,170</td>
                  <td className="p-4 text-slate-700">$13,170</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Social Security (6.2%)</td>
                  <td className="p-4 text-slate-700">$6,200</td>
                  <td className="p-4 text-slate-700">$6,200</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Medicare (1.45%)</td>
                  <td className="p-4 text-slate-700">$1,450</td>
                  <td className="p-4 text-slate-700">$1,450</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">State income tax</td>
                  <td className="p-4 text-slate-700">$0</td>
                  <td className="p-4 text-slate-700">$5,069</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">State Disability Insurance (1.3%)</td>
                  <td className="p-4 text-slate-700">$0</td>
                  <td className="p-4 text-slate-700">$1,300</td>
                </tr>
                <tr className="border-t border-slate-100 bg-emerald-50">
                  <td className="p-4 font-bold text-indigo-600">Take-home pay</td>
                  <td className="p-4 font-bold text-slate-900">$79,180</td>
                  <td className="p-4 font-bold text-slate-900">$72,811</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Federal:</strong> 10% on the first $12,400 ($1,240), 12% up to $50,400 ($4,560) and 22% on the remaining $33,500 ($7,370). It is the same in every state.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>California:</strong> $100,000 less the state&apos;s $5,900 standard deduction is $94,100. On the 2026 schedule that is $3,310.88 plus 9.3% of the amount over $75,197, or $5,068.86. The $158 personal exemption credit, not included above, trims it to about $4,911. The top rate at this salary is 9.3%, but the average is about 5% of pay.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>SDI:</strong> California takes 1.3% of all wages in 2026 with no cap. The rate rises to <strong>1.4% in 2027</strong>, another $100 a year at this salary. Texas has no equivalent employee deduction.
          </p>
        </section>

        <section id="salaries" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The gap at other salaries</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Same assumptions: single filer, 2026, no pre-tax deductions, California exemption credit not included.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Salary</th>
                  <th className="text-left p-4 font-black text-slate-900">Texas take-home</th>
                  <th className="text-left p-4 font-black text-slate-900">California take-home</th>
                  <th className="text-left p-4 font-black text-slate-900">Gap per year</th>
                  <th className="text-left p-4 font-black text-slate-900">Gap per month</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$60,000</td>
                  <td className="p-4 text-slate-700">$50,390</td>
                  <td className="p-4 text-slate-700">$47,879</td>
                  <td className="p-4 text-slate-700">$2,511</td>
                  <td className="p-4 text-slate-700">$209</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$75,000</td>
                  <td className="p-4 text-slate-700">$61,593</td>
                  <td className="p-4 text-slate-700">$57,794</td>
                  <td className="p-4 text-slate-700">$3,798</td>
                  <td className="p-4 text-slate-700">$317</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$100,000</td>
                  <td className="p-4 text-slate-700">$79,180</td>
                  <td className="p-4 text-slate-700">$72,811</td>
                  <td className="p-4 text-slate-700">$6,369</td>
                  <td className="p-4 text-slate-700">$531</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$150,000</td>
                  <td className="p-4 text-slate-700">$113,791</td>
                  <td className="p-4 text-slate-700">$102,122</td>
                  <td className="p-4 text-slate-700">$11,669</td>
                  <td className="p-4 text-slate-700">$972</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$200,000</td>
                  <td className="p-4 text-slate-700">$148,927</td>
                  <td className="p-4 text-slate-700">$131,958</td>
                  <td className="p-4 text-slate-700">$16,969</td>
                  <td className="p-4 text-slate-700">$1,414</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$300,000</td>
                  <td className="p-4 text-slate-700">$215,177</td>
                  <td className="p-4 text-slate-700">$187,608</td>
                  <td className="p-4 text-slate-700">$27,569</td>
                  <td className="p-4 text-slate-700">$2,297</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The gap grows faster than pay. From about $81,000 of salary up, every extra $1,000 of wages costs a single Californian at least $106 more than a Texan (9.3% tax plus 1.3% SDI).
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            A married couple with $200,000 on a joint return has a smaller gap than a single person earning $200,000: about $159,321 in Texas and $146,583 in California, or $12,738 a year.
          </p>
        </section>

        <section id="withholding" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Why a California paycheck is even smaller</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            California&apos;s payroll tables withhold more than most people owe. The state&apos;s 2026 Method B schedule uses the income tax brackets with every rate multiplied by 1.1: 1.1% instead of 1%, 10.23% instead of 9.3%. The brackets in those tables are also last year&apos;s.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            At $100,000 with one withholding allowance, that works out to about $5,560 withheld against roughly $4,911 owed. Expect monthly deposits near <strong>$6,027</strong> rather than $6,068, and a state refund of around $650 if nothing else is on the return. You can adjust it on California&apos;s Form DE 4.
          </p>
        </section>

        <section id="401k" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What a 401(k) contribution changes</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Traditional 401(k) deferrals reduce federal and California taxable income. They do not reduce FICA. If the same worker contributes 10% ($10,000):
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• Federal tax falls to $10,970, a <strong>$2,200</strong> saving in both states.</li>
            <li>• Texas take-home becomes <strong>$71,380</strong>: $7,800 less cash for $10,000 saved.</li>
            <li>• California take-home becomes <strong>$65,941</strong>: $6,870 less cash, because state tax also drops by $930.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            So the contribution costs a Californian less, and the gap narrows to $5,439. The employee limit is $24,500 for 2026 and $25,500 for 2027. See <a href="/blog/max-out-401k-take-home-pay/" className="text-indigo-600 font-semibold hover:underline">how maxing out a 401(k) affects take-home pay</a>.
          </p>
        </section>

        <section id="costs" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Price levels: metro by metro</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The Bureau of Economic Analysis publishes regional price parities, which compare the cost of the same goods, services and rents across places. The U.S. average is 100. For 2025, California as a whole is 111.3 and Texas is 96.7. Rents drive most of it: California&apos;s rent index alone is 153.8.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Metro area</th>
                  <th className="text-left p-4 font-black text-slate-900">2025 price level (U.S. = 100)</th>
                  <th className="text-left p-4 font-black text-slate-900">What $100k take-home buys at U.S. average prices</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">San Francisco-Oakland</td>
                  <td className="p-4 text-slate-700">116.5</td>
                  <td className="p-4 text-slate-700">$62,493</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">San Diego</td>
                  <td className="p-4 text-slate-700">113.3</td>
                  <td className="p-4 text-slate-700">$64,271</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Los Angeles</td>
                  <td className="p-4 text-slate-700">111.4</td>
                  <td className="p-4 text-slate-700">$65,342</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Sacramento</td>
                  <td className="p-4 text-slate-700">109.4</td>
                  <td className="p-4 text-slate-700">$66,553</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Dallas-Fort Worth</td>
                  <td className="p-4 text-slate-700">102.7</td>
                  <td className="p-4 text-slate-700">$77,106</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Houston</td>
                  <td className="p-4 text-slate-700">98.9</td>
                  <td className="p-4 text-slate-700">$80,027</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Austin</td>
                  <td className="p-4 text-slate-700">97.3</td>
                  <td className="p-4 text-slate-700">$81,340</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">San Antonio</td>
                  <td className="p-4 text-slate-700">94.0</td>
                  <td className="p-4 text-slate-700">$84,218</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The last column divides the take-home pay above by the metro&apos;s price level. On that measure the $6,369 tax gap becomes roughly $10,500 to $22,000 of buying power, depending on the pair of cities. It is an average basket: someone who owns a California home with a low fixed mortgage, or who would need a second car in Texas, will see less.
          </p>
        </section>

        <section id="winner" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What a Texas offer has to pay</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Because Texas takes less, a lower Texas salary can leave the same cash. For a single filer in 2026, before any difference in prices:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">California salary</th>
                  <th className="text-left p-4 font-black text-slate-900">Texas salary with the same take-home</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$75,000</td>
                  <td className="p-4 text-slate-700">about $69,600</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$100,000</td>
                  <td className="p-4 text-slate-700">about $90,950</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$150,000</td>
                  <td className="p-4 text-slate-700">about $132,930</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$200,000</td>
                  <td className="p-4 text-slate-700">about $176,580</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            A Texas offer below the right-hand figure is a pay cut in cash, before you count cheaper rent. In the other direction, matching a $100,000 Texas take-home in California needs about $110,660.
          </p>
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl">
            <p className="text-emerald-900 font-semibold">
              On taxes and average prices, Texas comes out ahead at every salary here. California can still win on the size of the offer, stock compensation, career options, or a home you already own there.
            </p>
          </div>
        </section>

        <section id="beyond" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Taxes this comparison leaves out</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Property tax.</strong> Texas has no state income tax and leans on local property tax. California&apos;s Proposition 13 limits how fast a home&apos;s assessed value can rise while you own it. Look up the actual bill for the home you would buy.</li>
            <li>• <strong>Sales tax.</strong> The Texas state rate is 6.25% and local add-ons can bring it to 8.25%. California&apos;s statewide rate is 7.25%, with district taxes on top.</li>
            <li>• <strong>The SALT deduction.</strong> If you itemize, state and local taxes are deductible on your federal return up to $40,400 for 2026 (less above $505,000 of income). A single renter paying $5,069 of California tax will not beat the $16,100 standard deduction with that alone, so the usual offset at $100,000 is zero.</li>
            <li>• <strong>Investment income.</strong> California taxes capital gains at the same rates as wages. Texas does not tax them.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            If you move partway through the year, you file a part-year California return for the months you lived there. See the <a href="/blog/mid-year-move-part-year-resident-tax-guide-2026/" className="text-indigo-600 font-semibold hover:underline">part-year resident guide</a>.
          </p>
        </section>

        <section id="mistakes" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Common comparison mistakes</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Assuming the same salary.</strong> Pay for the same role differs between metros. Compare real offers.</li>
            <li>• <strong>Using the marginal rate as the average.</strong> The 9.3% bracket applies only to taxable income above $75,197.</li>
            <li>• <strong>Forgetting SDI.</strong> It comes out of every California paycheck and has no ceiling.</li>
            <li>• <strong>Assuming RSUs escape after a move.</strong> California can tax the part of a vest tied to work you did while in California, even if the shares vest after you leave.</li>
          </ul>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">FAQ: California vs Texas salary math</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">Does Texas always beat California for take-home pay?</h3>
              <p className="text-lg text-slate-700">At the same salary, yes. Texas has no state income tax and no disability insurance deduction, and federal tax is the same. A higher California offer can reverse it: at $100,000 in Texas, the break-even in California is about $110,660.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Is the federal tax different in Texas?</h3>
              <p className="text-lg text-slate-700">No. Federal income tax, Social Security and Medicare use the same rules in every state. The only federal difference comes from itemizing state and local taxes.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">What is California&apos;s top income tax rate?</h3>
              <p className="text-lg text-slate-700">13.3%: a 12.3% top bracket, which starts at $768,213 of taxable income for a single filer in 2026, plus a 1% tax on taxable income over $1 million.</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">What if I work remotely for a California company from Texas?</h3>
              <p className="text-lg text-slate-700">
                California generally taxes nonresidents on income from work performed in California. Wages for work you physically do in Texas are generally not California-source income, but days you spend working in California can be. See <a href="/blog/remote-work-taxes-reciprocity-convenience-rule/" className="text-indigo-600 font-semibold hover:underline">remote work tax rules</a>.
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            This article is educational and is not individualized tax advice. Run your own salary through the <a href="/salary-tax-estimator/california/" className="text-indigo-600 font-semibold hover:underline">California salary calculator</a> and the <a href="/salary-tax-estimator/texas/" className="text-indigo-600 font-semibold hover:underline">Texas salary calculator</a>.
          </p>
        </section>

        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• California Franchise Tax Board, 2026 tax rate schedules: <a href="https://www.ftb.ca.gov/forms/2026/2026-540-tax-rate-schedules.pdf" className="text-indigo-600 font-semibold hover:underline">2026 Form 540 schedules</a></li>
            <li>• California Franchise Tax Board, 2026 standard deduction and exemption credit: <a href="https://www.ftb.ca.gov/about-ftb/newsroom/tax-news/2026/10.html" className="text-indigo-600 font-semibold hover:underline">Tax News, October 2026</a></li>
            <li>• California EDD, SDI rates for 2026 and 2027: <a href="https://edd.ca.gov/en/Payroll_taxes/Rates_and_withholding" className="text-indigo-600 font-semibold hover:underline">edd.ca.gov rates and withholding</a></li>
            <li>• California EDD, 2026 withholding schedules (Method B): <a href="https://edd.ca.gov/siteassets/files/pdf_pub_ctr/26methb.pdf" className="text-indigo-600 font-semibold hover:underline">26methb.pdf</a></li>
            <li>• IRS, 2026 tax brackets and standard deduction (Rev. Proc. 2025-32): <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" className="text-indigo-600 font-semibold hover:underline">rp-25-32.pdf</a></li>
            <li>• Social Security Administration, 2026 and 2027 taxable maximum: <a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" className="text-indigo-600 font-semibold hover:underline">2027 COLA fact sheet</a></li>
            <li>• U.S. Bureau of Economic Analysis, 2025 regional price parities: <a href="https://www.bea.gov/news/2026/real-personal-consumption-expenditures-state-and-real-personal-income-state-2025" className="text-indigo-600 font-semibold hover:underline">BEA release, Dec 10, 2026</a></li>
            <li>• BEA metro-area price parities, 2025, via the St. Louis Fed: <a href="https://fred.stlouisfed.org/release/tables?eid=233895&rid=403" className="text-indigo-600 font-semibold hover:underline">FRED release table</a></li>
            <li>• IRS, 2026 Schedule A instructions (draft), state and local tax limit: <a href="https://www.irs.gov/pub/irs-dft/i1040sca--dft.pdf" className="text-indigo-600 font-semibold hover:underline">Schedule A instructions</a></li>
            <li>• California Franchise Tax Board, Publication 1004 (stock vesting after a move): <a href="https://www.ftb.ca.gov/forms/misc/1004.html" className="text-indigo-600 font-semibold hover:underline">ftb.ca.gov</a></li>
            <li>• Texas Comptroller, sales and use tax: <a href="https://comptroller.texas.gov/taxes/sales/" className="text-indigo-600 font-semibold hover:underline">comptroller.texas.gov</a></li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default CaliforniaVsTexasTakeHome2025;
