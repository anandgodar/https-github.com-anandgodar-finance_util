'use client';


import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const HowMuchHouseCanIAfford2025: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>⏱️ 7 min read</span>
          <span>•</span>
          <span>🏡 Home Buying</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          How Much House Can I Afford in 2026?
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          At a 7.21% mortgage rate, a household earning $100,000 with $500 a month of other debt can carry a home of about{' '}
          <strong>$291,000 with 10% down</strong>, or <strong>$345,000 with 20% down</strong>, under the 28/36 guideline. This guide
          shows the math, a table by income, and what moves your number.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Test a price against your budget
              </h3>
              <p className="text-sm text-slate-600">
                Enter a price, down payment, rate, tax and insurance to see the full monthly payment
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.MORTGAGE_CALC)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Open Mortgage Calculator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('28-36-rule')} className="text-indigo-600 hover:underline">1. The 28/36 rule</button></li>
          <li><button onClick={() => scrollToSection('calculate-affordability')} className="text-indigo-600 hover:underline">2. Turn the budget into a price</button></li>
          <li><button onClick={() => scrollToSection('by-income')} className="text-indigo-600 hover:underline">3. Home price by income</button></li>
          <li><button onClick={() => scrollToSection('down-payment')} className="text-indigo-600 hover:underline">4. What the down payment changes</button></li>
          <li><button onClick={() => scrollToSection('credit-score')} className="text-indigo-600 hover:underline">5. What the interest rate changes</button></li>
          <li><button onClick={() => scrollToSection('other-costs')} className="text-indigo-600 hover:underline">6. Costs the guideline leaves out</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">7. Frequently asked questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">8. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="28-36-rule" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The 28/36 rule: use the lower of two limits</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The 28/36 rule is a traditional budgeting guideline. It sets two limits on gross (before-tax) monthly income, and your housing
            budget is the <strong>lower</strong> of the two:
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>28% limit:</strong> housing costs, meaning principal, interest, property tax, homeowners insurance, mortgage insurance and HOA dues.</li>
            <li>• <strong>36% limit:</strong> housing costs plus every other monthly debt payment. Subtract your other debts to see what is left for housing.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Example:</strong> you earn $100,000 a year, or $8,333 a month, and pay $500 a month on a car loan and cards.
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• 28% limit: $8,333 × 0.28 = <strong>$2,333</strong></li>
            <li>• 36% limit: $8,333 × 0.36 = $3,000, minus $500 = <strong>$2,500</strong></li>
            <li>• Your housing budget is the smaller number, <strong>$2,333 a month</strong>.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            Other debts only start to shrink the budget once they pass 8% of gross income ($667 a month in this example). With $1,000 of other
            debt, the 36% limit takes over and the housing budget falls to $2,000.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Lenders do not have to use 28/36. Loan programs allow higher totals, up to 50% in some cases. See the{' '}
            <a href="/blog/dti-calculator-guide-2025/" className="text-indigo-600 font-semibold hover:underline">DTI limits by loan type</a>.
          </p>
        </section>

        <section id="calculate-affordability" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Turn the budget into a home price</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Most of the housing cost grows with the price, so you can work out a monthly cost for each $1,000 of price and divide. This example
            uses a 30-year fixed loan at <strong>7.21%</strong>, Freddie Mac&apos;s average for the week of December 24, 2026, plus property tax of
            1.1% and insurance of 0.5% of the price per year. Mortgage insurance is set at an illustrative 0.75% of the loan when 10% is put down.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Monthly cost per $1,000 of price</th>
                  <th className="text-left p-4 font-black text-slate-900">10% down</th>
                  <th className="text-left p-4 font-black text-slate-900">20% down</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Principal and interest</td>
                  <td className="p-4 text-slate-700">$6.12</td>
                  <td className="p-4 text-slate-700">$5.44</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Property tax and insurance</td>
                  <td className="p-4 text-slate-700">$1.33</td>
                  <td className="p-4 text-slate-700">$1.33</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Mortgage insurance</td>
                  <td className="p-4 text-slate-700">$0.56</td>
                  <td className="p-4 text-slate-700">$0</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Total</td>
                  <td className="p-4 text-slate-700">$8.01</td>
                  <td className="p-4 text-slate-700">$6.77</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            With the $2,333 budget: $2,333 ÷ 8.01 × 1,000 ≈ <strong>$291,000</strong> with 10% down. With 20% down it is $2,333 ÷ 6.77 × 1,000 ≈{' '}
            <strong>$345,000</strong>, though you would need about $69,000 for the down payment instead of $29,000.
          </p>
        </section>

        <section id="by-income" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Home price by income</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Same assumptions as above, with $500 a month of other debt. These are guideline prices, not approvals:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Gross income</th>
                  <th className="text-left p-4 font-black text-slate-900">Housing budget</th>
                  <th className="text-left p-4 font-black text-slate-900">Price, 10% down</th>
                  <th className="text-left p-4 font-black text-slate-900">Price, 20% down</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$60,000</td>
                  <td className="p-4 text-slate-700">$1,300</td>
                  <td className="p-4 text-slate-700">$162,000</td>
                  <td className="p-4 text-slate-700">$192,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$75,000</td>
                  <td className="p-4 text-slate-700">$1,750</td>
                  <td className="p-4 text-slate-700">$218,000</td>
                  <td className="p-4 text-slate-700">$259,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$100,000</td>
                  <td className="p-4 text-slate-700">$2,333</td>
                  <td className="p-4 text-slate-700">$291,000</td>
                  <td className="p-4 text-slate-700">$345,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$125,000</td>
                  <td className="p-4 text-slate-700">$2,917</td>
                  <td className="p-4 text-slate-700">$364,000</td>
                  <td className="p-4 text-slate-700">$431,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$150,000</td>
                  <td className="p-4 text-slate-700">$3,500</td>
                  <td className="p-4 text-slate-700">$437,000</td>
                  <td className="p-4 text-slate-700">$517,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$200,000</td>
                  <td className="p-4 text-slate-700">$4,667</td>
                  <td className="p-4 text-slate-700">$583,000</td>
                  <td className="p-4 text-slate-700">$689,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            At $60,000 the 36% limit is the tighter one because $500 of debt is more than 8% of income. In the other rows the 28% limit decides.
          </p>
        </section>

        <section id="down-payment" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What the down payment changes</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The same $400,000 home at 7.21% for 30 years, before property tax and insurance:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Down payment</th>
                  <th className="text-left p-4 font-black text-slate-900">Loan</th>
                  <th className="text-left p-4 font-black text-slate-900">Principal and interest</th>
                  <th className="text-left p-4 font-black text-slate-900">Mortgage insurance (illustrative)</th>
                  <th className="text-left p-4 font-black text-slate-900">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">5% ($20,000)</td>
                  <td className="p-4 text-slate-700">$380,000</td>
                  <td className="p-4 text-slate-700">$2,582</td>
                  <td className="p-4 text-slate-700">$317 (1.0%/yr)</td>
                  <td className="p-4 text-slate-700">$2,899</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">10% ($40,000)</td>
                  <td className="p-4 text-slate-700">$360,000</td>
                  <td className="p-4 text-slate-700">$2,446</td>
                  <td className="p-4 text-slate-700">$225 (0.75%/yr)</td>
                  <td className="p-4 text-slate-700">$2,671</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">20% ($80,000)</td>
                  <td className="p-4 text-slate-700">$320,000</td>
                  <td className="p-4 text-slate-700">$2,174</td>
                  <td className="p-4 text-slate-700">$0</td>
                  <td className="p-4 text-slate-700">$2,174</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Putting 20% down instead of 5% cuts this payment by about $724 a month, but it takes $60,000 more cash. Don&apos;t empty your
            savings to get there: private mortgage insurance on a conventional loan can be removed later. See{' '}
            <a href="/blog/pmi-math-how-to-remove-faster/" className="text-indigo-600 font-semibold hover:underline">how to remove PMI</a>.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            You do not need 20%. FHA loans start at 3.5% down, and Freddie Mac has loans that go as low as 3% for qualified buyers.
          </p>
        </section>

        <section id="credit-score" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What the interest rate changes</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Your credit score, down payment and loan type affect the rate you are offered. The size of the difference depends on the lender and
            the day, so compare Loan Estimates from several lenders. This is what each half point is worth:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Rate</th>
                  <th className="text-left p-4 font-black text-slate-900">Payment on a $300,000 loan</th>
                  <th className="text-left p-4 font-black text-slate-900">Largest loan for $2,000 a month (principal and interest)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">6.71%</td>
                  <td className="p-4 text-slate-700">$1,938</td>
                  <td className="p-4 text-slate-700">$310,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">7.21%</td>
                  <td className="p-4 text-slate-700">$2,038</td>
                  <td className="p-4 text-slate-700">$294,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">7.71%</td>
                  <td className="p-4 text-slate-700">$2,141</td>
                  <td className="p-4 text-slate-700">$280,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">8.21%</td>
                  <td className="p-4 text-slate-700">$2,245</td>
                  <td className="p-4 text-slate-700">$267,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Each half point changes the loan the same payment supports by roughly 5%.
          </p>
        </section>

        <section id="other-costs" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Costs the guideline leaves out</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Closing costs:</strong> Freddie Mac puts them at about 2% to 5% of the price, or $8,000 to $20,000 on a $400,000 home, on top of the down payment.</li>
            <li>• <strong>Local property tax:</strong> at a 2.0% tax rate instead of 1.1%, the $291,000 example drops to about $266,000. At 0.5% it rises to about $311,000.</li>
            <li>• <strong>HOA dues:</strong> they count as housing cost. Each $100 a month takes about $12,000 to $15,000 off the price you can carry.</li>
            <li>• <strong>Repairs and maintenance:</strong> no lender ratio includes them. Many owners set aside about 1% of the home&apos;s value a year as a starting guess.</li>
            <li>• <strong>Rising escrow:</strong> tax and insurance bills can go up every year even when the loan rate is fixed.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            Loan size matters too. Above the conforming limit you need a jumbo loan with its own rules. For a one-unit home in most counties the
            limit is $832,750 in 2026 and <strong>$855,400 in 2027</strong>. For the line-by-line payment, see{' '}
            <a href="/blog/piti-explained-mortgage-payment-breakdown/" className="text-indigo-600 font-semibold hover:underline">PITI explained</a>.
          </p>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently asked questions</h2>
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">How much house can I afford with a $100,000 salary?</h3>
              <p className="text-slate-700">Under the 28/36 guideline at a 7.21% rate, about $291,000 with 10% down or $345,000 with 20% down, assuming 1.1% property tax, 0.5% insurance and up to $667 a month of other debt. A lower rate or lower local taxes raise the number.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Should I use 28/36 or the maximum a lender will approve?</h3>
              <p className="text-slate-700">Use 28/36 as a starting point and check the payment against your take-home pay. A lender&apos;s maximum ignores groceries, childcare, retirement saving and repairs.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">How much should I put down on a house?</h3>
              <p className="text-slate-700">Enough to make the payment work while keeping an emergency fund. FHA allows 3.5% and some conventional loans allow 3%. At 20% a conventional loan needs no mortgage insurance.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Can I afford a house if I have student loan debt?</h3>
              <p className="text-slate-700">Often, yes. The payment counts toward the 36% limit. If your loans are deferred or show a $0 payment, some programs still count a percentage of the balance, so ask the lender which figure it will use.</p>
            </div>
          </div>
          <p className="text-sm text-slate-500">This article is educational and is not individualized financial or lending advice.</p>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <a href="https://www.freddiemac.com/pmms" className="text-indigo-600 font-semibold hover:underline">Freddie Mac Primary Mortgage Market Survey</a>: weekly average mortgage rates</li>
            <li>• <a href="https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027" className="text-indigo-600 font-semibold hover:underline">Federal Housing Finance Agency</a>: 2027 conforming loan limits</li>
            <li>• <a href="https://myhome.freddiemac.com/blog/homebuying/budgeting-upfront-homebuying-costs" className="text-indigo-600 font-semibold hover:underline">Freddie Mac My Home</a>: closing costs and minimum down payments</li>
            <li>• <a href="https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios" className="text-indigo-600 font-semibold hover:underline">Fannie Mae Selling Guide B3-6-02</a>: maximum debt-to-income ratios</li>
          </ul>
          <p className="text-sm text-slate-500">Prices and payments are computed with the standard amortization formula from the assumptions shown.</p>
        </section>
      </article>
    </div>
  );
};

export default HowMuchHouseCanIAfford2025;
