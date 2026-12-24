import React from 'react';
import Link from 'next/link';
import { toolPath } from '../../lib/paths';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const LocalIncomeTaxByCity2026: React.FC<BlogProps> = ({ onNavigate }) => {

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-24">
      <header className="space-y-6">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span>📅 Updated December 2026</span>
          <span>•</span>
          <span>⏱️ 11 min read</span>
          <span>•</span>
          <span>🏙️ Salary & Taxes</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          The Local Tax Your Paycheck Calculator Might Be Missing
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Some cities, counties and school districts add their own income tax to your paycheck. Our salary calculator
          covers federal tax, state tax and state payroll contributions, but not these local taxes. If you live or work in
          one of the places below, your take-home pay is lower than it shows. Here are the 2026 rates, who owes them,
          and how to subtract the right amount.
        </p>

        <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-6">
          <p className="text-amber-900 font-semibold">
            ⚠️ Our salary calculator has no local-tax field. It uses the 2026 federal and state rules for your filing
            status, so its figure is a sound starting point, but in the places below you need to take the local tax off
            yourself.
          </p>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Get your federal + state number first</h3>
              <p className="text-sm text-slate-600">
                Run your salary through the estimator for the federal and state baseline, then come back here to
                layer on the local piece if you&apos;re in one of these cities or counties.
              </p>
            </div>
            <Link href={toolPath(ToolType.SALARY_CALC)}
             
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap text-center"
            >
              Use the Salary Calculator →
            </Link>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><a href="#who-charges-it" className="block text-left text-indigo-600 hover:underline">1. Who actually charges a local income tax</a></li>
          <li><a href="#nyc-yonkers" className="block text-left text-indigo-600 hover:underline">2. New York: NYC and Yonkers, worked example</a></li>
          <li><a href="#philadelphia" className="block text-left text-indigo-600 hover:underline">3. Philadelphia's Wage Tax, including days worked from home</a></li>
          <li><a href="#ohio" className="block text-left text-indigo-600 hover:underline">4. Ohio's three-system mess: RITA, CCA, and self-administered cities</a></li>
          <li><a href="#denver-kentucky" className="block text-left text-indigo-600 hover:underline">5. Denver's flat fee and Kentucky's occupational tax</a></li>
          <li><a href="#how-to-adjust" className="block text-left text-indigo-600 hover:underline">6. How to adjust the calculator's output by hand</a></li>
          <li><a href="#faq" className="block text-left text-indigo-600 hover:underline">7. FAQ</a></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="who-charges-it" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Who actually charges a local income tax</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            In most states no city or county taxes wages. In Maryland and Indiana everyone pays a local tax, and in Ohio,
            Pennsylvania and Kentucky most workers do. Elsewhere it is a handful of cities:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto"><table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Where</th>
                  <th className="text-left p-4 font-black text-slate-900">What it's called</th>
                  <th className="text-left p-4 font-black text-slate-900">Roughly how much</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">New York City (residents)</td><td className="p-4 text-slate-700">NYC personal income tax</td><td className="p-4 font-mono text-slate-900">3.078% to 3.876%, graduated</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Yonkers, NY (residents)</td><td className="p-4 text-slate-700">Resident surcharge</td><td className="p-4 font-mono text-slate-900">16.75% of New York State tax</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Yonkers, NY (nonresident workers)</td><td className="p-4 text-slate-700">Nonresident earnings tax</td><td className="p-4 font-mono text-slate-900">0.5% of Yonkers wages</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Philadelphia (residents / nonresidents who work there)</td><td className="p-4 text-slate-700">Wage Tax</td><td className="p-4 font-mono text-slate-900">3.735% / 3.425% since July 1, 2026</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Rest of Pennsylvania</td><td className="p-4 text-slate-700">Earned income tax (Act 32)</td><td className="p-4 font-mono text-slate-900">Set by municipality and school district</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Maryland, every county and Baltimore City</td><td className="p-4 text-slate-700">Local income tax</td><td className="p-4 font-mono text-slate-900">2.25% to 3.30%; Baltimore City 3.20%</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Indiana, all 92 counties</td><td className="p-4 text-slate-700">County income tax</td><td className="p-4 font-mono text-slate-900">0.5% to 3.0% from January 1, 2027; Marion 2.02%</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Ohio cities and villages</td><td className="p-4 text-slate-700">Municipal income tax</td><td className="p-4 font-mono text-slate-900">Columbus 2.5%, Cleveland 2.5%, Cincinnati 1.8%</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Kentucky, 87 of 120 counties plus many cities</td><td className="p-4 text-slate-700">Occupational license fee</td><td className="p-4 font-mono text-slate-900">0.5% to 2.5% at county level</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Detroit (residents / nonresidents)</td><td className="p-4 text-slate-700">City income tax</td><td className="p-4 font-mono text-slate-900">2.4% / 1.2%; 23 other Michigan cities tax too</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Kansas City and St. Louis, MO</td><td className="p-4 text-slate-700">Earnings tax</td><td className="p-4 font-mono text-slate-900">1%</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Denver, CO (earning $500+ a month there)</td><td className="p-4 text-slate-700">Occupational Privilege Tax</td><td className="p-4 font-mono text-slate-900">$5.75 a month</td></tr>
              </tbody>
            </table></div>
          </div>
          <p className="text-slate-500 text-sm">
            Not a complete list. Wilmington, Delaware taxes earned income, some Alabama cities charge occupational taxes, and
            the Portland, Oregon area adds two income taxes that start at $125,000 of taxable income for a single filer
            (that threshold is indexed for the Metro tax from 2026). Check your city or county finance department if you
            aren&apos;t sure.
          </p>
        </section>

        <section id="nyc-yonkers" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">New York: NYC and Yonkers, worked example</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            New York City's own resident income tax is graduated, separate from the state tax QuantCurb's calculator
            already models, and it stacks on top of it. For a single filer, the 2026 city bracket schedule is:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto"><table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">NYC taxable income (single)</th>
                  <th className="text-left p-4 font-black text-slate-900">Rate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">$0 – $12,000</td><td className="p-4 text-slate-700">3.078%</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">$12,000 – $25,000</td><td className="p-4 text-slate-700">3.762%</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">$25,000 – $50,000</td><td className="p-4 text-slate-700">3.819%</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Over $50,000</td><td className="p-4 font-bold text-indigo-600">3.876%</td></tr>
              </tbody>
            </table></div>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Take a single NYC resident with <strong>$85,000</strong> of city taxable income (simplifying by using the
            same taxable-income figure the calculator already produces for state tax, rather than re-deriving NYC's
            own adjustments). Running that through the bracket table above — the same slice-by-slice method a
            federal or state bracket uses — comes to:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto"><table className="w-full">
              <tbody>
                <tr className="border-b border-slate-100"><td className="p-4 text-slate-700">3.078% × $12,000</td><td className="p-4 font-mono text-slate-900 text-right">$369.36</td></tr>
                <tr className="border-b border-slate-100"><td className="p-4 text-slate-700">3.762% × $13,000</td><td className="p-4 font-mono text-slate-900 text-right">$489.06</td></tr>
                <tr className="border-b border-slate-100"><td className="p-4 text-slate-700">3.819% × $25,000</td><td className="p-4 font-mono text-slate-900 text-right">$954.75</td></tr>
                <tr className="border-b border-slate-100"><td className="p-4 text-slate-700">3.876% × $35,000</td><td className="p-4 font-mono text-slate-900 text-right">$1,356.60</td></tr>
                <tr className="bg-indigo-50"><td className="p-4 font-bold text-slate-900">Total NYC tax for the year</td><td className="p-4 font-mono font-bold text-slate-900 text-right">≈ $3,170</td></tr>
              </tbody>
            </table></div>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            That&apos;s about <strong>$264 a month</strong> — an effective NYC rate of roughly 3.73% on the $85,000 —
            that a federal-plus-state-only calculator has no way of showing, because it isn&apos;t federal or state
            tax at all. Commuters who live outside the five boroughs and work in NYC do <strong>not</strong> owe this
            tax; it applies to residents only. Philadelphia, in the next section, taxes both.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Yonkers residents face a different structure entirely: rather than its own bracket table, Yonkers charges
            a <strong>16.75% surcharge on whatever New York State tax you already owe</strong> — so it scales with
            your state tax bill, not your income directly. Nonresidents who merely work in Yonkers pay a much
            smaller, flat <strong>0.5% nonresident earnings tax</strong> on wages earned there (Form Y-203) instead
            of the resident surcharge. A small exclusion applies below $30,000 of pay.
          </p>
        </section>

        <section id="philadelphia" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Philadelphia's Wage Tax — residents owe it everywhere, nonresidents owe it where they work</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Philadelphia's Wage Tax is a flat percentage of wages, but the two rates below apply on <strong>different
            tests</strong>, not the same one. <strong>Residents owe the resident rate on all their wages no matter
            where they physically work</strong> — a Philadelphia resident who commutes to a New Jersey office, or
            works fully remote for an out-of-state employer, still owes the full resident rate. <strong>Nonresidents
            owe the lower rate on work done in the city</strong>, and home days can count too. The city applies a
            &quot;requirement of employment&quot; test: a day at home outside the city is free of the tax only if your
            employer <em>requires</em> you to work there. If you may work from home when you like, the city still taxes
            those days. If tax was withheld for days your employer required you to be elsewhere, you can claim it back after
            year-end with a refund petition and a letter from your employer. Rates change each July 1:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto"><table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Filer</th>
                  <th className="text-left p-4 font-black text-slate-900">Jan 1 – Jun 30, 2026</th>
                  <th className="text-left p-4 font-black text-slate-900">Jul 1, 2026 – Jun 30, 2027</th>
                  <th className="text-left p-4 font-black text-slate-900">From Jul 1, 2027</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Resident (all wages, any work location)</td><td className="p-4 font-mono text-slate-900">3.74%</td><td className="p-4 font-mono text-slate-900">3.735%</td><td className="p-4 font-mono text-slate-900">3.73%</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Nonresident (work in the city, plus home days by choice)</td><td className="p-4 font-mono text-slate-900">3.43%</td><td className="p-4 font-mono text-slate-900">3.425%</td><td className="p-4 font-mono text-slate-900">3.42%</td></tr>
              </tbody>
            </table></div>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            On a <strong>$60,000</strong> salary paid evenly through 2026, a Philadelphia <strong>resident</strong> owes
            about <strong>$2,243</strong> in Wage Tax and a <strong>nonresident</strong> who works in the city all year about{' '}
            <strong>$2,057</strong>. For the resident that is more than Pennsylvania&apos;s own 3.07% tax on the same pay
            ($1,842). A New Jersey resident working in Philadelphia owes the Wage Tax even though the{' '}
            <a href="/blog/remote-work-taxes-reciprocity-convenience-rule/" className="text-indigo-600 font-semibold hover:underline">reciprocal agreement</a>{' '}
            removes Pennsylvania&apos;s state tax.
          </p>
          <h3 className="text-2xl font-black text-slate-900">Elsewhere in Pennsylvania</h3>
          <p className="text-lg text-slate-700 leading-relaxed">
            Outside Philadelphia, your employer withholds the higher of two rates: the resident rate where you live or the
            nonresident rate where you work. The state&apos;s &quot;Withholding Rates by Address&quot; lookup (linked in
            Sources) gives both.
          </p>
        </section>

        <section id="ohio" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Ohio's three-system mess: RITA, CCA, and self-administered cities</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Ohio doesn&apos;t run one statewide local-tax system — each municipality with an income tax picks how it
            gets collected, and the three arrangements behave differently enough that "Ohio has RITA tax" is an
            oversimplification: <strong>RITA</strong> (the Regional Income Tax Agency) reported more than 463 member
            municipalities and taxing jurisdictions at the end of 2025; <strong>CCA</strong> (the Central Collection Agency)
            collects for Cleveland and a separate set of communities; and several of Ohio&apos;s largest cities —
            Columbus, Akron and Cincinnati among them — administer their own tax directly rather than using either
            agency. Columbus and Cleveland charge 2.5%, Cincinnati 1.8%.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The withholding mechanics add a second layer on top of just "what's the rate": your employer withholds a{' '}
            <strong>workplace tax</strong> for the municipality where you physically work, regardless of where you
            live. If your home municipality also taxes income, it may separately require a <strong>residence
            tax</strong> filing — but most give a credit for tax already paid to your workplace municipality, and
            that credit rate is set by each city's own ordinance. Columbus and Cleveland credit 100% of tax paid
            elsewhere, up to their own 2.5%. Other towns credit less or nothing. Two
            people living in the same Ohio suburb but working in different cities can end up with genuinely different
            total local tax bills once their home city's specific credit rule is applied. There's no way to give one
            number here that's right for every combination — check your specific work and home municipalities (RITA,
            CCA, or the city's own site) rather than assuming a flat rate applies.
          </p>
        </section>

        <section id="denver-kentucky" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Denver's flat-fee OPT, and Kentucky's county-by-county occupational tax</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Denver charges an <strong>Occupational Privilege Tax</strong> that isn&apos;t a percentage at all — it's a
            flat <strong>$5.75 per month</strong> withheld from any employee earning at least $500 in a calendar month
            for work performed in the city, plus a separate $4/month paid by the employer (not deducted from your
            pay). At $69/year, it barely moves the needle on take-home pay, but it's still an omission if a
            calculator claims to show your exact Denver paycheck. Two smaller cities
            nearby have their own: <strong>Glendale</strong> takes $5 a month from anyone earning more than $750 there in the
            month, and <strong>Greenwood Village</strong> takes $2 from $250. <strong>Aurora ended its version on
            January 1, 2025</strong>, so ignore guides that still list it.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Kentucky runs local tax entirely differently again: there's no state involvement at all — each county
            sets its own <strong>occupational license fee</strong> on payroll earned within it, and 87 of Kentucky&apos;s
            120 counties currently levy one, at rates from 0.5% to 2.5% (median around 1%). Cities can layer their
            own fee on top of the county's, and — like Ohio's workplace/residence split above — the combined rate
            often depends on residency, not just location. Louisville/Jefferson County is a good example: the
            commonly-quoted <strong>2.2%</strong> rate (a 1.25% city/county operations fee, a 0.75% school board
            levy, and a 0.20% transit fee) applies to <strong>residents</strong>; the school board component is
            resident-only, so someone who works in Louisville Metro but lives elsewhere pays just{' '}
            <strong>1.45%</strong>. Lexington-Fayette charges residents and nonresidents who work there the same{' '}
            <strong>2.25%</strong>. This is separate from — and stacks on top of —
            Kentucky's own state income tax, a flat 3.5% for 2026, down from 4.0% in 2025.
          </p>
          <h3 className="text-2xl font-black text-slate-900">Maryland and Indiana: everyone pays</h3>
          <p className="text-lg text-slate-700 leading-relaxed">
            Maryland collects its county tax with the state tax, based on where you live. For 2026 most large counties,
            Montgomery, Prince George&apos;s, Howard, Baltimore County and Baltimore City among them, charge 3.20%, Worcester
            is lowest at 2.25%, and Dorchester and Kent are highest at 3.30%. Indiana uses the county where you lived on
            January 1, so moving mid-year doesn&apos;t change your county tax until the next year. On $60,000 of taxable income
            a Baltimore City resident owes $1,920 and a Marion County (Indianapolis) resident $1,212.
          </p>
        </section>

        <section id="how-to-adjust" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How to adjust the calculator's output by hand</h2>
          <p className="text-lg text-slate-700 leading-relaxed">Three steps:</p>
          <div className="space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-slate-900 mb-1">1. Run your federal + state number as normal</h3>
              <p className="text-slate-700">Pick your state and filing status. The result already includes FICA and state payroll contributions such as disability insurance.</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-slate-900 mb-1">2. Compute the local tax separately, using your specific jurisdiction's rule</h3>
              <p className="text-slate-700">A graduated bracket (NYC), a surcharge on state tax owed (Yonkers residents), a flat percentage that depends on where you live, where you work, or both (Philadelphia, Ohio, Maryland, Indiana, Kentucky), or a flat dollar fee (Denver) — match the method and the residency rule to the place, not a generic percentage.</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-slate-900 mb-1">3. Subtract the local amount from the calculator's take-home figure</h3>
              <p className="text-slate-700">The calculator's net pay minus your local tax (converted to the same pay period) is your estimate of real take-home pay.</p>
            </div>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Example: the calculator shows a single Philadelphia resident&apos;s pay on $60,000 before city tax. Take off
            $2,243 a year, or about $86 from each biweekly check, and you have the figure that reaches the bank.
          </p>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">FAQ: local income tax and paycheck calculators</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">Does every big city have a local income tax?</h3>
              <p className="text-lg text-slate-700">No — most large US cities, including Los Angeles, Chicago, Houston, Phoenix and Miami, have no city-level income tax at all. Among the big ones that do are New York, Philadelphia, Columbus, Detroit, Indianapolis, Baltimore, Kansas City, St. Louis, Louisville and Cleveland.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Why doesn't QuantCurb's calculator add this in?</h3>
              <p className="text-lg text-slate-700">Because the answer depends on two addresses, home and work, and on each town&apos;s own credit rule, while the calculator only asks for a state. A guess would be wrong for more people than it helped.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">If I work remotely for a company based in one of these cities but never set foot there, do I owe the local tax?</h3>
              <p className="text-lg text-slate-700">Taxes on residents (New York City, the Yonkers surcharge, Maryland and Indiana counties, a Philadelphia or Kansas City resident&apos;s tax) follow your home address, so your employer&apos;s location makes no difference. Taxes on nonresidents mostly follow where the work is done, so days at home outside the city are usually not taxed. Philadelphia is the exception to watch: it taxes a nonresident&apos;s home days if working from home was a choice, not a requirement.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Is my employer already withholding this correctly?</h3>
              <p className="text-lg text-slate-700">Check the stub. Look for a line with the city, county or a code such as LST, EIT, OLF or OPT. The usual reasons for a missing or wrong amount are an old home address, a changed work site, or an employer with no office in your state. In those cases the tax is still yours to pay, often through quarterly estimates or a city return.</p>
            </div>
          </div>
        </section>
        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• New York Tax Department, 2026 estimated tax instructions (NYC schedules, Yonkers 16.75%): <a href="https://www.tax.ny.gov/pdf/2026/inc/it2105i_2026.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">tax.ny.gov</a></li>
            <li>• New York Tax Department, Yonkers withholding tables, revised 1/26: <a href="https://www.tax.ny.gov/pdf/publications/withholding/nys50_t_y.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">tax.ny.gov</a></li>
            <li>• City of Philadelphia, tax rate history: <a href="https://www.phila.gov/departments/department-of-revenue/forms-documents/regulations-rulings/tax-rate-history/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">phila.gov</a></li>
            <li>• City of Philadelphia, Wage Tax guidance for nonresident employees: <a href="https://www.phila.gov/media/20231024112123/UPDATED-Wage-Tax-policy-guidance-for-non-resident-employees.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">phila.gov</a></li>
            <li>• Pennsylvania DCED, local withholding rules and address lookup: <a href="https://dced.pa.gov/?p=1637" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">dced.pa.gov</a></li>
            <li>• Comptroller of Maryland, 2026 state and local withholding rates: <a href="https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">marylandcomptroller.gov</a></li>
            <li>• Indiana Department of Revenue, Departmental Notice 1, county rates from January 1, 2027: <a href="https://www.in.gov/dor/files/dn01.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">in.gov/dor</a></li>
            <li>• Columbus City Auditor, income tax information: <a href="https://www.columbus.gov/Government/City-Auditor/Income-Tax-Division/General-Income-Tax-Information" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">columbus.gov</a></li>
            <li>• City of Cincinnati, income taxes: <a href="https://www.cincinnati-oh.gov/finance/income-taxes/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">cincinnati-oh.gov</a></li>
            <li>• Central Collection Agency, tax rates (Cleveland): <a href="https://ccaohio.gov/tax-rates" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">ccaohio.gov</a></li>
            <li>• Kentucky Association of Counties, 2026 occupational tax brief: <a href="https://kaco.org/media/7051/2026-databrief-occupationaltaxes.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">kaco.org</a></li>
            <li>• Louisville Metro Revenue Commission, resident and nonresident rates: <a href="https://louisvilleky.gov/sites/default/files/2024-12/ol-3d_instructions_2025.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">louisvilleky.gov</a></li>
            <li>• City of Denver, Business Tax FAQ (Occupational Privilege Tax): <a href="https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Department-of-Finance/Our-Divisions/Treasury/Business-Tax-Information/Business-Tax-FAQ" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">denvergov.org</a></li>
            <li>• City of Glendale, Occupational Privilege Tax: <a href="https://glendale.co.us/355/Occupational-Privilege-Tax" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">glendale.co.us</a></li>
            <li>• City of Greenwood Village, Occupational Privilege Tax: <a href="https://www.greenwoodvillage.com/1220/Occupational-Privilege-Tax-OPT" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">greenwoodvillage.com</a></li>
            <li>• Michigan Treasury, 2026 City of Detroit withholding guide: <a href="https://www.michigan.gov/taxes/-/media/Project/Websites/taxes/Forms/City-Withholding/TY2026/5469_ty2026.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">michigan.gov</a></li>
            <li>• City of Kansas City, earnings tax: <a href="https://www.kcmo.gov/city-hall/departments/finance/earnings-tax" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">kcmo.gov</a></li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default LocalIncomeTaxByCity2026;
