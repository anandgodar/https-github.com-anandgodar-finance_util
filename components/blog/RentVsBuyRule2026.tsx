import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const RentVsBuyRule2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>🏠 Housing</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Rent vs. Buy in 2026: The 5% Rule Explained
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          The 5% rule compares renting and buying in one step: home price × 5% ÷ 12 is your break-even rent. It was built in 2019, when
          mortgage rates were near 3%. <strong>At today&apos;s rate of about 7.2%, the same math gives closer to 6%.</strong>
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Work out the owner&apos;s side</h3>
              <p className="text-sm text-slate-600">
                Enter a price, down payment and rate to see the monthly payment and how much of it is interest.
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
          <li><button onClick={() => scrollToSection('rule')} className="text-indigo-600 hover:underline">1. The 5% rule</button></li>
          <li><button onClick={() => scrollToSection('math')} className="text-indigo-600 hover:underline">2. How the math works</button></li>
          <li><button onClick={() => scrollToSection('examples')} className="text-indigo-600 hover:underline">3. Quick examples</button></li>
          <li><button onClick={() => scrollToSection('custom')} className="text-indigo-600 hover:underline">4. Build your own version</button></li>
          <li><button onClick={() => scrollToSection('missing')} className="text-indigo-600 hover:underline">5. What the rule leaves out</button></li>
          <li><button onClick={() => scrollToSection('when-rent')} className="text-indigo-600 hover:underline">6. When renting wins</button></li>
          <li><button onClick={() => scrollToSection('when-buy')} className="text-indigo-600 hover:underline">7. When buying wins</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">8. Frequently asked questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">9. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="rule" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The 5% rule in one sentence</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Multiply the home price by 5%, divide by 12, and compare it to your monthly rent. If rent is lower, renting
            can be cheaper; if rent is higher, buying may be competitive.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The rule comes from a 2019 paper by Ben Felix of PWL Capital, a Canadian investment firm. It compares the
            <strong> unrecoverable costs</strong> of owning with the unrecoverable cost of renting. Rent is entirely
            unrecoverable. But so is a large part of owning: property tax, maintenance and the cost of tying up capital. Your
            principal payments are not a cost. They are savings moved into home equity, so the rule leaves them out.
          </p>
          <ol className="space-y-2 text-lg text-slate-700">
            <li>1. Find the price of a home you would realistically buy.</li>
            <li>2. Find the rent for a truly comparable home (same area, size and condition), not the cheapest apartment nearby.</li>
            <li>3. Compute price × 5% ÷ 12 and compare it with that rent.</li>
            <li>4. If the gap is small, refine the 5% with your own tax rate, mortgage rate and expectations before deciding.</li>
          </ol>
        </section>


        <section id="math" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What that 5% actually includes</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• Property taxes (about 1% annually)</li>
            <li>• Maintenance and repairs (about 1% annually)</li>
            <li>• Cost of capital (about 3%)</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            The cost-of-capital piece is the one that has aged. The original paper used mortgage rates of roughly 3% (April 2019) on the borrowed
            80%, and a 3-point gap between expected stock and home price returns on the 20% down payment. In the week of December 24, 2026,
            Freddie Mac&apos;s average 30-year rate was <strong>7.21%</strong>. So the 3% needs rebuilding before you rely on it. The paper also
            suggested about 4% for people with cautious or heavily taxed portfolios.
          </p>
        </section>

        <section id="examples" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Quick examples</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The break-even monthly rent at 5%, plus 4% and 6% versions to show how sensitive the answer is:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Home price</th>
                  <th className="text-left p-4 font-black text-slate-900">4% rule</th>
                  <th className="text-left p-4 font-black text-slate-900">5% rule</th>
                  <th className="text-left p-4 font-black text-slate-900">6% rule</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">$300,000</td><td className="p-4 text-slate-700">$1,000</td><td className="p-4 font-bold text-slate-900">$1,250</td><td className="p-4 text-slate-700">$1,500</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">$400,000</td><td className="p-4 text-slate-700">$1,333</td><td className="p-4 font-bold text-slate-900">$1,667</td><td className="p-4 text-slate-700">$2,000</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">$500,000</td><td className="p-4 text-slate-700">$1,667</td><td className="p-4 font-bold text-slate-900">$2,083</td><td className="p-4 text-slate-700">$2,500</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">$750,000</td><td className="p-4 text-slate-700">$2,500</td><td className="p-4 font-bold text-slate-900">$3,125</td><td className="p-4 text-slate-700">$3,750</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Hypothetical: you are choosing between buying a $500,000 house and renting a comparable one. If similar homes rent for $1,800, renting
            is cheaper even at 5%, provided you invest the money you would have used for the down payment and closing costs. If they rent for
            $2,400, the 5% rule ($2,083) says buy and the 6% version ($2,500) says rent. That gap is why the next section matters.
          </p>
        </section>

        <section id="custom" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Build your own version of the rule</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Hypothetical: a $500,000 home, 20% down ($100,000) and a $400,000 30-year loan at 7.21%.
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• First-year mortgage interest: about $28,710 (it shrinks a little each year as the balance falls)</li>
            <li>• Opportunity cost of the $100,000 down payment at an assumed 6% return: $6,000</li>
            <li>• Minus expected appreciation at an assumed 3%: −$15,000</li>
            <li>• Net cost of capital: about $19,710, or 3.9% of the price</li>
            <li>• Property tax (1%) plus maintenance (1%): $10,000</li>
            <li>• <strong>Total unrecoverable cost: about $29,710 a year, 5.9% of the price, or $2,476 a month</strong></li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            So the break-even rent is about $2,476, not $2,083. The appreciation guess matters most:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Assumed appreciation</th>
                  <th className="text-left p-4 font-black text-slate-900">Rule becomes</th>
                  <th className="text-left p-4 font-black text-slate-900">Break-even rent</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">2%</td>
                  <td className="p-4 text-slate-700">6.9%</td>
                  <td className="p-4 text-slate-700">$2,893</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">3%</td>
                  <td className="p-4 text-slate-700">5.9%</td>
                  <td className="p-4 text-slate-700">$2,476</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">4%</td>
                  <td className="p-4 text-slate-700">4.9%</td>
                  <td className="p-4 text-slate-700">$2,059</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Expected returns and appreciation are assumptions, not guarantees, so test a pessimistic case too. You can model the investment side
            with the{' '}<a href="/wealth-investment-projector/" className="text-indigo-600 font-semibold hover:underline">investment growth projector</a>{' '}
            and the mortgage side with the{' '}<a href="/mortgage-payment-calculator/" className="text-indigo-600 font-semibold hover:underline">mortgage payment calculator</a>.
          </p>
        </section>

        <section id="missing" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What the 5% rule leaves out</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Transaction costs.</strong> Closing costs when you buy and agent fees, transfer taxes and other costs when you sell. Over a short holding period these can outweigh everything else.</li>
            <li>• <strong>Insurance and HOA dues.</strong> Homeowners insurance and association fees are extra unrecoverable costs; renters insurance is usually much cheaper.</li>
            <li>• <strong>Taxes.</strong> Interest on up to $750,000 of mortgage debt and up to $40,400 of state and local taxes (2026) are deductible, but only if you itemize; the 2026 standard deduction is $16,100 single or $32,200 married filing jointly ($16,600 and $33,200 for 2027). In the example above, about $28,700 of interest plus $5,000 of property tax is $33,700 before any state income tax, so a married couple gains little while a single buyer could gain more.</li>
            <li>• <strong>Behavior.</strong> The rule assumes a renter actually invests the difference. If the extra cash would be spent, the forced savings in a mortgage has real value.</li>
            <li>• <strong>Rent increases and fixed payments.</strong> A fixed-rate mortgage locks principal and interest; rent can rise. Property taxes and insurance can still rise for owners.</li>
          </ul>
        </section>

        <section id="when-rent" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">When renting usually wins</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Renting often wins if you plan to move within 3-5 years, live in a high-price market, or need flexibility.
            It also tends to win when local rents are low relative to prices, when your job or family plans are uncertain,
            or when buying would drain your emergency fund.
          </p>
        </section>

        <section id="when-buy" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">When buying usually wins</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Buying tends to win if you plan to stay long-term and can afford the full PITI payment without stretching.
            It also helps when comparable rents are high relative to prices, when you value control over the property, and
            when you have reserves for repairs after closing. Before deciding, check what you can comfortably afford with the{' '}
            <a href="/blog/how-much-house-can-i-afford-2025/" className="text-indigo-600 font-semibold hover:underline">home affordability guide</a>.
          </p>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently asked questions</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Isn&apos;t rent just throwing money away?</h3>
              <p className="text-slate-700">
                No more than mortgage interest, property tax and maintenance are. Both renters and owners have unrecoverable
                costs; the 5% rule compares them on equal footing.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Should I use 5% in every market?</h3>
              <p className="text-slate-700">
                No. With mortgage rates near 7%, about 6% is closer for a buyer putting 20% down. High-tax areas and older homes push it up further. Low-tax
                areas, bigger down payments and lower rates push it down.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Does the rule apply if I pay cash?</h3>
              <p className="text-slate-700">
                Yes. With no mortgage, the whole cost of capital is the opportunity cost of the cash, minus expected
                appreciation.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">How does my monthly payment compare?</h3>
              <p className="text-slate-700">
                Your actual PITI payment includes principal (which builds equity), so it is usually higher than the 5% figure.
                See{' '}
                <a href="/blog/500k-house-monthly-cost-rate-sensitivity/" className="text-indigo-600 font-semibold hover:underline">what a $500,000 house costs per month</a>{' '}
                for the payment side.
              </p>
            </div>
          </div>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <a href="https://pwlcapital.com/?p=4924" className="text-indigo-600 font-semibold hover:underline">PWL Capital: the 5% rule</a>: original assumptions, May 2019</li>
            <li>• <a href="https://www.freddiemac.com/pmms" className="text-indigo-600 font-semibold hover:underline">Freddie Mac Primary Mortgage Market Survey</a>: average mortgage rates</li>
            <li>• <a href="https://www.irs.gov/pub/irs-dft/p936--dft.pdf" className="text-indigo-600 font-semibold hover:underline">IRS Publication 936, 2026 draft</a>: mortgage interest, points and mortgage insurance premiums</li>
            <li>• <a href="https://www.irs.gov/forms-pubs/correction-to-state-and-local-income-tax-deduction-amount-in-the-2026-form-1040-es" className="text-indigo-600 font-semibold hover:underline">IRS: 2026 state and local tax limit</a>: $40,400 cap</li>
            <li>• <a href="https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts" className="text-indigo-600 font-semibold hover:underline">IRS inflation adjustments for 2027</a>: standard deduction</li>
          </ul>
          <p className="text-sm text-slate-500">Examples are hypothetical; expected returns and appreciation are assumptions, not predictions. This article is educational and is not individualized financial advice.</p>
        </section>
      </article>
    </div>
  );
};

export default RentVsBuyRule2026;
