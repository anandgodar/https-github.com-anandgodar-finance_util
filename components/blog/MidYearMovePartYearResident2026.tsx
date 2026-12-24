import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const MidYearMovePartYearResident2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>⏱️ 11 min read</span>
          <span>•</span>
          <span>💸 Salary & Taxes</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Moved Mid-Year? How Two States Split Your Tax
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Move from one income-tax state to another mid-year and you usually file a part-year return in each. Some
          states, California and New York among them, set your tax rate from your <em>whole year&apos;s</em> income and
          then tax only the part you earned as a resident. Others, like New Jersey, look only at what you earned while you
          lived there. In the California example below, that difference is worth about $1,692 on a $90,000 paycheck.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Estimate each state's liability separately first</h3>
              <p className="text-sm text-slate-600">
                For a state that uses the whole-year method, run the calculator on your full year&apos;s income with
                that state selected, then take the share you earned there. For a state like New Jersey, run it on the
                income you earned while living there.
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.SALARY_CALC)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Salary Tax Calculator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('not-the-same')} className="text-indigo-600 hover:underline">1. Why this isn&apos;t the reciprocity or remote-work question</button></li>
          <li><button onClick={() => scrollToSection('two-methods')} className="text-indigo-600 hover:underline">2. The rate-setting mechanic that catches people off guard</button></li>
          <li><button onClick={() => scrollToSection('worked-example')} className="text-indigo-600 hover:underline">3. Worked example: what the same $90,000 actually owes</button></li>
          <li><button onClick={() => scrollToSection('checklist')} className="text-indigo-600 hover:underline">4. The first-paycheck-after-a-move checklist</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">5. FAQ</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="not-the-same" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Why this isn&apos;t the reciprocity or remote-work question</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            It&apos;s easy to lump every multi-state paycheck question together, but a literal move changes which
            question you&apos;re actually asking:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Situation</th>
                  <th className="text-left p-4 font-black text-slate-900">What&apos;s actually being decided</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Remote for an out-of-state employer, never moved</td>
                  <td className="p-4 text-slate-700">Sourcing: does the employer&apos;s state get to tax income earned entirely from your home state? (Reciprocity and the convenience-of-the-employer rule.)</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Comparing two states before a possible move</td>
                  <td className="p-4 text-slate-700">Cost of living and full-year tax exposure if you lived in state A vs. state B all year — a planning comparison, not a mid-year filing mechanic.</td>
                </tr>
                <tr className="border-t border-slate-100 bg-indigo-50">
                  <td className="p-4 font-bold text-indigo-600">Actually relocated partway through the year</td>
                  <td className="p-4 text-slate-900 font-semibold">Residency: you were a resident of state A for part of the year and state B for the rest, and each state's own part-year mechanics decide how much of your total income it gets to tax, and at what rate.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            That third row is this piece. If you also keep working remotely for an out-of-state employer after the
            move — say, your old employer, once you&apos;ve relocated — the top row&apos;s sourcing questions can
            still apply on top of the part-year mechanics below, for the wages earned during whichever period you&apos;re
            a nonresident. The two checks are independent, not mutually exclusive.
          </p>
        </section>

        <section id="two-methods" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The rate-setting mechanic that catches people off guard</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            States with an income tax generally tax everything you earned while you lived there, plus anything you
            earned from work inside the state before or after. What differs is <em>which tax rate</em> applies. We
            checked three states&apos; own instructions:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">State</th>
                  <th className="text-left p-4 font-black text-slate-900">How the rate is actually set</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">California</td>
                  <td className="p-4 text-slate-700"><strong>Whole year sets the rate.</strong> Form 540NR works out the tax on your <em>entire year&apos;s income from everywhere</em>, as if you had been a full-year resident. That tax divided by total taxable income is your effective rate, and it is applied to your California taxable income.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">New York</td>
                  <td className="p-4 text-slate-700"><strong>Whole year sets the rate.</strong> Form IT-203 starts with a base tax worked out as if you had been a full-year resident, then keeps only the share of it that matches your New York income.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">New Jersey</td>
                  <td className="p-4 text-slate-700"><strong>Only resident income counts.</strong> A part-year Form NJ-1040 reports only income received while you lived in New Jersey, and the brackets apply to that amount. The price is that exemptions, deductions and credits are cut to the share of the year you lived there. If you also had New Jersey wages while living elsewhere, that part goes on an NJ-1040NR.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-xl">
            <p className="text-amber-900 font-semibold">
              ⚠️ Under the whole-year method, a raise or a new, higher-paying job that came with the move can
              push the tax rate on your new state&apos;s income higher than the same dollar amount would face if it
              were your only income for the year. This isn&apos;t a penalty for moving — it&apos;s the same logic
              graduated brackets use for anyone: your marginal rate is set by your total income, and a part-year
              resident&apos;s total income for that state&apos;s bracket test still means your total income for the
              full year, not just the months you lived there.
            </p>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Don&apos;t assume every state works this way, and don&apos;t assume none do — check the part-year
            resident instructions for each state&apos;s own return (usually a form named something like
            &quot;Nonresident and Part-Year Resident,&quot; e.g. Form 540NR or IT-203) rather than guessing from
            the examples above.
          </p>
        </section>

        <section id="worked-example" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Worked example: what the same $90,000 actually owes</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            A single filer earns <strong>$60,000</strong> in a flat-tax state for the first half of the year, then
            moves to California and earns <strong>$90,000</strong> there in the second half. Total income for the year:{' '}
            <strong>$150,000</strong>. With the Franchise Tax Board&apos;s 2026 rate schedule and $5,900 standard deduction,
            here is what California charges on the $90,000:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full">
              <tbody>
                <tr className="border-b border-slate-100">
                  <td className="p-4 font-bold text-indigo-600 w-12">1</td>
                  <td className="p-4 text-slate-700">Tax on the full $150,000 as if a full-year resident ($144,100 after the standard deduction)</td>
                  <td className="p-4 font-mono text-slate-900 text-right">$9,719</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">2</td>
                  <td className="p-4 text-slate-700">Ratio: California-source income ÷ total income ($90,000 ÷ $150,000)</td>
                  <td className="p-4 font-mono text-slate-900 text-right">60%</td>
                </tr>
                <tr className="border-b border-slate-100 bg-indigo-50">
                  <td className="p-4 font-bold text-indigo-600">3</td>
                  <td className="p-4 text-slate-700 font-semibold">Actual California tax owed (line 1 × line 2) — this is what the part-year return produces</td>
                  <td className="p-4 font-mono text-slate-900 text-right font-bold">$5,831</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">4</td>
                  <td className="p-4 text-slate-700">What $90,000 would owe if it were the year&apos;s only income</td>
                  <td className="p-4 font-mono text-slate-900 text-right">$4,139</td>
                </tr>
                <tr className="bg-red-50">
                  <td className="p-4 font-bold text-red-700">5</td>
                  <td className="p-4 text-slate-900 font-semibold">Gap between the actual bill and the isolated-income assumption (line 3 − line 4)</td>
                  <td className="p-4 font-mono text-red-800 text-right font-bold">$1,692</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            That $1,692 isn&apos;t double taxation. It comes from the $60,000 earned before the move pushing more of the total
            into the 9.3% bracket, and California then using that average rate, 6.74%, on its share. Figures are before the
            $158 personal exemption credit, which is prorated too, and leave out the 1.3% SDI contribution.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            It isn&apos;t automatically an April bill either. Payroll withholds as if each check repeated all year. A $90,000
            half-year is a $180,000 annual pace, so in this example the California employer may well withhold more than the
            $5,831 owed and the return may give some back. The risk is larger the other way round: a high-paying first half
            followed by a lower-paid job in a whole-year state, where the new employer withholds at a rate that is too low.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            In the old flat-tax state the second-half income can&apos;t push the rate up, because there is only one rate.
            Check whether its deduction or exemption is prorated for a part-year resident.
          </p>
        </section>

        <section id="checklist" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The first-paycheck-after-a-move checklist</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The bracket mechanic above only shows up at filing. What actually goes wrong week-to-week is
            withholding — payroll systems don&apos;t always catch a mid-year address change cleanly:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full">
              <tbody>
                <tr className="border-b border-slate-100">
                  <td className="p-4 font-bold text-indigo-600 w-12">1</td>
                  <td className="p-4 text-slate-700">Pin down the actual move date — the day you established a permanent home in the new state, not the day you started the new job or updated your mailing address. Most states use this date, not an employment date, to split the year.</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">2</td>
                  <td className="p-4 text-slate-700">Update your state withholding form with your employer the same week — this is a separate form from your federal W-4, and payroll won&apos;t backfill it retroactively if you wait.</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">3</td>
                  <td className="p-4 text-slate-700">Check your first one or two post-move paychecks specifically for the state code — a same-day cutover on paper doesn&apos;t always take effect in payroll until the next full cycle, and a paycheck still coded to the old state after the new-state form was submitted is worth flagging immediately, not at filing.</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">4</td>
                  <td className="p-4 text-slate-700">Confirm old-state withholding actually stopped, not just that new-state withholding started — a lagging payroll system can briefly withhold for both, which is recoverable at filing but is an interest-free loan to two states instead of your paycheck.</td>
                </tr>
                <tr className="bg-emerald-50">
                  <td className="p-4 font-bold text-emerald-700">5</td>
                  <td className="p-4 text-slate-900 font-semibold">If you have any 1099 or self-employment income for the year, re-check your estimated tax payments. States don&apos;t pass payments to each other, so money sent to the old state after the move has to be claimed back there. The last 2026 federal payment is due January 15, 2027; check each state&apos;s own date.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">FAQ: moving states mid-year</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">Do I have to file a part-year return in both states?</h3>
              <p className="text-lg text-slate-700">If both states have an income tax, generally yes — each one taxes you as a resident for its portion of the year, using that state&apos;s own part-year resident form. Check the filing threshold, and read how it is measured. New Jersey, for example, uses your income from everywhere for the whole year ($10,000 for a single filer, $20,000 for a joint return), so a short stay with little New Jersey income can still mean a return.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Is this the same as the reciprocity or convenience-of-the-employer situation?</h3>
              <p className="text-lg text-slate-700">Not the same question, but they can stack. Reciprocity and the convenience rule are about sourcing — whether an employer&apos;s state can tax income earned for it — and that question doesn&apos;t disappear just because you moved. Keep working remotely for your old-state employer after relocating, and that employer&apos;s state can still apply its own sourcing rules (including a convenience-of-the-employer test) to the wages you earn during your new, nonresident period there — on top of, not instead of, the part-year mechanics this piece covers. Treat the two as separate checks to run, not alternatives.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Does moving to a no-income-tax state mid-year at least cut my tax bill for those months?</h3>
              <p className="text-lg text-slate-700">Generally yes for the months after the move — a no-income-tax state doesn&apos;t tax the income you earn while you live there. It doesn&apos;t erase what your former state is owed for the months you lived there before moving, and if your former state uses the full-year-rate method, income earned after the move (even from a no-tax state) can still raise the rate on what you owed before you left. California and New York both work that way.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">How do I find out which method my specific states use?</h3>
              <p className="text-lg text-slate-700">Open the instructions for the state&apos;s part-year or nonresident return on its revenue department site and find the tax computation. If it tells you to work out tax &quot;as if you were a full-year resident&quot; and then multiply by a percentage, your whole year sets the rate.</p>
            </div>
          </div>
        </section>
        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• California FTB, 2026 tax rate schedules: <a href="https://www.ftb.ca.gov/forms/2026/2026-540-tax-rate-schedules.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">ftb.ca.gov</a></li>
            <li>• California FTB, Tax News October 2026 (2026 standard deduction and exemption credit): <a href="https://www.ftb.ca.gov/about-ftb/newsroom/tax-news/2026/10.html" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">ftb.ca.gov</a></li>
            <li>• California FTB Publication 1100, individuals who change residency: <a href="https://www.ftb.ca.gov/forms/misc/1100.html" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">ftb.ca.gov</a></li>
            <li>• New York Tax Department, instructions for Form IT-203: <a href="https://www.tax.ny.gov/forms/current-forms/it/it203i.htm" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">tax.ny.gov</a></li>
            <li>• New Jersey Division of Taxation, part-year residents: <a href="https://www.nj.gov/treasury/taxation/njit26.shtml" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">nj.gov</a></li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default MidYearMovePartYearResident2026;
