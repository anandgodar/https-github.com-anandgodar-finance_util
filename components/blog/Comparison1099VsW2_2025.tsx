'use client';

import React, { useState } from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const Comparison1099VsW2_2025: React.FC<BlogProps> = ({ onNavigate }) => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-8 shadow-xl">
        <h1 className="text-4xl font-bold mb-4">
          1099 vs W-2 in 2026: Taxes, Benefits and the Rate That Breaks Even
        </h1>
        <p className="text-xl mb-6 text-purple-50">
          What changes when you are paid on a 1099 instead of a W-2: the extra tax, the benefits you replace yourself, and how to work out the contract rate that matches a salary. Updated December 2026.
        </p>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => onNavigate?.(ToolType.FREELANCE_PROFIT)}
            className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors shadow-lg"
          >
            Calculate Take-Home Pay
          </button>
          <button
            onClick={() => scrollToSection('take-home-pay')}
            className="bg-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-400 transition-colors"
          >
            See the Break-Even Math
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-lg">
          <div className="text-3xl font-bold text-purple-600 mb-2">15.3%</div>
          <div className="text-gray-700 font-medium">Self-Employment Tax on 1099 Income (vs 7.65% for W-2)</div>
        </div>
        <div className="bg-pink-50 border-l-4 border-pink-500 p-6 rounded-lg">
          <div className="text-3xl font-bold text-pink-600 mb-2">23%</div>
          <div className="text-gray-700 font-medium">More yearly income needed to match an $80,000 job in our example (33% more per hour)</div>
        </div>
        <div className="bg-fuchsia-50 border-l-4 border-fuchsia-500 p-6 rounded-lg">
          <div className="text-3xl font-bold text-fuchsia-600 mb-2">30%</div>
          <div className="text-gray-700 font-medium">Benefits as a share of what private employers spend per employee (BLS, September 2026)</div>
        </div>
      </div>

      {/* Table of Contents */}
      <nav className="bg-white border-2 border-gray-200 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Table of Contents</h2>
        <div className="grid md:grid-cols-2 gap-3">
          <button onClick={() => scrollToSection('key-differences')} className="text-left text-purple-600 hover:text-purple-800 hover:underline font-medium">
            1. Key Differences Overview
          </button>
          <button onClick={() => scrollToSection('tax-comparison')} className="text-left text-purple-600 hover:text-purple-800 hover:underline font-medium">
            2. Tax Differences (SE Tax vs Payroll Tax)
          </button>
          <button onClick={() => scrollToSection('benefits')} className="text-left text-purple-600 hover:text-purple-800 hover:underline font-medium">
            3. Benefits Comparison
          </button>
          <button onClick={() => scrollToSection('take-home-pay')} className="text-left text-purple-600 hover:text-purple-800 hover:underline font-medium">
            4. The Break-Even Rate
          </button>
          <button onClick={() => scrollToSection('legal-classification')} className="text-left text-purple-600 hover:text-purple-800 hover:underline font-medium">
            5. Legal Classification Rules
          </button>
          <button onClick={() => scrollToSection('when-to-choose')} className="text-left text-purple-600 hover:text-purple-800 hover:underline font-medium">
            6. When Each One Fits
          </button>
          <button onClick={() => scrollToSection('conversion')} className="text-left text-purple-600 hover:text-purple-800 hover:underline font-medium">
            7. W-2 to 1099 Conversion
          </button>
          <button onClick={() => scrollToSection('scenarios')} className="text-left text-purple-600 hover:text-purple-800 hover:underline font-medium">
            8. Worked Scenarios
          </button>
          <button onClick={() => scrollToSection('faq')} className="text-left text-purple-600 hover:text-purple-800 hover:underline font-medium">
            9. Frequently Asked Questions
          </button>
          <button onClick={() => scrollToSection('sources')} className="text-left text-purple-600 hover:text-purple-800 hover:underline font-medium">
            10. Sources
          </button>
        </div>
      </nav>

      {/* Section 1: Key Differences */}
      <section id="key-differences" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">1. Key Differences: 1099 vs W-2 at a Glance</h2>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-6">
            The difference between <strong>1099 independent contractor</strong> and <strong>W-2 employee</strong> status affects nearly every aspect of your work life—from how much you take home to your legal protections.
          </p>

          <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden mb-6">
            <table className="w-full">
              <thead className="bg-purple-50">
                <tr>
                  <th className="text-left p-4 font-black text-gray-900">Category</th>
                  <th className="text-left p-4 font-black text-purple-700">W-2 Employee</th>
                  <th className="text-left p-4 font-black text-pink-700">1099 Contractor</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-t border-gray-100">
                  <td className="p-4 font-semibold text-gray-900">Tax Withholding</td>
                  <td className="p-4 text-gray-700">Employer withholds automatically</td>
                  <td className="p-4 text-gray-700">You pay quarterly estimated taxes</td>
                </tr>
                <tr className="border-t border-gray-100 bg-gray-50">
                  <td className="p-4 font-semibold text-gray-900">Payroll Taxes</td>
                  <td className="p-4 text-gray-700">Employer pays 7.65%, you pay 7.65%</td>
                  <td className="p-4 text-gray-700">You pay full 15.3% SE tax</td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="p-4 font-semibold text-gray-900">Benefits</td>
                  <td className="p-4 text-gray-700">Health, 401(k), PTO, etc.</td>
                  <td className="p-4 text-gray-700">None (you buy your own)</td>
                </tr>
                <tr className="border-t border-gray-100 bg-gray-50">
                  <td className="p-4 font-semibold text-gray-900">Business Deductions</td>
                  <td className="p-4 text-gray-700">None on the federal return for unreimbursed job expenses</td>
                  <td className="p-4 text-gray-700">Full Schedule C deductions</td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="p-4 font-semibold text-gray-900">Job Security</td>
                  <td className="p-4 text-gray-700">Employment protections, unemployment</td>
                  <td className="p-4 text-gray-700">Set by the contract; generally no unemployment benefits</td>
                </tr>
                <tr className="border-t border-gray-100 bg-gray-50">
                  <td className="p-4 font-semibold text-gray-900">Control</td>
                  <td className="p-4 text-gray-700">Employer controls how, when, where</td>
                  <td className="p-4 text-gray-700">You control methods & schedule</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-500 p-6 my-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-purple-900 mb-2">The Bottom Line</h3>
            <p className="text-gray-700">
              <strong>W-2 employees</strong> trade autonomy for security and benefits. <strong>1099 contractors</strong> trade security for flexibility and potentially higher hourly rates. Neither is inherently better—it depends on your priorities and situation.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Tax Comparison */}
      <section id="tax-comparison" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">2. Tax Differences: Self-Employment Tax vs Payroll Tax</h2>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-6">
            The biggest financial difference between 1099 and W-2 is <strong>how you pay Social Security and Medicare taxes</strong>.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-purple-50 border-2 border-purple-300 p-6 rounded-lg">
              <h3 className="font-bold text-purple-900 mb-3 text-lg">W-2 Employee (Payroll Tax)</h3>
              <ul className="text-gray-700 space-y-2 text-sm">
                <li>• <strong>Your share:</strong> 7.65% (6.2% Social Security + 1.45% Medicare)</li>
                <li>• <strong>Employer's share:</strong> 7.65% (employer pays this for you)</li>
                <li>• <strong>Total:</strong> 15.3%, but you only see 7.65% deducted from paycheck</li>
                <li>• <strong>Withheld automatically</strong> from each paycheck</li>
              </ul>
            </div>

            <div className="bg-pink-50 border-2 border-pink-300 p-6 rounded-lg">
              <h3 className="font-bold text-pink-900 mb-3 text-lg">1099 Contractor (Self-Employment Tax)</h3>
              <ul className="text-gray-700 space-y-2 text-sm">
                <li>• <strong>Your share:</strong> 15.3% full amount (12.4% SS + 2.9% Medicare)</li>
                <li>• <strong>Employer's share:</strong> You pay both halves</li>
                <li>• <strong>Total:</strong> 15.3% on 92.35% of net profit after expenses</li>
                <li>• <strong>2026 cap:</strong> the 12.4% Social Security part stops at $184,500; the 2.9% Medicare part has no cap</li>
                <li>• <strong>Paid quarterly</strong> via estimated tax payments</li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-300 p-6 rounded-lg mb-6">
            <h4 className="font-semibold text-purple-900 mb-4 text-lg">Example: $80,000 Income Comparison</h4>
            <div className="space-y-3">
              <div className="bg-white p-4 rounded">
                <p className="font-semibold text-purple-900 mb-2">W-2 Employee at $80,000 salary:</p>
                <div className="space-y-1 text-sm text-gray-700">
                  <div className="flex justify-between">
                    <span>Your payroll tax (7.65%):</span>
                    <span className="font-bold">$6,120</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Employer's payroll tax (7.65%):</span>
                    <span className="text-gray-500">(Employer pays $6,120)</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded">
                <p className="font-semibold text-pink-900 mb-2">1099 Contractor earning $80,000 (after expenses):</p>
                <div className="space-y-1 text-sm text-gray-700">
                  <div className="flex justify-between">
                    <span>Net profit after expenses:</span>
                    <span>$80,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SE tax (15.3% × 92.35%):</span>
                    <span className="font-bold">$11,304</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Deductible portion (50%):</span>
                    <span className="text-green-600">-$5,652</span>
                  </div>
                </div>
              </div>

              <div className="bg-red-100 p-4 rounded border-2 border-red-400">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-red-900">Extra tax burden as 1099:</span>
                  <span className="font-bold text-red-700">$5,184 more annually</span>
                </div>
                <p className="text-xs text-red-800 mt-2">
                  $11,304 SE tax − $6,120 employee FICA. Deducting half of SE tax ($5,652) lowers federal income tax a little, which partly offsets this.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-blue-900 mb-2">The Silver Lining for 1099s</h3>
            <p className="text-gray-700">
              While 1099 contractors pay more in SE tax, they can deduct <strong>business expenses</strong> (home office, equipment, mileage, etc.) on Schedule C, reducing their taxable income. W-2 employees cannot deduct unreimbursed work expenses after 2017 tax reform, and the One Big Beautiful Bill Act made that rule permanent.
            </p>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-500 p-6 my-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-purple-900 mb-2">2026 Numbers 1099 Workers Should Know</h3>
            <ul className="text-gray-700 space-y-2">
              <li>• Social Security wage base: <strong>$184,500</strong> (applies to W-2 wages and SE earnings combined)</li>
              <li>• Qualified business income (QBI) deduction: up to <strong>20%</strong> of qualified business income, now permanent</li>
              <li>• For 2027 the wage base rises to <strong>$192,300</strong></li>
              <li>• Business mileage rate: <strong>72.5 cents</strong> per mile to June 30, 2026 and <strong>76 cents</strong> from July 1</li>
              <li>• Clients must send a 1099-NEC at <strong>$2,000</strong> or more for 2026 (it was $600) and $2,100 for 2027. You owe tax on smaller amounts too</li>
              <li>• Estimated tax due dates for 2026: <strong>April 15, June 15, September 15, 2026 and January 15, 2027</strong></li>
            </ul>
            <p className="text-gray-700 mt-3">
              For a full walkthrough, see the{' '}
              <a href="/blog/self-employment-tax-guide-2025/" className="text-indigo-600 font-semibold hover:underline">self-employment tax guide</a>{' '}
              and plan payments with the{' '}
              <a href="/quarterly-estimated-tax-calculator/" className="text-indigo-600 font-semibold hover:underline">quarterly estimated tax calculator</a>.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator CTA */}
      <div id="calculator-section" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-8 shadow-xl text-center">
        <h3 className="text-2xl font-bold mb-3">Try Your Own Rate</h3>
        <p className="text-lg mb-6 text-purple-50">
          The Freelance Profit Hub turns monthly income, hours and expenses into a rough net figure and a salary equivalent. It uses flat tax rates, so treat the result as a guide.
        </p>
        <button
          onClick={() => onNavigate?.(ToolType.FREELANCE_PROFIT)}
          className="bg-white text-purple-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-50 transition-colors shadow-lg"
        >
          Open the Freelance Profit Hub →
        </button>
      </div>

      {/* Section 3: Benefits Comparison */}
      <section id="benefits" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">3. Benefits Comparison: What You Get (or Don't)</h2>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-6">
            In September 2026, benefits made up 30% of what private employers spend on an employee: $14.22 of every $47.39 an hour
            (Bureau of Labor Statistics). A contractor&apos;s rate has to replace that.
          </p>

          <div className="bg-white border-2 border-gray-200 rounded-xl overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead className="bg-purple-50">
                <tr>
                  <th className="text-left p-4 font-black text-gray-900">Benefit</th>
                  <th className="text-left p-4 font-black text-purple-700">W-2 Employee</th>
                  <th className="text-left p-4 font-black text-pink-700">1099 Contractor</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-100"><td className="p-4 font-semibold">Health insurance</td><td className="p-4 text-gray-700">Employers pay about $8,132 of a $9,804 single premium, or $20,832 of a $28,303 family premium (2026 average)</td><td className="p-4 text-gray-700">You pay the whole premium, less any premium tax credit; it is deductible</td></tr>
                <tr className="border-t border-gray-100"><td className="p-4 font-semibold">Retirement</td><td className="p-4 text-gray-700">Employers spend 3.4% of total pay costs on retirement plans, on average</td><td className="p-4 text-gray-700">You fund your own SEP-IRA or Solo 401(k)</td></tr>
                <tr className="border-t border-gray-100"><td className="p-4 font-semibold">Paid leave</td><td className="p-4 text-gray-700">7.5% of total pay costs, on average</td><td className="p-4 text-gray-700">Unpaid: bill for fewer weeks</td></tr>
                <tr className="border-t border-gray-100"><td className="p-4 font-semibold">Payroll tax</td><td className="p-4 text-gray-700">Employer pays 7.65%</td><td className="p-4 text-gray-700">You pay both halves</td></tr>
                <tr className="border-t border-gray-100"><td className="p-4 font-semibold">Unemployment and workers&apos; compensation</td><td className="p-4 text-gray-700">Generally covered</td><td className="p-4 text-gray-700">Generally not covered</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600">
            Premiums are national averages for employer plans from the KFF 2026 Employer Health Benefits Survey. Pay-cost shares are
            from the BLS. Your offer will differ, so use the numbers in it.
          </p>
        </div>
      </section>

      {/* Section 4: Take-Home Pay Calculator */}
      <section id="take-home-pay" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">4. The Break-Even Rate, Step by Step</h2>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-6">
            You will see &quot;charge 30% to 40% more&quot; quoted as a rule. It is better to work it out from the offer in front of you,
            because the answer depends on the benefits and on how many hours you can really bill.
          </p>

          <div className="bg-purple-50 border-2 border-purple-300 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-purple-900 mb-4">Break-even formula</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Add up the salary, the employer&apos;s share of health insurance and the 401(k) match.</li>
              <li>Divide by 0.929. That covers the extra half of self-employment tax (7.65% of 92.35% of profit).</li>
              <li>Add the business expenses you would have as a contractor.</li>
              <li>Divide by the hours you can bill in a year, not by 2,080.</li>
            </ol>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-300 p-6 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-4 text-lg">Example: matching an $80,000 job</h4>
            <div className="bg-white p-4 rounded space-y-1 text-sm">
              <div className="flex justify-between"><span className="text-gray-700">Salary</span><span>$80,000</span></div>
              <div className="flex justify-between"><span className="text-gray-700">Employer&apos;s share of single health coverage (2026 average)</span><span>$8,132</span></div>
              <div className="flex justify-between"><span className="text-gray-700">401(k) match (4%, assumed)</span><span>$3,200</span></div>
              <div className="flex justify-between border-t-2 border-gray-300 pt-2 mt-2 font-semibold"><span>Value to replace</span><span>$91,332</span></div>
              <div className="flex justify-between"><span className="text-gray-700">Divided by 0.92935</span><span>$98,275</span></div>
              <div className="flex justify-between"><span className="text-gray-700">Hourly, billing 48 weeks × 40 hours</span><span>$51.18</span></div>
            </div>
            <p className="text-gray-700 mt-4">
              That is <strong>23% more than the salary</strong> for the year, but <strong>33% more per hour</strong> than the
              employee&apos;s $38.46, because the employee is paid for 2,080 hours including leave. Every unbilled week raises the
              rate you need. At 1,600 billable hours it is $61.42. Income tax is left out: a contractor may also get the 20% QBI
              deduction, which works in the contractor&apos;s favor.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: Legal Classification */}
      <section id="legal-classification" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">5. Legal Classification Rules (IRS Common-Law Test)</h2>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-6">
            The IRS uses a <strong>multi-factor test</strong> to determine if someone is an employee or contractor. No single factor decides it, and what the contract calls you does not settle it.
          </p>

          <div className="bg-red-50 border-l-4 border-red-500 p-6 my-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-red-900 mb-2">Misclassification Penalties</h3>
            <p className="text-gray-700 mb-3">
              Companies that misclassify employees as contractors face:
            </p>
            <ul className="text-gray-700 space-y-2">
              <li>• Back payroll taxes (employer's 7.65% share)</li>
              <li>• IRS penalties for unfiled or incorrect W-2s (amounts are inflation-adjusted each year)</li>
              <li>• State unemployment insurance penalties</li>
              <li>• Potential employee benefits owed retroactively</li>
            </ul>
          </div>

          <h3 className="text-2xl font-semibold mb-4 mt-8 text-gray-900">The IRS 3-Category Test</h3>

          <div className="space-y-6">
            <div className="bg-purple-50 border-2 border-purple-300 p-6 rounded-lg">
              <h4 className="font-bold text-purple-900 mb-3 text-lg">1. Behavioral Control</h4>
              <p className="text-gray-700 mb-3 text-sm">Does the company control how the worker performs the job?</p>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-green-900 mb-2">Likely Contractor:</p>
                  <ul className="text-gray-700 space-y-1">
                    <li>✅ Sets own schedule</li>
                    <li>✅ Uses own methods</li>
                    <li>✅ Works from own location</li>
                    <li>✅ No required training</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-red-900 mb-2">Likely Employee:</p>
                  <ul className="text-gray-700 space-y-1">
                    <li>❌ Company sets schedule</li>
                    <li>❌ Must follow company procedures</li>
                    <li>❌ Works at company office</li>
                    <li>❌ Must attend training</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-pink-50 border-2 border-pink-300 p-6 rounded-lg">
              <h4 className="font-bold text-pink-900 mb-3 text-lg">2. Financial Control</h4>
              <p className="text-gray-700 mb-3 text-sm">Does the worker control business aspects of the job?</p>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-green-900 mb-2">Likely Contractor:</p>
                  <ul className="text-gray-700 space-y-1">
                    <li>✅ Unreimbursed expenses</li>
                    <li>✅ Own tools/equipment</li>
                    <li>✅ Can earn profit/loss</li>
                    <li>✅ Works for multiple clients</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-red-900 mb-2">Likely Employee:</p>
                  <ul className="text-gray-700 space-y-1">
                    <li>❌ All expenses reimbursed</li>
                    <li>❌ Company provides tools</li>
                    <li>❌ Guaranteed regular wage</li>
                    <li>❌ Works exclusively for one company</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-2 border-blue-300 p-6 rounded-lg">
              <h4 className="font-bold text-blue-900 mb-3 text-lg">3. Relationship Type</h4>
              <p className="text-gray-700 mb-3 text-sm">How do the parties view their relationship?</p>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-green-900 mb-2">Likely Contractor:</p>
                  <ul className="text-gray-700 space-y-1">
                    <li>✅ Written contract for project</li>
                    <li>✅ No employee benefits</li>
                    <li>✅ Temporary/project-based</li>
                    <li>✅ Provides services to public</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-red-900 mb-2">Likely Employee:</p>
                  <ul className="text-gray-700 space-y-1">
                    <li>❌ Ongoing relationship</li>
                    <li>❌ Receives benefits (health, PTO)</li>
                    <li>❌ Indefinite/permanent role</li>
                    <li>❌ Core business function</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 my-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-yellow-900 mb-2">Two tests, two agencies</h3>
            <p className="text-gray-700">
              The IRS test decides taxes; you or the company can ask for a ruling with Form SS-8. A separate Department of Labor test decides minimum wage and overtime. In November 2026 the Department finalized a new version that gives most weight to two factors, who controls the work and whether the worker can make a profit or loss. It takes effect 60 days after publication, around late January 2027. Some states use stricter tests of their own.
            </p>
          </div>
        </div>
      </section>

      {/* Section 7: When to Choose Each */}
      <section id="when-to-choose" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">6. When Each One Fits</h2>

        <div className="prose prose-lg max-w-none">
          <div className="space-y-6">
            <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
              <h3 className="text-xl font-bold text-purple-900 mb-3">Choose W-2 When:</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• You value <strong>stability and benefits</strong> over flexibility</li>
                <li>• You need <strong>employer-sponsored health insurance</strong> (family coverage)</li>
                <li>• You prefer <strong>simpler taxes</strong> (no quarterly payments or Schedule C)</li>
                <li>• You want <strong>unemployment insurance</strong> as a safety net</li>
                <li>• You're okay with <strong>fixed schedule and location</strong></li>
                <li>• You want <strong>employer 401(k) match</strong> and PTO</li>
                <li>• The W-2 offer includes <strong>strong benefits package</strong></li>
              </ul>
            </div>

            <div className="bg-pink-50 border-l-4 border-pink-500 p-6 rounded-r-lg">
              <h3 className="text-xl font-bold text-pink-900 mb-3">Choose 1099 When:</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• You value <strong>autonomy and flexibility</strong> over security</li>
                <li>• The rate beats your <strong>break-even figure</strong> from section 4</li>
                <li>• You have <strong>significant business expenses</strong> to deduct (home office, equipment)</li>
                <li>• You want to <strong>work for multiple clients</strong> simultaneously</li>
                <li>• You have <strong>health insurance through a spouse</strong> or can afford ACA marketplace</li>
                <li>• You're comfortable with <strong>income variability</strong></li>
                <li>• You want to <strong>build your own business</strong> and brand</li>
              </ul>
            </div>

            <div className="bg-blue-50 border-2 border-blue-300 p-6 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-3 text-lg">Contract-to-Hire</h4>
              <p className="text-gray-700">
                Some companies offer <strong>contract-to-hire</strong> arrangements: you start as a contractor and may convert to W-2 later. Get the conversion terms in writing, and remember that the classification rules apply from day one: a trial employee is still an employee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: W-2 to 1099 Conversion */}
      <section id="conversion" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">7. If Your Employer Wants to Switch You to 1099</h2>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-6">
            If your employer asks you to convert from W-2 to 1099 (or offers a choice), here's what to consider:
          </p>

          <div className="bg-red-50 border-l-4 border-red-500 p-6 my-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-red-900 mb-2">Legal Red Flag</h3>
            <p className="text-gray-700 mb-3">
              If your employer wants you to do the <strong>exact same job</strong> but as a 1099 instead of W-2, this may be <strong>illegal misclassification</strong>. The IRS looks at:
            </p>
            <ul className="text-gray-700 space-y-2">
              <li>• Are you still working in their office?</li>
              <li>• Are you still following their schedule?</li>
              <li>• Are they still controlling how you do the work?</li>
            </ul>
            <p className="text-gray-700 mt-3">
              If yes to most of these, you should remain W-2. Consult an employment attorney if pressured.
            </p>
          </div>

          <h3 className="text-2xl font-semibold mb-4 mt-8 text-gray-900">Legitimate W-2 to 1099 Conversions</h3>

          <div className="space-y-4">
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
              <h4 className="font-bold text-green-900 mb-2">Scenario 1: Remote Work with Autonomy</h4>
              <p className="text-gray-700 text-sm">
                You transition to full remote work, set your own hours, use your own equipment, and deliver results without direct supervision. 
              </p>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
              <h4 className="font-bold text-green-900 mb-2">Scenario 2: Project-Based Work</h4>
              <p className="text-gray-700 text-sm">
                You shift from ongoing employment to <strong>specific project contracts</strong> with defined deliverables and end dates. 
              </p>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
              <h4 className="font-bold text-green-900 mb-2">Scenario 3: Multi-Client Consultant</h4>
              <p className="text-gray-700 text-sm">
                You leave to start your own consulting practice, and your former employer becomes <strong>one of several clients</strong>. 
              </p>
            </div>
          </div>

          <div className="bg-purple-50 border-2 border-purple-300 p-6 rounded-lg mt-6">
            <h4 className="font-semibold text-purple-900 mb-3 text-lg">What to Negotiate When Converting</h4>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>1. <strong>Hourly/project rate:</strong> Use the formula in section 4</li>
              <li>2. <strong>Contract terms:</strong> Length, scope, deliverables, termination clause</li>
              <li>3. <strong>Payment schedule:</strong> Net-15 or Net-30 invoice payment</li>
              <li>4. <strong>Expense policy:</strong> What equipment/software will you provide vs. them?</li>
              <li>5. <strong>Non-compete clause:</strong> Ensure you can work for other clients</li>
              <li>6. <strong>Intellectual property:</strong> Who owns work product?</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 9: Real-World Scenarios */}
      <section id="scenarios" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">8. Worked Scenarios (Hypothetical)</h2>

        <div className="prose prose-lg max-w-none">
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-300 p-6 rounded-lg">
              <h3 className="font-bold text-purple-900 mb-4 text-lg">Scenario 1: Software Developer Choosing Between Two Offers</h3>
              <div className="bg-white p-4 rounded mb-4">
                <p className="text-sm text-gray-600 mb-3">
                  <strong>Offer A (W-2):</strong> $120,000 salary + health insurance ($12k value) + 401(k) match ($6k) + 3 weeks PTO (inside the salary)
                </p>
                <p className="text-sm text-gray-600 mb-3">
                  <strong>Offer B (1099):</strong> $150,000 contract rate
                </p>
                <div className="space-y-2 text-sm">
                  <p className="font-semibold text-gray-900">W-2 Total Compensation:</p>
                  <div className="ml-4 space-y-1 text-gray-700">
                    <div className="flex justify-between">
                      <span>Salary + benefits + employer tax:</span>
                      <span className="font-bold">$147,180</span>
                    </div>
                  </div>

                  <p className="font-semibold text-gray-900 mt-3">1099 After Expenses:</p>
                  <div className="ml-4 space-y-1 text-gray-700">
                    <div className="flex justify-between">
                      <span>Gross income:</span>
                      <span>$150,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Business expenses (home office, equipment):</span>
                      <span>-$8,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Health insurance (self-purchased):</span>
                      <span>-$12,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Extra half of SE tax (7.65% × 92.35% × $142,000 profit):</span>
                      <span>-$10,032</span>
                    </div>
                    <div className="flex justify-between font-semibold border-t pt-1">
                      <span>W-2-equivalent value:</span>
                      <span>$119,968</span>
                    </div>
                  </div>

                  <p className="font-semibold text-gray-900 mt-3">W-2 Value to You (Comparable Basis):</p>
                  <div className="ml-4 space-y-1 text-gray-700">
                    <div className="flex justify-between">
                      <span>Salary + health + 401(k) match (PTO already in salary):</span>
                      <span className="font-bold">$138,000</span>
                    </div>
                  </div>

                  <div className="bg-purple-100 p-3 rounded mt-4 border-2 border-purple-400">
                    <p className="font-bold text-purple-900">Winner: W-2 offer by about $18,000 on a comparable basis</p>
                    <p className="text-sm text-purple-800 mt-2">
                      The 1099 rate would need to be roughly $169,000 to match, assuming the $150,000 is billed with no unpaid
                      time off. Retirement contributions such as a SEP-IRA aren&apos;t subtracted because that money is still yours.
                      This ignores income tax differences (the contractor deducts half of SE tax and may qualify for the 20% QBI deduction).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-300 p-6 rounded-lg">
              <h3 className="font-bold text-blue-900 mb-4 text-lg">Scenario 2: Freelance Designer Comparing Client Offers</h3>
              <div className="bg-white p-4 rounded mb-4">
                <p className="text-sm text-gray-600 mb-3">
                  <strong>Client A:</strong> $50/hr 1099, 20 hrs/week, work remotely on your schedule
                </p>
                <p className="text-sm text-gray-600 mb-3">
                  <strong>Client B:</strong> $40/hr W-2, 40 hrs/week, must work in office 9-5
                </p>
                <div className="space-y-2 text-sm">
                  <p className="font-semibold text-gray-900">Client A (1099) Annual:</p>
                  <div className="ml-4 space-y-1 text-gray-700">
                    <div className="flex justify-between">
                      <span>$50/hr × 20 hrs/wk × 48 weeks:</span>
                      <span className="font-bold">$48,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Can take 2nd client (20 hrs/wk):</span>
                      <span className="font-bold">+$48,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total gross:</span>
                      <span className="font-bold text-blue-700">$96,000</span>
                    </div>
                  </div>

                  <p className="font-semibold text-gray-900 mt-3">Client B (W-2) Annual:</p>
                  <div className="ml-4 space-y-1 text-gray-700">
                    <div className="flex justify-between">
                      <span>$40/hr × 40 hrs/wk × 50 weeks:</span>
                      <span className="font-bold">$80,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>+ Health insurance value:</span>
                      <span>$9,600</span>
                    </div>
                    <div className="flex justify-between">
                      <span>+ 401(k) match (3%):</span>
                      <span>$2,400</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total compensation:</span>
                      <span className="font-bold text-blue-700">$92,000</span>
                    </div>
                  </div>

                  <div className="bg-green-100 p-3 rounded mt-4 border-2 border-green-400">
                    <p className="font-bold text-green-900">On paper, 1099 looks higher ($96k vs $92k) — but adjust for taxes and benefits</p>
                    <p className="text-sm text-green-800 mt-2">
                      The contractor pays an extra ~$6,782 of SE tax (7.65% × 92.35% × $96,000) and must buy comparable health
                      coverage (~$9,600), leaving a W-2-equivalent value of about $79,618 vs $92,000 — and that assumes a second
                      client is actually found. The 1099 path wins only if the remote, flexible schedule is worth more than about
                      $12,400 a year to you, or if you can raise rates or bill more hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 p-6 rounded-lg">
              <h3 className="font-bold text-green-900 mb-4 text-lg">Scenario 3: Parent with Family Needs Health Insurance</h3>
              <div className="bg-white p-4 rounded mb-4">
                <p className="text-sm text-gray-600 mb-3">
                  Single parent with 2 kids needs family health coverage.
                </p>
                <div className="space-y-2 text-sm">
                  <p className="font-semibold text-gray-900">W-2 Option:</p>
                  <div className="ml-4 space-y-1 text-gray-700">
                    <div className="flex justify-between">
                      <span>Salary:</span>
                      <span>$70,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Family health insurance (employer pays 70%):</span>
                      <span className="text-green-600">$14,000 saved</span>
                    </div>
                  </div>

                  <p className="font-semibold text-gray-900 mt-3">1099 Option:</p>
                  <div className="ml-4 space-y-1 text-gray-700">
                    <div className="flex justify-between">
                      <span>Contract rate:</span>
                      <span>$95,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ACA family plan (self-purchased, before any subsidy):</span>
                      <span className="text-red-600">-$20,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Extra half of SE tax (7.65% × 92.35% × $95,000):</span>
                      <span className="text-red-600">-$6,712</span>
                    </div>
                    <div className="flex justify-between font-semibold border-t pt-1">
                      <span>W-2-equivalent value:</span>
                      <span>~$68,288 vs $84,000 for the W-2 ($70,000 + $14,000)</span>
                    </div>
                  </div>

                  <div className="bg-purple-100 p-3 rounded mt-4 border-2 border-purple-400">
                    <p className="font-bold text-purple-900">Winner: W-2 for this situation</p>
                    <p className="text-sm text-purple-800 mt-2">
                      Family health insurance can be expensive. In this example employer-sponsored coverage saves $14k, making W-2
                      more valuable. One caveat for 2026: with the enhanced ACA subsidies expired, premium tax credits are limited to
                      households up to 400% of the poverty level — $106,600 for a family of three for 2026 coverage — so this family
                      may still qualify for some help. Check{' '}
                      <a href="https://www.healthcare.gov/" className="text-indigo-600 font-semibold hover:underline">HealthCare.gov</a>{' '}
                      or our{' '}
                      <a href="/aca-health-insurance-subsidy-calculator/" className="text-indigo-600 font-semibold hover:underline">ACA subsidy calculator</a>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Tools Section */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Calculate Your 1099 vs W-2 Comparison</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <button
            onClick={() => onNavigate?.(ToolType.FREELANCE_PROFIT)}
            className="bg-purple-50 hover:bg-purple-100 border-2 border-purple-200 p-6 rounded-lg text-left transition-colors group"
          >
            <div className="text-3xl mb-3">💰</div>
            <h3 className="font-bold text-purple-900 mb-2 group-hover:text-purple-700">Freelance Profit Calculator</h3>
            <p className="text-sm text-gray-600">Rough monthly net from income, hours and expenses</p>
          </button>

          <button
            onClick={() => onNavigate?.(ToolType.QUARTERLY_TAX)}
            className="bg-pink-50 hover:bg-pink-100 border-2 border-pink-200 p-6 rounded-lg text-left transition-colors group"
          >
            <div className="text-3xl mb-3">📅</div>
            <h3 className="font-bold text-pink-900 mb-2 group-hover:text-pink-700">Quarterly Tax Calculator</h3>
            <p className="text-sm text-gray-600">Plan estimated tax payments for 1099 income</p>
          </button>

          <button
            onClick={() => onNavigate?.(ToolType.ACA_SUBSIDY)}
            className="bg-fuchsia-50 hover:bg-fuchsia-100 border-2 border-fuchsia-200 p-6 rounded-lg text-left transition-colors group"
          >
            <div className="text-3xl mb-3">🏥</div>
            <h3 className="font-bold text-fuchsia-900 mb-2 group-hover:text-fuchsia-700">ACA Health Subsidy Calculator</h3>
            <p className="text-sm text-gray-600">Estimate a premium tax credit</p>
          </button>
        </div>
      </div>

      {/* FAQ Section */}
      <section id="faq" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Frequently Asked Questions</h2>

        <div className="space-y-4">
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleFAQ(0)}
              className="w-full text-left p-6 bg-gray-50 hover:bg-gray-100 transition-colors flex justify-between items-center"
            >
              <span className="font-semibold text-gray-900">Can I have both W-2 and 1099 income in the same year?</span>
              <span className="text-2xl text-gray-400">{openFAQ === 0 ? '−' : '+'}</span>
            </button>
            <div className={openFAQ === 0 ? 'p-6 bg-white border-t border-gray-200' : 'hidden'}>
                <p className="text-gray-700 mb-3">
                  <strong>Yes!</strong> You can have a W-2 day job and 1099 freelance side income. This is very common. You'll file:
                </p>
                <ul className="text-gray-700 space-y-2">
                  <li>• W-2 income on Form 1040</li>
                  <li>• 1099 income on Schedule C (business income/expenses)</li>
                  <li>• Self-employment tax on Schedule SE (for the 1099 income only)</li>
                </ul>
                <p className="text-gray-700 mt-3">
                  Your W-2 employer withholds taxes from your paycheck. You'll need to make <strong>quarterly estimated tax payments</strong> for the 1099 side income to avoid penalties.
                </p>
              </div>
          </div>

          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleFAQ(1)}
              className="w-full text-left p-6 bg-gray-50 hover:bg-gray-100 transition-colors flex justify-between items-center"
            >
              <span className="font-semibold text-gray-900">If I'm 1099, can I still contribute to a retirement account?</span>
              <span className="text-2xl text-gray-400">{openFAQ === 1 ? '−' : '+'}</span>
            </button>
            <div className={openFAQ === 1 ? 'p-6 bg-white border-t border-gray-200' : 'hidden'}>
                <p className="text-gray-700 mb-3">
                  <strong>Absolutely!</strong> As a 1099 contractor, you have access to <strong>self-employed retirement plans</strong> with higher contribution limits than traditional IRAs:
                </p>
                <ul className="text-gray-700 space-y-2">
                  <li>• <strong>SEP-IRA:</strong> Contribute up to roughly 20% of net self-employment earnings (25% of compensation), capped at $72,000 in 2026</li>
                  <li>• <strong>Solo 401(k):</strong> $24,500 employee deferral plus an employer contribution of roughly 20% of net SE earnings, up to $72,000 total in 2026 ($80,000 if 50+, or $83,250 at ages 60–63 with the larger catch-up)</li>
                  <li>• <strong>Traditional or Roth IRA:</strong> $7,500 ($8,600 if age 50+) in 2026</li>
                </ul>
                <p className="text-gray-700 mt-3">
                  Pre-tax contributions are <strong>deductible for income tax</strong>, but they do <strong>not</strong> reduce self-employment tax. Compare the two plans in our{' '}
                  <a href="/blog/sep-ira-vs-solo-401k-2025/" className="text-indigo-600 font-semibold hover:underline">SEP-IRA vs Solo 401(k) guide</a>.
                </p>
              </div>
          </div>

          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleFAQ(2)}
              className="w-full text-left p-6 bg-gray-50 hover:bg-gray-100 transition-colors flex justify-between items-center"
            >
              <span className="font-semibold text-gray-900">What's the minimum 1099 rate I should accept to match a $75k W-2 salary?</span>
              <span className="text-2xl text-gray-400">{openFAQ === 2 ? '−' : '+'}</span>
            </button>
            <div className={openFAQ === 2 ? 'p-6 bg-white border-t border-gray-200' : 'hidden'}>
                <p className="text-gray-700 mb-3">
                  About <strong>$92,680</strong> a year, or <strong>$48.27 an hour</strong> over 1,920 billable hours, before any business expenses:
                </p>
                <p className="text-gray-700 mb-3">
                  <strong>Calculation breakdown:</strong>
                </p>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Base salary: $75,000</li>
                  <li>• Employer's share of single health coverage (2026 average): +$8,132</li>
                  <li>• 401(k) match (4%): +$3,000</li>
                  <li>• <strong>Value to replace: $86,132</strong> (PTO is already inside the salary)</li>
                  <li>• Divided by 0.92935 for the extra half of self-employment tax: <strong>$92,680</strong></li>
                  <li>• At 1,600 billable hours the same income takes $57.93 an hour</li>
                </ul>
              </div>
          </div>

          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleFAQ(3)}
              className="w-full text-left p-6 bg-gray-50 hover:bg-gray-100 transition-colors flex justify-between items-center"
            >
              <span className="font-semibold text-gray-900">Can my employer change me from W-2 to 1099 without my consent?</span>
              <span className="text-2xl text-gray-400">{openFAQ === 3 ? '−' : '+'}</span>
            </button>
            <div className={openFAQ === 3 ? 'p-6 bg-white border-t border-gray-200' : 'hidden'}>
                <p className="text-gray-700 mb-3">
                  <strong>No.</strong> Changing the label does not change your status. If the company still controls what you do and how you do it, you are an employee under the IRS test, and paying you on a 1099 is <strong>misclassification</strong>.
                </p>
                <p className="text-gray-700 mb-3">
                  If your employer wants to reclassify you as 1099 for the same role, you should:
                </p>
                <ul className="text-gray-700 space-y-2">
                  <li>1. <strong>Refuse if the work relationship hasn't changed</strong> (same schedule, location, control)</li>
                  <li>2. <strong>Consult an employment attorney</strong> immediately</li>
                  <li>3. <strong>Request an IRS determination</strong> with Form SS-8 if you believe you are misclassified</li>
                  <li>4. <strong>File for unemployment</strong> if terminated for refusing (you may qualify)</li>
                </ul>
                <p className="text-gray-700 mt-3">
                  Legitimate conversions require <strong>substantial changes</strong> to the work arrangement (autonomy, schedule, location, multiple clients).
                </p>
              </div>
          </div>

          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleFAQ(4)}
              className="w-full text-left p-6 bg-gray-50 hover:bg-gray-100 transition-colors flex justify-between items-center"
            >
              <span className="font-semibold text-gray-900">Do I need an LLC or S-Corp as a 1099 contractor?</span>
              <span className="text-2xl text-gray-400">{openFAQ === 4 ? '−' : '+'}</span>
            </button>
            <div className={openFAQ === 4 ? 'p-6 bg-white border-t border-gray-200' : 'hidden'}>
                <p className="text-gray-700 mb-3">
                  <strong>No, it's not required.</strong> You can work as a 1099 contractor under your own name as a <strong>sole proprietor</strong>.
                </p>
                <p className="text-gray-700 mb-3">
                  <strong>When to consider an LLC:</strong>
                </p>
                <ul className="text-gray-700 space-y-2">
                  <li>• <strong>Liability protection:</strong> If you have significant business assets or risk exposure</li>
                  <li>• <strong>Credibility:</strong> Some clients prefer working with LLCs over sole proprietors</li>
                  <li>• <strong>Multiple owners:</strong> If you partner with others</li>
                </ul>
                <p className="text-gray-700 mb-3 mt-3">
                  <strong>When to consider S-Corp election:</strong>
                </p>
                <ul className="text-gray-700 space-y-2">
                  <li>• <strong>Higher, steady profit:</strong> an S-Corp can save on payroll taxes once profit is comfortably above a reasonable salary for your work (our LLC guide shows the 2026 math at several profit levels)</li>
                  <li>• <strong>Trade-off:</strong> Requires payroll processing, quarterly payroll taxes, more complex accounting</li>
                </ul>
                <p className="text-gray-700 mt-3">
                  For many freelancers, a <strong>sole proprietorship or single-member LLC is simplest</strong>. See{' '}
                  <a href="/blog/llc-vs-sole-proprietor-2025/" className="text-indigo-600 font-semibold hover:underline">LLC vs sole proprietor</a>{' '}
                  for the trade-offs.
                </p>
              </div>
          </div>

          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleFAQ(5)}
              className="w-full text-left p-6 bg-gray-50 hover:bg-gray-100 transition-colors flex justify-between items-center"
            >
              <span className="font-semibold text-gray-900">Can I negotiate a higher 1099 rate if I'm currently W-2?</span>
              <span className="text-2xl text-gray-400">{openFAQ === 5 ? '−' : '+'}</span>
            </button>
            <div className={openFAQ === 5 ? 'p-6 bg-white border-t border-gray-200' : 'hidden'}>
                <p className="text-gray-700 mb-3">
                  <strong>Absolutely!</strong> If your employer wants to convert you from W-2 to 1099, ask for a rate that covers:
                </p>
                <ul className="text-gray-700 space-y-2">
                  <li>• Loss of employer's 7.65% payroll tax contribution</li>
                  <li>• Loss of health insurance, 401(k) match, and PTO</li>
                  <li>• Taking on additional business expenses (equipment, software)</li>
                </ul>
                <p className="text-gray-700 mt-3">
                  <strong>How to argue it:</strong> Bring the break-even breakdown from section 4 with your own salary, premium and match filled in. A number the company can check is easier to defend than a percentage.
                </p>
              </div>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Sources</h2>
        <ul className="text-gray-700 space-y-2">
          <li>• IRS Publication 15, Employer&apos;s Tax Guide (employee vs. contractor, payroll taxes): <a href="https://www.irs.gov/publications/p15" className="text-indigo-600 font-semibold hover:underline">irs.gov/publications/p15</a></li>
          <li>• IRS Publication 334, Tax Guide for Small Business: <a href="https://www.irs.gov/publications/p334" className="text-indigo-600 font-semibold hover:underline">irs.gov/publications/p334</a></li>
          <li>• IRS Publication 505, Tax Withholding and Estimated Tax: <a href="https://www.irs.gov/publications/p505" className="text-indigo-600 font-semibold hover:underline">irs.gov/publications/p505</a></li>
          <li>• Bureau of Labor Statistics, Employer Costs for Employee Compensation, September 2026: <a href="https://www.bls.gov/news.release/ecec.nr0.htm" className="text-indigo-600 hover:underline" target="_blank" rel="noopener noreferrer">bls.gov</a></li>
          <li>• KFF, 2026 Employer Health Benefits Survey: <a href="https://www.kff.org/ehbs" className="text-indigo-600 hover:underline" target="_blank" rel="noopener noreferrer">kff.org/ehbs</a></li>
          <li>• IRS, Independent contractor or employee: <a href="https://www.irs.gov/taxtopics/tc762" className="text-indigo-600 hover:underline" target="_blank" rel="noopener noreferrer">irs.gov/taxtopics/tc762</a></li>
          <li>• Department of Labor, independent contractor final rule, November 19, 2026: <a href="https://www.dol.gov/index.php/newsroom/releases/whd/whd20261119" className="text-indigo-600 hover:underline" target="_blank" rel="noopener noreferrer">dol.gov</a></li>
          <li>• IRS Notice 2025-67 (2026 retirement plan limits): <a href="https://www.irs.gov/pub/irs-drop/n-25-67.pdf" className="text-indigo-600 hover:underline" target="_blank" rel="noopener noreferrer">irs.gov/pub/irs-drop/n-25-67.pdf</a></li>
          <li>• Social Security Administration, 2026 contribution and benefit base: <a href="https://www.ssa.gov/oact/cola/cbb.html" className="text-indigo-600 font-semibold hover:underline">ssa.gov/oact/cola/cbb.html</a></li>
          <li>• HealthCare.gov, marketplace coverage and savings: <a href="https://www.healthcare.gov/" className="text-indigo-600 font-semibold hover:underline">healthcare.gov</a></li>
        </ul>
        <p className="text-sm text-gray-600 mt-4 italic">
          This comparison is educational and is not individualized tax, legal or career advice. All scenarios are hypothetical.
          Model your own numbers in the{' '}
          <a href="/freelance-profit-hub/" className="text-indigo-600 font-semibold hover:underline">Freelance Profit Hub</a>.
        </p>
      </section>

      {/* Related Articles */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Related Guides</h2>
        <p className="text-gray-600 mb-6">If you go the 1099 route:</p>

        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={() => onNavigate?.(ToolType.BLOG_SE_TAX)}
            className="text-left bg-white hover:bg-purple-50 border-2 border-purple-200 hover:border-purple-400 rounded-xl p-6 transition-all group shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl">💼</div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 group-hover:text-purple-700 mb-2">
                  Self-Employment Tax Guide 2026
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  Schedule SE line by line, and how a W-2 job changes it.
                </p>
                <div className="text-xs font-semibold text-purple-600">
                  Read Guide →
                </div>
              </div>
            </div>
          </button>

          <button
            onClick={() => onNavigate?.(ToolType.BLOG_QUARTERLY_TAX)}
            className="text-left bg-white hover:bg-pink-50 border-2 border-pink-200 hover:border-pink-400 rounded-xl p-6 transition-all group shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl">📅</div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 group-hover:text-pink-700 mb-2">
                  Quarterly Estimated Taxes Guide
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  Due dates, safe harbor targets and what a late payment costs.
                </p>
                <div className="text-xs font-semibold text-pink-600">
                  Read Guide →
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-8 shadow-xl text-center">
        <h2 className="text-3xl font-bold mb-4">Make the Right 1099 vs W-2 Decision</h2>
        <p className="text-xl mb-6 text-purple-50">
          Fill in your own rate, hours and expenses.
        </p>
        <button
          onClick={() => onNavigate?.(ToolType.FREELANCE_PROFIT)}
          className="bg-white text-purple-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-50 transition-colors shadow-lg"
        >
          Calculate Take-Home Pay Now →
        </button>
        <p className="mt-6 text-sm text-purple-100">
          Free · No signup required
        </p>
      </div>
    </div>
  );
};

export default Comparison1099VsW2_2025;
