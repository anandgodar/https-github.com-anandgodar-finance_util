'use client';


import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const HowToCalculateTakeHomePay2025: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>💰 Salary & Taxes</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          How to Calculate Take-Home Pay From Gross Pay (2026)
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Take-home pay (net pay) is gross pay minus pre-tax deductions, Social Security and Medicare, federal income tax, and any state and local tax. A single worker earning $100,000 in 2026 keeps about <strong>$79,180</strong> in Texas and <strong>$72,811</strong> in California before any 401(k). This guide shows how to get to numbers like that for your own pay, line by line.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Calculate Your Take-Home Pay
              </h3>
              <p className="text-sm text-slate-600">
                Estimate 2026 federal, state and FICA tax for any state from your salary, 401(k) rate and premiums
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.SALARY_CALC)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Salary Calculator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('gross-vs-net')} className="text-indigo-600 hover:underline">1. Gross pay, net pay and the order of deductions</button></li>
          <li><button onClick={() => scrollToSection('fica')} className="text-indigo-600 hover:underline">2. Social Security and Medicare</button></li>
          <li><button onClick={() => scrollToSection('federal-tax')} className="text-indigo-600 hover:underline">3. Federal income tax</button></li>
          <li><button onClick={() => scrollToSection('state-tax')} className="text-indigo-600 hover:underline">4. State and local tax</button></li>
          <li><button onClick={() => scrollToSection('calculation')} className="text-indigo-600 hover:underline">5. Worked example: $100,000, step by step</button></li>
          <li><button onClick={() => scrollToSection('paycheck')} className="text-indigo-600 hover:underline">6. Worked example: one biweekly paycheck on $60,000</button></li>
          <li><button onClick={() => scrollToSection('examples')} className="text-indigo-600 hover:underline">7. Take-home pay at four salaries in four states</button></li>
          <li><button onClick={() => scrollToSection('changes-2027')} className="text-indigo-600 hover:underline">8. What changes in January 2027</button></li>
          <li><button onClick={() => scrollToSection('mistakes')} className="text-indigo-600 hover:underline">9. Common paycheck mistakes</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">10. Frequently Asked Questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">11. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="gross-vs-net" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Gross pay, net pay and the order of deductions</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Gross pay</strong> is your salary or wages before anything comes out, plus overtime, bonuses, commissions and tips you report. <strong>Net pay</strong> is what lands in your account. Payroll works in this order:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-lg text-slate-700">
            <li>Gross pay for the period.</li>
            <li>Minus pre-tax deductions: traditional 401(k), and health premiums or HSA contributions made through a Section 125 cafeteria plan.</li>
            <li>Minus taxes: Social Security, Medicare, federal income tax, state and local tax.</li>
            <li>Minus after-tax deductions: Roth 401(k), union dues, garnishments.</li>
            <li>Equals net pay.</li>
          </ol>
          <p className="text-lg text-slate-700 leading-relaxed">
            Each line is not taxed on the same base, which is where most hand calculations go wrong:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Deduction</th>
                  <th className="text-left p-4 font-black text-slate-900">Lowers federal income tax?</th>
                  <th className="text-left p-4 font-black text-slate-900">Lowers Social Security and Medicare?</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Traditional 401(k)</td>
                  <td className="p-4 text-slate-700">Yes</td>
                  <td className="p-4 text-slate-700">No</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Health premiums through a Section 125 plan</td>
                  <td className="p-4 text-slate-700">Yes</td>
                  <td className="p-4 text-slate-700">Yes</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">HSA through payroll</td>
                  <td className="p-4 text-slate-700">Yes</td>
                  <td className="p-4 text-slate-700">Yes</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Roth 401(k)</td>
                  <td className="p-4 text-slate-700">No</td>
                  <td className="p-4 text-slate-700">No</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The size of a check also depends on how often you are paid. On $60,000 a year, gross pay per check is $1,153.85 weekly, $2,307.69 biweekly, $2,500 semimonthly or $5,000 monthly. Biweekly checks are smaller than semimonthly ones because there are 26 of them, not 24, so most years have two months with three paydays.
          </p>
        </section>

        <section id="fica" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Social Security and Medicare</h2>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Tax</th>
                  <th className="text-left p-4 font-black text-slate-900">Employee rate</th>
                  <th className="text-left p-4 font-black text-slate-900">Applies to (2026)</th>
                  <th className="text-left p-4 font-black text-slate-900">Applies to (2027)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Social Security</td>
                  <td className="p-4 text-slate-700">6.2%</td>
                  <td className="p-4 text-slate-700">First $184,500 of wages (at most $11,439)</td>
                  <td className="p-4 text-slate-700">First $192,300 (at most $11,922.60)</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Medicare</td>
                  <td className="p-4 text-slate-700">1.45%</td>
                  <td className="p-4 text-slate-700">All wages</td>
                  <td className="p-4 text-slate-700">All wages</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Additional Medicare</td>
                  <td className="p-4 text-slate-700">0.9%</td>
                  <td className="p-4 text-slate-700">Withheld on wages above $200,000</td>
                  <td className="p-4 text-slate-700">Same</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Together the first two are 7.65%. Your employer pays a matching 7.65% that never shows on your stub. The extra 0.9% is settled on your return, where the threshold is $200,000 for a single filer and $250,000 for a joint return.
          </p>
        </section>

        <section id="federal-tax" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Federal income tax</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Start with gross pay, subtract pre-tax deductions, then subtract the standard deduction: <strong>$16,100</strong> single, <strong>$32,200</strong> married filing jointly, <strong>$24,150</strong> head of household for 2026. What is left goes through the brackets:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Rate</th>
                  <th className="text-left p-4 font-black text-slate-900">Single</th>
                  <th className="text-left p-4 font-black text-slate-900">Married filing jointly</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">10%</td>
                  <td className="p-4 text-slate-700">Up to $12,400</td>
                  <td className="p-4 text-slate-700">Up to $24,800</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">12%</td>
                  <td className="p-4 text-slate-700">$12,401 to $50,400</td>
                  <td className="p-4 text-slate-700">$24,801 to $100,800</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">22%</td>
                  <td className="p-4 text-slate-700">$50,401 to $105,700</td>
                  <td className="p-4 text-slate-700">$100,801 to $211,400</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">24%</td>
                  <td className="p-4 text-slate-700">$105,701 to $201,775</td>
                  <td className="p-4 text-slate-700">$211,401 to $403,550</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">32%</td>
                  <td className="p-4 text-slate-700">$201,776 to $256,225</td>
                  <td className="p-4 text-slate-700">$403,551 to $512,450</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">35%</td>
                  <td className="p-4 text-slate-700">$256,226 to $640,600</td>
                  <td className="p-4 text-slate-700">$512,451 to $768,700</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">37%</td>
                  <td className="p-4 text-slate-700">Over $640,600</td>
                  <td className="p-4 text-slate-700">Over $768,700</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Each rate applies only to the slice of income inside its bracket. Our <a href="/blog/tax-brackets-explained-2025/" className="text-indigo-600 font-semibold hover:underline">tax brackets guide</a> has the head-of-household table and more examples.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            What payroll actually takes is an estimate based on your Form W-4. The difference is settled when you file. Since 2020 the W-4 has had no &quot;allowances&quot;. You adjust it with dollar amounts for other income, deductions, credits or extra withholding. Two jobs or a working spouse is the usual cause of under-withholding: see the <a href="/blog/w4-multiple-jobs-worksheet-decoded/" className="text-indigo-600 font-semibold hover:underline">W-4 multiple jobs worksheet</a>.
          </p>
        </section>

        <section id="state-tax" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">State and local tax</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>No tax on wages:</strong> Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming. New Hampshire&apos;s old tax on interest and dividends ended in 2025.</li>
            <li>• <strong>One flat rate:</strong> for example Pennsylvania, Illinois, Arizona and North Carolina.</li>
            <li>• <strong>Brackets:</strong> California runs from 1% to 12.3%, plus 1% over $1 million. New York runs from 3.9% to 10.9% and New Jersey from 1.4% to 10.75%.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            Two things are easy to miss. Some states also take a payroll deduction for disability or paid leave, such as California&apos;s 1.3% SDI on all wages in 2026: see <a href="/blog/state-disability-paid-leave-payroll-tax-2026/" className="text-indigo-600 font-semibold hover:underline">state disability and paid leave taxes</a>. And some cities tax wages, New York City among them: see <a href="/blog/local-income-tax-by-city-2026/" className="text-indigo-600 font-semibold hover:underline">local income tax by city</a>.
          </p>
        </section>

        <section id="calculation" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Worked example: $100,000, step by step</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Hypothetical: a single worker in Texas earns $100,000 in 2026, puts 10% in a traditional 401(k), and pays $3,600 a year in health premiums through a Section 125 plan.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Step</th>
                  <th className="text-left p-4 font-black text-slate-900">Math</th>
                  <th className="text-left p-4 font-black text-slate-900">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">1. Gross pay</td>
                  <td className="p-4 text-slate-700"></td>
                  <td className="p-4 text-slate-700">$100,000.00</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">2. Pre-tax deductions</td>
                  <td className="p-4 text-slate-700">$10,000 + $3,600</td>
                  <td className="p-4 text-slate-700">-$13,600.00</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">3. Social Security and Medicare</td>
                  <td className="p-4 text-slate-700">7.65% × ($100,000 - $3,600)</td>
                  <td className="p-4 text-slate-700">-$7,374.60</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">4. Federal taxable income</td>
                  <td className="p-4 text-slate-700">$86,400 - $16,100 = $70,300</td>
                  <td className="p-4 text-slate-700"></td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">5. Federal income tax</td>
                  <td className="p-4 text-slate-700">$1,240 + $4,560 + 22% × $19,900</td>
                  <td className="p-4 text-slate-700">-$10,178.00</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">6. State income tax</td>
                  <td className="p-4 text-slate-700">Texas: none</td>
                  <td className="p-4 text-slate-700">$0.00</td>
                </tr>
                <tr className="border-t border-slate-100 bg-emerald-50">
                  <td className="p-4 font-bold text-indigo-600">Take-home pay</td>
                  <td className="p-4 font-bold text-slate-900">$5,737.28 a month</td>
                  <td className="p-4 font-bold text-slate-900">$68,847.40</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The 401(k) money is still theirs, so taxes took $17,552.60, or 17.6% of pay. In California the same worker would also owe about $3,804 of state income tax and roughly $1,300 of SDI.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The <a href="/salary-tax-estimator/" className="text-indigo-600 font-semibold hover:underline">salary tax estimator</a> treats the premium box the same way, as a Section 125 deduction. If your employer does not run premiums through such a plan, add 7.65% of them ($275.40 here) to your FICA.
          </p>
        </section>

        <section id="paycheck" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Worked example: one biweekly paycheck on $60,000</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Hypothetical: single, paid every two weeks, no state income tax, 5% to a traditional 401(k), and $100 per check of pre-tax health premiums. Federal tax is the annual figure divided by 26.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Line</th>
                  <th className="text-left p-4 font-black text-slate-900">Per year</th>
                  <th className="text-left p-4 font-black text-slate-900">Per paycheck</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Gross pay</td>
                  <td className="p-4 text-slate-700">$60,000.00</td>
                  <td className="p-4 text-slate-700">$2,307.69</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Health premiums (Section 125)</td>
                  <td className="p-4 text-slate-700">-$2,600.00</td>
                  <td className="p-4 text-slate-700">-$100.00</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Traditional 401(k), 5%</td>
                  <td className="p-4 text-slate-700">-$3,000.00</td>
                  <td className="p-4 text-slate-700">-$115.38</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Social Security, 6.2% of $57,400</td>
                  <td className="p-4 text-slate-700">-$3,558.80</td>
                  <td className="p-4 text-slate-700">-$136.88</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Medicare, 1.45% of $57,400</td>
                  <td className="p-4 text-slate-700">-$832.30</td>
                  <td className="p-4 text-slate-700">-$32.01</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Federal income tax (taxable income $38,300)</td>
                  <td className="p-4 text-slate-700">-$4,348.00</td>
                  <td className="p-4 text-slate-700">-$167.23</td>
                </tr>
                <tr className="border-t border-slate-100 bg-emerald-50">
                  <td className="p-4 font-bold text-indigo-600">Net pay</td>
                  <td className="p-4 font-bold text-slate-900">$45,660.90</td>
                  <td className="p-4 font-bold text-slate-900">$1,756.19</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Net pay here is 76% of gross. The federal line is 10% of the first $12,400 ($1,240) plus 12% of the next $25,900 ($3,108).
          </p>
        </section>

        <section id="examples" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Take-home pay at four salaries in four states</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Single filer, 2026, standard deduction, no 401(k) or premiums. Figures include state payroll deductions but not New York City tax.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Salary</th>
                  <th className="text-left p-4 font-black text-slate-900">Texas</th>
                  <th className="text-left p-4 font-black text-slate-900">California</th>
                  <th className="text-left p-4 font-black text-slate-900">New York</th>
                  <th className="text-left p-4 font-black text-slate-900">New Jersey</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$60,000</td>
                  <td className="p-4 text-slate-700">$50,390</td>
                  <td className="p-4 text-slate-700">$47,879</td>
                  <td className="p-4 text-slate-700">$47,457</td>
                  <td className="p-4 text-slate-700">$48,180</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$75,000</td>
                  <td className="p-4 text-slate-700">$61,593</td>
                  <td className="p-4 text-slate-700">$57,794</td>
                  <td className="p-4 text-slate-700">$57,784</td>
                  <td className="p-4 text-slate-700">$58,491</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$100,000</td>
                  <td className="p-4 text-slate-700">$79,180</td>
                  <td className="p-4 text-slate-700">$72,811</td>
                  <td className="p-4 text-slate-700">$73,877</td>
                  <td className="p-4 text-slate-700">$74,390</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$150,000</td>
                  <td className="p-4 text-slate-700">$113,791</td>
                  <td className="p-4 text-slate-700">$102,122</td>
                  <td className="p-4 text-slate-700">$105,538</td>
                  <td className="p-4 text-slate-700">$105,606</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            A 401(k) contribution costs less than its face value. In the 22% bracket, $10,000 into a traditional 401(k) cuts take-home by $7,800, before any state saving. See <a href="/blog/max-out-401k-take-home-pay/" className="text-indigo-600 font-semibold hover:underline">what maxing out a 401(k) costs in take-home pay</a>. For more on two of these states, see <a href="/blog/100k-california-vs-texas-take-home-pay/" className="text-indigo-600 font-semibold hover:underline">$100k in California vs. Texas</a>.
          </p>
        </section>

        <section id="changes-2027" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What changes in January 2027</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• The standard deduction rises to $16,600 single and $33,200 joint, and every bracket moves up about 3%. On $100,000, a single filer&apos;s federal tax falls from $13,170 to $12,889.50, about $10.79 per biweekly check.</li>
            <li>• The Social Security wage limit rises from $184,500 to $192,300. Someone above the new limit pays $483.60 more over the year.</li>
            <li>• The 401(k) limit rises from $24,500 to $25,500.</li>
            <li>• California SDI rises from 1.3% to 1.4% of all wages.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            If your first check of 2027 looks different and your salary did not change, this list and your new benefit premiums are the first places to look.
          </p>
        </section>

        <section id="mistakes" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Common paycheck mistakes</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Dividing annual pay by 12 when you are paid biweekly.</strong> Most months bring two checks, not 2.17. Budget on two.</li>
            <li>• <strong>Taking 7.65% off after subtracting the 401(k).</strong> Social Security and Medicare apply to 401(k) contributions.</li>
            <li>• <strong>Multiplying your whole salary by your bracket.</strong> At $100,000 a single filer is in the 22% bracket but pays 13.2% of salary.</li>
            <li>• <strong>Never looking at the W-4.</strong> Marriage, a second job or a child can leave withholding well off.</li>
          </ul>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">How much will I take home from a $100,000 salary?</h3>
              <p className="text-lg text-slate-700">For a single filer in 2026 with no pre-tax deductions: about $79,180 in a state with no income tax, $74,390 in New Jersey, $73,877 in New York outside New York City, and $72,811 in California.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Is salary gross or net?</h3>
              <p className="text-lg text-slate-700">Salary figures in offer letters and job postings are gross. Net pay is what you receive after deductions.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Why did my net pay change when my salary didn&apos;t?</h3>
              <p className="text-lg text-slate-700">Common reasons are new benefit premiums, a changed 401(k) percentage, a new W-4, new tax tables in January, or passing the Social Security wage limit late in the year.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">How do I convert hourly pay to annual?</h3>
              <p className="text-lg text-slate-700">Multiply the hourly rate by hours per week and by 52. For example, $25 × 40 × 52 = $52,000 of gross pay before overtime.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">How do I increase my take-home pay?</h3>
              <p className="text-lg text-slate-700">Without earning more: check that your W-4 matches your situation so you are not over-withheld, and run health premiums and HSA contributions through payroll, where they avoid Social Security and Medicare too. Cutting 401(k) contributions raises each check but costs you the savings and any employer match.</p>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            This guide is educational and is not individualized tax advice.
          </p>
        </section>

        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• IRS, 2026 tax brackets and standard deduction (Rev. Proc. 2025-32): <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" className="text-indigo-600 font-semibold hover:underline">rp-25-32.pdf</a></li>
            <li>• IRS, 2027 tax brackets and standard deduction (Rev. Proc. 2026-35): <a href="https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" className="text-indigo-600 font-semibold hover:underline">rp-26-35.pdf</a></li>
            <li>• Social Security Administration, 2026 and 2027 taxable maximum: <a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" className="text-indigo-600 font-semibold hover:underline">2027 COLA fact sheet</a></li>
            <li>• IRS Publication 15, Employer&apos;s Tax Guide (withholding, supplemental wages, FICA): <a href="https://www.irs.gov/publications/p15" className="text-indigo-600 font-semibold hover:underline">irs.gov/publications/p15</a></li>
            <li>• California Franchise Tax Board, 2026 tax rate schedules: <a href="https://www.ftb.ca.gov/forms/2026/2026-540-tax-rate-schedules.pdf" className="text-indigo-600 font-semibold hover:underline">2026 Form 540 schedules</a></li>
            <li>• California EDD, SDI rates for 2026 and 2027: <a href="https://edd.ca.gov/en/Payroll_taxes/Rates_and_withholding" className="text-indigo-600 font-semibold hover:underline">edd.ca.gov rates and withholding</a></li>
            <li>• IRS, 401(k) limits for 2027: <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500" className="text-indigo-600 font-semibold hover:underline">irs.gov</a></li>
          </ul>
          <p className="text-sm text-slate-600">
            State income tax and payroll figures come from the sourced tables behind our <a href="/salary-tax-estimator/" className="text-indigo-600 font-semibold hover:underline">state paycheck pages</a>, where each rate links to its revenue department.
          </p>
        </section>

      </article>
    </div>
  );
};

export default HowToCalculateTakeHomePay2025;
