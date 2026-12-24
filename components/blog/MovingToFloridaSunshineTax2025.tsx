import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const MovingToFloridaSunshineTax2025: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>🌞 Moving & Taxes</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Moving to Florida? The &quot;Sunshine Tax&quot; Savings Explained
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          A single worker earning $150,000 saves about <strong>$13,630</strong> a year in state and city tax by moving from New York City to Florida, about $8,250 from elsewhere in New York State, and about $8,190 from New Jersey. Here is how that breaks down by salary, what eats into it, and what makes the move count for tax purposes.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Simulate your Florida paycheck</h3>
              <p className="text-sm text-slate-600">
                Run your current state, then Florida, and compare the two take-home figures.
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
          <li><button onClick={() => scrollToSection('tax-gap')} className="text-indigo-600 hover:underline">1. What the move saves, by salary</button></li>
          <li><button onClick={() => scrollToSection('salt')} className="text-indigo-600 hover:underline">2. The federal SALT deduction offset</button></li>
          <li><button onClick={() => scrollToSection('costs')} className="text-indigo-600 hover:underline">3. Prices: Miami is not a discount on New York</button></li>
          <li><button onClick={() => scrollToSection('homestead')} className="text-indigo-600 hover:underline">4. Property tax: the 2027 homestead change</button></li>
          <li><button onClick={() => scrollToSection('residency')} className="text-indigo-600 hover:underline">5. Residency and domicile: making the move stick</button></li>
          <li><button onClick={() => scrollToSection('remote')} className="text-indigo-600 hover:underline">6. Remote workers and retirees</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">7. FAQ</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">8. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="tax-gap" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What the move saves, by salary</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Florida has no tax on wages. Federal income tax and FICA are the same in every state, so the saving is the state and local tax that drops off your paycheck. For a single filer in 2026, standard deduction, no pre-tax deductions:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Salary</th>
                  <th className="text-left p-4 font-black text-slate-900">From New York City</th>
                  <th className="text-left p-4 font-black text-slate-900">From elsewhere in New York State</th>
                  <th className="text-left p-4 font-black text-slate-900">From New Jersey</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$75,000</td>
                  <td className="p-4 text-slate-700">$6,280</td>
                  <td className="p-4 text-slate-700">$3,808</td>
                  <td className="p-4 text-slate-700">$3,101</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$100,000</td>
                  <td className="p-4 text-slate-700">$8,744</td>
                  <td className="p-4 text-slate-700">$5,303</td>
                  <td className="p-4 text-slate-700">$4,790</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$150,000</td>
                  <td className="p-4 text-slate-700">$13,632</td>
                  <td className="p-4 text-slate-700">$8,253</td>
                  <td className="p-4 text-slate-700">$8,185</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$200,000</td>
                  <td className="p-4 text-slate-700">$18,520</td>
                  <td className="p-4 text-slate-700">$11,203</td>
                  <td className="p-4 text-slate-700">$11,459</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$300,000</td>
                  <td className="p-4 text-slate-700">$29,024</td>
                  <td className="p-4 text-slate-700">$17,831</td>
                  <td className="p-4 text-slate-700">$17,829</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600">
            Includes state income tax and employee payroll deductions (New York paid family leave and disability; New Jersey unemployment, disability and family leave). The New York City column adds the city resident tax of 3.078% to 3.876%. It leaves out credits and New York&apos;s recapture of lower-bracket benefits at higher incomes.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The top rates you may have heard, 10.9% in New York and 10.75% in New Jersey, apply only to very high incomes. At $150,000 the state part alone works out to about 5% of pay in either state. Check your own salary with the <a href="/salary-tax-estimator/new-york/" className="text-indigo-600 font-semibold hover:underline">New York salary calculator</a> (it does not include city tax), the <a href="/salary-tax-estimator/new-jersey/" className="text-indigo-600 font-semibold hover:underline">New Jersey salary calculator</a> and the <a href="/salary-tax-estimator/florida/" className="text-indigo-600 font-semibold hover:underline">Florida salary calculator</a>.
          </p>
        </section>

        <section id="salt" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The federal SALT deduction offset</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            If you itemize, state and local taxes lower your federal taxable income, up to a cap of $40,400 for 2026. The cap shrinks for income above $505,000 but not below $10,000. Leave a high-tax state and you lose that deduction, so part of the saving goes back to the IRS.
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Single renter, $150,000, New York City:</strong> state and city income tax is about $13,190. That is less than the $16,100 standard deduction, so with no other large deductions there is nothing to lose. The full saving stands.</li>
            <li>• <strong>Single renter, $300,000, New York City:</strong> state and city income tax is about $28,580, or $12,481 more than the standard deduction. In the 35% bracket that extra deduction was worth about $4,370. The net saving is about <strong>$24,660</strong>, not $29,024.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            Homeowners with property tax and mortgage interest itemize more often, so check your last return before you count the whole figure.
          </p>
        </section>

        <section id="costs" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Prices: Miami is not a discount on New York</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The Bureau of Economic Analysis compares price levels, rents included, with the U.S. average set at 100. The 2025 figures:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Metro area</th>
                  <th className="text-left p-4 font-black text-slate-900">2025 price level</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">New York-Newark-Jersey City</td>
                  <td className="p-4 text-slate-700">113.8</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Miami-Fort Lauderdale</td>
                  <td className="p-4 text-slate-700">112.3</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Tampa-St. Petersburg</td>
                  <td className="p-4 text-slate-700">103.4</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Orlando</td>
                  <td className="p-4 text-slate-700">99.2</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Jacksonville</td>
                  <td className="p-4 text-slate-700">97.4</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Moving to Miami saves the tax but hardly changes prices. Tampa runs about 9% below the New York metro, Jacksonville about 14%. Upstate is another story: the Buffalo metro is 96.5, cheaper than any Florida metro in this table.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The index covers rents and everyday prices. Get your own quotes for the lines that surprise people moving to Florida:
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• Homeowners insurance, and flood insurance, which a standard homeowners policy usually does not include</li>
            <li>• Auto insurance, and a second car if you now live without one</li>
            <li>• Cooling costs through a long summer</li>
            <li>• Sales tax: Florida charges 6%, and many counties add a surtax</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            A quick test: divide the saving by 12. At $150,000 from New York City it is about $1,136 a month. If rent, insurance and a car add more than that, the move costs money.
          </p>
        </section>

        <section id="homestead" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Property tax: the 2027 homestead change</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            In November 2026 Florida voters approved Amendment 3, which raises the homestead exemption on non-school property taxes from $50,000 to as much as $150,000 for 2027 and $250,000 for 2028. <strong>New arrivals mostly don&apos;t get it yet.</strong>
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• The larger exemption goes to owners who were permanent Florida residents by December 31, 2026.</li>
            <li>• People who become residents in 2027 or later start with up to $50,000 for non-school taxes. The larger amount generally begins with the fifth year of having a homestead exemption. Miami-Dade&apos;s property appraiser gives this example: become a resident in 2027, first exemption in 2028, larger exemption from 2032.</li>
            <li>• School taxes keep their separate $25,000 exemption.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            Florida also limits yearly increases in a homestead&apos;s assessed value to 3% or the rise in the Consumer Price Index, whichever is lower. The seller&apos;s low assessment does not carry over to you, so don&apos;t budget from the seller&apos;s tax bill. Ask the county property appraiser for an estimate at your purchase price.
          </p>
        </section>

        <section id="residency" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Residency and domicile: making the move stick</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            You stop owing New York or New Jersey resident tax only when you actually stop being a resident. Both states look at your <strong>domicile</strong>, the place you intend as your permanent home, and both pay close attention
            to high earners who leave.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            New York has a second test as well: even if your domicile is elsewhere, you can be taxed as a <strong>statutory
            resident</strong> if you keep a permanent place of abode in New York for substantially all of the year and spend 184 days or more in the state. Any part of a day counts. New Jersey has a similar test: a permanent home there plus more than 183 days in the state. Keeping an apartment in the city and spending part of the year there can leave you taxed as a full
            resident. When reviewing a domicile change, New York looks at factors such as where your main home is, where you
            work, how you spend your time, where your family lives, and where you keep the possessions that matter most to you.
          </p>
          <div className="bg-white border-2 border-indigo-200 rounded-xl p-6">
            <h3 className="font-bold text-slate-900 text-lg mb-2">Steps that support a Florida domicile</h3>
            <ul className="space-y-2 text-slate-700">
              <li>• Get a Florida driver&apos;s license and register your vehicles in Florida</li>
              <li>• Register to vote in Florida and update your address with banks, employers and the IRS</li>
              <li>• Apply for the homestead exemption if you buy a primary home</li>
              <li>• Consider filing a Declaration of Domicile with your county clerk</li>
              <li>• Keep a calendar or records showing where you spend each day</li>
              <li>• Move the things that matter most to you, not just your mail</li>
            </ul>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            In the year you move, expect to file a part-year resident return in your old state for the months before the
            move. Our <a href="/blog/mid-year-move-part-year-resident-tax-guide-2026/" className="text-indigo-600 font-semibold hover:underline">part-year resident tax guide</a> walks
            through how that works. For a high-income move, a tax professional familiar with residency audits is worth
            consulting.
          </p>
        </section>

        <section id="remote" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Remote workers and retirees</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Remote workers for a New York employer:</strong> moving does not automatically end New York tax on your wages. If your assigned office is in New York, the state counts days you telecommute as days worked in New York unless your employer has set up a bona fide office at your location. See <a href="/blog/remote-work-taxes-reciprocity-convenience-rule/" className="text-indigo-600 font-semibold hover:underline">remote work taxes and the convenience rule</a> before you count the savings.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Remote workers for a New Jersey employer:</strong> New Jersey&apos;s version applies to residents of states that have a similar rule of their own. Its examples are Delaware, Nebraska and New York, and Florida, which has no income tax on wages, is not among them.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Retirees:</strong> Florida does not tax retirement account withdrawals, pensions, Social Security or investment income. Federal tax on them does not change when you move.
          </p>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">How many days do I need to spend in Florida?</h3>
              <p className="text-lg text-slate-700">Florida doesn&apos;t set the test that matters; your old state does. New York can tax you as a resident if you keep a permanent place of abode there and spend 184 days or more in the state, and any part of a day counts. Apart from that, you must have moved your permanent home.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Can I keep my New York apartment?</h3>
              <p className="text-lg text-slate-700">You can, but it leaves the 184-day test hanging over you and weakens the case that Florida is your permanent home. Keep a record of where you are each day.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Is Florida cheaper overall?</h3>
              <p className="text-lg text-slate-700">Compared with the New York metro, Tampa, Orlando and Jacksonville have lower price levels and Miami is about the same. Compared with much of upstate New York, Florida metros are not cheaper.</p>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            This article is educational and is not individualized tax or legal advice.
          </p>
        </section>

        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• New York State Tax Department, resident and domicile definitions: <a href="https://www.tax.ny.gov/pit/file/pit_definitions.htm" className="text-indigo-600 font-semibold hover:underline">tax.ny.gov</a></li>
            <li>• New York State Tax Department, telecommuting FAQ: <a href="https://www.tax.ny.gov/pit/file/nonresident-faqs.htm" className="text-indigo-600 font-semibold hover:underline">tax.ny.gov</a></li>
            <li>• New York City resident tax rates (Form IT-360.1 instructions): <a href="https://www.tax.ny.gov/pdf/current_forms/it/it360_1i.pdf" className="text-indigo-600 font-semibold hover:underline">it360_1i.pdf</a></li>
            <li>• New Jersey Division of Taxation, Part-Year Residents and Nonresidents (GIT-6): <a href="https://www.nj.gov/treasury/taxation/pdf/pubs/tgi-ee/git6.pdf" className="text-indigo-600 font-semibold hover:underline">git6.pdf</a></li>
            <li>• New Jersey Division of Taxation, convenience rule FAQ: <a href="https://www.nj.gov/treasury/taxation/conveniencerulefaq.shtml" className="text-indigo-600 font-semibold hover:underline">nj.gov</a></li>
            <li>• Miami-Dade Property Appraiser, homestead exemption for 2027: <a href="https://www.miamidadepa.gov/pa/exemption/homestead.page" className="text-indigo-600 font-semibold hover:underline">miamidadepa.gov</a></li>
            <li>• Florida Senate, analysis of the 2026 homestead amendment: <a href="https://www.flsenate.gov/Session/Bill/2026F/2F/Analyses/2026s00002F.ap.PDF" className="text-indigo-600 font-semibold hover:underline">flsenate.gov</a></li>
            <li>• BEA metro-area price parities, 2025, via the St. Louis Fed: <a href="https://fred.stlouisfed.org/release/tables?eid=233895&rid=403" className="text-indigo-600 font-semibold hover:underline">FRED release table</a></li>
            <li>• IRS, 2026 Schedule A instructions (draft), state and local tax limit: <a href="https://www.irs.gov/pub/irs-dft/i1040sca--dft.pdf" className="text-indigo-600 font-semibold hover:underline">Schedule A instructions</a></li>
            <li>• IRS, 2026 tax brackets and standard deduction (Rev. Proc. 2025-32): <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" className="text-indigo-600 font-semibold hover:underline">rp-25-32.pdf</a></li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default MovingToFloridaSunshineTax2025;
