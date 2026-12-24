import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const RemoteWorkTaxesReciprocity2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          Remote, But Taxed Where? Reciprocity, the Convenience Rule, and Double Withholding
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Moving states and keeping your job is one kind of multi-state tax question. This is a different one:
          you never moved, you just started working from home for an employer based in another state — and now
          two states each think they&apos;re owed tax on the same paycheck. In most state pairs that never happens.
          In a few it costs real money: a $95,000 remote job for a New York employer can cost a neighbor anywhere from
          nothing to $4,566 extra a year, depending on the home state.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">See your estimated liability, state by state</h3>
              <p className="text-sm text-slate-600">
                The calculator estimates your annual state tax liability one state at a time — run it for your
                resident state and, separately, for your employer&apos;s state to see which side of a reciprocity
                or convenience-rule question actually has the bigger number before you file anything.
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
          <li><button onClick={() => scrollToSection('two-scenarios')} className="text-indigo-600 hover:underline">1. Two different problems that both get called &quot;remote work taxes&quot;</button></li>
          <li><button onClick={() => scrollToSection('reciprocity')} className="text-indigo-600 hover:underline">2. Reciprocity agreements: the easy case</button></li>
          <li><button onClick={() => scrollToSection('convenience-rule')} className="text-indigo-600 hover:underline">3. The convenience-of-the-employer rule: the hard case</button></li>
          <li><button onClick={() => scrollToSection('example-reciprocity')} className="text-indigo-600 hover:underline">4. Worked example: reciprocity fixes it with one form</button></li>
          <li><button onClick={() => scrollToSection('example-convenience')} className="text-indigo-600 hover:underline">5. Worked example: one New York job, four home states</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">6. FAQ</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="two-scenarios" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Two different problems that both get called &quot;remote work taxes&quot;</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Every state that collects income tax taxes its own residents on all their income, no matter where it
            was earned. That&apos;s not in dispute anywhere. The confusion starts when a second state — the one
            where your employer is based — also claims a piece of the same paycheck. That can happen for two
            very different reasons, and mixing them up is where most of the anxiety about this comes from:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Situation</th>
                  <th className="text-left p-4 font-black text-slate-900">Why the employer&apos;s state gets involved</th>
                  <th className="text-left p-4 font-black text-slate-900">How common a real double-tax risk is</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Reciprocity states</td>
                  <td className="p-4 text-slate-700">Two neighboring states have a formal agreement to tax residents only where they live, regardless of where they work</td>
                  <td className="p-4 text-slate-700">Low — file the right form and only one state withholds</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Convenience-of-the-employer states</td>
                  <td className="p-4 text-slate-700">New York, Delaware and, in part, Nebraska tax nonresidents on wages from an in-state job even for days worked at home, unless working there is the <em>employer&apos;s</em> necessity, not the employee&apos;s choice</td>
                  <td className="p-4 text-slate-700">Real — your resident state also taxes the same income, and the credit for taxes paid elsewhere doesn&apos;t always erase the gap</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Which one applies depends entirely on which two states are involved — not on anything about your job.
            The sections below cover each on its own, because the fix for one does nothing for the other.
          </p>
        </section>

        <section id="reciprocity" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Reciprocity agreements: the easy case</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            A reciprocity agreement is a deal between two states: if you live in one and work in the other, only
            your home state taxes your wages. The work state agrees not to withhold at all, as long as you tell
            your employer it applies. These are the pairs. They don&apos;t chain: Illinois and Indiana both have
            agreements with Kentucky, but not with each other.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">State</th>
                  <th className="text-left p-4 font-black text-slate-900">Has an agreement with</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Pennsylvania</td><td className="p-4 text-slate-700">Indiana, Maryland, New Jersey, Ohio, Virginia, West Virginia</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Kentucky</td><td className="p-4 text-slate-700">Illinois, Indiana, Michigan, Ohio, Virginia, West Virginia, Wisconsin</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Indiana</td><td className="p-4 text-slate-700">Kentucky, Michigan, Ohio, Pennsylvania, Wisconsin</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Michigan</td><td className="p-4 text-slate-700">Illinois, Indiana, Kentucky, Minnesota, Ohio, Wisconsin</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Ohio</td><td className="p-4 text-slate-700">Indiana, Kentucky, Michigan, Pennsylvania, West Virginia</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Virginia</td><td className="p-4 text-slate-700">DC, Kentucky, Maryland, Pennsylvania, West Virginia</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">West Virginia</td><td className="p-4 text-slate-700">Kentucky, Maryland, Ohio, Pennsylvania, Virginia</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Illinois</td><td className="p-4 text-slate-700">Iowa, Kentucky, Michigan, Wisconsin</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Wisconsin</td><td className="p-4 text-slate-700">Illinois, Indiana, Kentucky, Michigan</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Maryland</td><td className="p-4 text-slate-700">DC, Pennsylvania, Virginia, West Virginia</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Minnesota</td><td className="p-4 text-slate-700">Michigan, North Dakota</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">North Dakota</td><td className="p-4 text-slate-700">Minnesota, Montana</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Iowa</td><td className="p-4 text-slate-700">Illinois</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Montana</td><td className="p-4 text-slate-700">North Dakota</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">New Jersey</td><td className="p-4 text-slate-700">Pennsylvania</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-500 text-sm">
            From the Tax Foundation&apos;s list of 30 agreements (last revised February 2024). The District of Columbia
            doesn&apos;t tax any nonresident&apos;s wages, so commuters into DC owe only their home state. Confirm your pair on
            the work state&apos;s revenue site before you rely on it.
          </p>
          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-xl">
            <p className="text-amber-900 font-semibold">
              ⚠️ Reciprocity is never automatic. Your employer will default to withholding for the state your
              office is in unless you file that state&apos;s nonresident exemption certificate — for example, Form
              NJ-165 for a Pennsylvania resident working for a New Jersey employer. Minnesota wants a new
              Form MWR every year, by February 28. Skip the form and the wrong state&apos;s tax is withheld until you
              claim it back on a nonresident return.
            </p>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            New York, California, Massachusetts and Connecticut have no reciprocity agreement with anyone. If your
            employer is based in New York, skip to the next section. Agreements cover state tax on wages only.
            They don&apos;t cover self-employment income or city taxes such as{' '}
            <a href="/blog/local-income-tax-by-city-2026/" className="text-indigo-600 font-semibold hover:underline">Philadelphia&apos;s Wage Tax</a>.
          </p>
        </section>

        <section id="convenience-rule" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The convenience-of-the-employer rule: the hard case</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            A few states treat your home days as if you had worked them at the employer&apos;s office,{' '}
            <em>unless</em> you work from home because the employer needs you to. New York&apos;s version is the one most
            people meet. It was upheld again on July 2, 2026, when a state appeals court ruled against a law professor living
            in Connecticut who had worked from home during the 2020 shutdown (<em>Zelinsky v. Commissioner of Taxation and
            Finance</em>).
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Employer&apos;s state</th>
                  <th className="text-left p-4 font-black text-slate-900">Who it reaches</th>
                  <th className="text-left p-4 font-black text-slate-900">Detail</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">New York</td><td className="p-4 text-slate-700">Any nonresident whose job is based at a New York office</td><td className="p-4 text-slate-700">Home days count as New York days unless the employer&apos;s necessity put you there or your home passes the bona fide employer office test</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Delaware</td><td className="p-4 text-slate-700">Nonresidents with a Delaware employer</td><td className="p-4 text-slate-700">Home-office days are treated as your convenience unless working from home is a requirement of the job</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Nebraska</td><td className="p-4 text-slate-700">Nonresidents who also work more than seven days a year in Nebraska</td><td className="p-4 text-slate-700">At seven days or fewer, home wages aren&apos;t subject to Nebraska withholding. Above seven, they are</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">New Jersey</td><td className="p-4 text-slate-700">Only residents of states with a similar rule; the state names Delaware, Nebraska and New York</td><td className="p-4 text-slate-700">Doesn&apos;t apply to Pennsylvania residents, who are covered by the reciprocal agreement</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Connecticut</td><td className="p-4 text-slate-700">Only residents of states with a similar rule</td><td className="p-4 text-slate-700">A mirror rule, aimed in practice at New York residents</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Two states often listed here need care. <strong>Pennsylvania&apos;s</strong> Department of Revenue says a
            nonresident who teleworks full-time from home in another state for a Pennsylvania employer should treat the pay as
            non-Pennsylvania income, and the employer isn&apos;t required to withhold. <strong>Alabama&apos;s</strong> August 2026
            notice says wages for work done entirely outside Alabama aren&apos;t Alabama-source wages. In both, split
            schedules can be treated differently, so check if you work some days in the state.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            New York&apos;s exception is narrow. Your home office counts as a &quot;bona fide employer office&quot; if it holds
            or sits near specialized facilities the job needs. Failing that, it must meet at least four of six secondary
            factors (the employer requires a home office as a condition of the job, has a business reason for one in that area,
            gives you no office space of its own, and so on) and at least three of ten others. Choosing to work from home
            doesn&apos;t meet it.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            That doesn&apos;t automatically mean double taxation — your resident state generally grants a{' '}
            <strong>credit for taxes paid to another jurisdiction</strong> on the same income, which is the
            mechanism that&apos;s supposed to prevent it. The catch is what that credit is capped at: usually the
            amount your <em>resident</em> state would itself have charged on that income, not a full refund of
            whatever the higher-taxing state took. If the work state&apos;s rate on that income is higher than your
            resident state&apos;s, the difference isn&apos;t returned by either state — that gap is the real cost of
            the convenience rule. The second worked example below puts dollar figures on it.
          </p>
        </section>

        <section id="example-reciprocity" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Worked example: reciprocity fixes it with one form</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            A Pennsylvania resident takes a job with a New Jersey employer, some days in the New Jersey office and some
            at home in PA. Because Pennsylvania and New Jersey have a reciprocity agreement, the fix is a
            single piece of paperwork:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full">
              <tbody>
                <tr className="border-b border-slate-100">
                  <td className="p-4 font-bold text-indigo-600 w-12">1</td>
                  <td className="p-4 text-slate-700">Employee files Form NJ-165 (Employee&apos;s Certificate of Non-Residence in New Jersey) with the employer</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">2</td>
                  <td className="p-4 text-slate-700">Employer stops withholding New Jersey income tax entirely, starting the next pay period</td>
                </tr>
                <tr className="bg-emerald-50">
                  <td className="p-4 font-bold text-emerald-700">3</td>
                  <td className="p-4 text-slate-900 font-semibold">Employer withholds Pennsylvania tax instead — one state, one withholding line, no credit calculation needed at filing</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Without the form, the employer defaults to New Jersey withholding, and the employee has to file a
            nonresident NJ return each year to claim a refund of tax that should never have been withheld in the
            first place — recoverable, but a full return and a wait for money that reciprocity is designed to
            make unnecessary.
          </p>
        </section>

        <section id="example-convenience" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Worked example: one New York job, four home states</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            A single person earns <strong>$95,000</strong> from a New York employer, works from home full-time by choice, and
            never goes to the New York office. New York treats all of it as New York income. After the $8,000 standard
            deduction, the 2026 rates give a New York tax of <strong>$4,566</strong>. What that costs depends on what the home
            state does next:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Home state</th>
                  <th className="text-right p-4 font-black text-slate-900">Home tax before credit</th>
                  <th className="text-right p-4 font-black text-slate-900">Credit for New York tax</th>
                  <th className="text-right p-4 font-black text-slate-900">Total to both states</th>
                  <th className="text-right p-4 font-black text-slate-900">Extra vs. a local employer</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">New Hampshire or Florida</td><td className="p-4 font-mono text-slate-900 text-right">$0</td><td className="p-4 font-mono text-slate-900 text-right">$0</td><td className="p-4 font-mono text-slate-900 text-right">$4,566</td><td className="p-4 font-mono text-red-800 text-right font-bold">$4,566</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Pennsylvania</td><td className="p-4 font-mono text-slate-900 text-right">$2,917</td><td className="p-4 font-mono text-slate-900 text-right">No credit allowed</td><td className="p-4 font-mono text-slate-900 text-right">$7,483</td><td className="p-4 font-mono text-red-800 text-right font-bold">$4,566</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">New Jersey</td><td className="p-4 font-mono text-slate-900 text-right">$3,862</td><td className="p-4 font-mono text-slate-900 text-right">$3,862</td><td className="p-4 font-mono text-slate-900 text-right">$4,566</td><td className="p-4 font-mono text-red-800 text-right font-bold">$704</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-bold text-indigo-600">Connecticut</td><td className="p-4 font-mono text-slate-900 text-right">$4,675</td><td className="p-4 font-mono text-slate-900 text-right">$4,566</td><td className="p-4 font-mono text-slate-900 text-right">$4,675</td><td className="p-4 font-mono text-red-800 text-right font-bold">$0</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-500 text-sm">
            Our calculation with the 2026 rules our salary calculator uses: wages only, standard deduction or personal exemption,
            no dependents, no other income. State payroll contributions are left out.
          </p>
          <ul className="list-disc pl-6 space-y-3 text-lg text-slate-700">
            <li><strong>No income tax at home:</strong> there is nothing to credit against, so the whole New York bill is extra.</li>
            <li><strong>Pennsylvania:</strong> the state treats pay for full-time telework done at home as Pennsylvania income, and says it gives no resident credit on Pennsylvania-source income even if the employer&apos;s state taxes it. This is true double taxation.</li>
            <li><strong>New Jersey:</strong> the credit stops at New Jersey&apos;s own tax on the income, so the $704 difference between the two states&apos; tax stays with you.</li>
            <li><strong>Connecticut:</strong> its own tax is higher than New York&apos;s at this income, so the credit covers all of the New York tax and $109 is left to pay at home. Connecticut has allowed the credit for convenience-rule tax since 2019.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            The order changes with income and filing status, so run your own numbers for both states. If the amounts are large,
            ask a tax professional whether your setup could count as employer necessity before you change how you file.
          </p>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">FAQ: remote work and multi-state taxes</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">How do I know if my employer&apos;s state has a reciprocity agreement with mine?</h3>
              <p className="text-lg text-slate-700">Check your work state&apos;s department of revenue site for a reciprocity or nonresident exemption certificate — if one exists for your resident state, that&apos;s your confirmation, and the certificate itself is the form to file.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Does the convenience rule apply if I go into the office occasionally?</h3>
              <p className="text-lg text-slate-700">Yes. Under New York&apos;s rule, days in the New York office are New York days, and your home days are treated as New York days too unless they pass the necessity test. Nebraska works the other way round: its rule starts only once you have worked more than seven days in the state during the year.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Can my employer just withhold for my home state instead to avoid this?</h3>
              <p className="text-lg text-slate-700">Not where the convenience rule applies. The work state&apos;s claim depends on where the wages are sourced, not on what the employer withholds, so too little withheld just moves the bill to filing time. Where no convenience rule applies and you never work in the employer&apos;s state, home-state withholding is the normal answer.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Is this the same issue as moving to a lower-tax state?</h3>
              <p className="text-lg text-slate-700">No — moving changes which state is your resident state, a permanent change decided by where you actually live. This is about an employer&apos;s state making a separate claim on income earned by a nonresident who never moved at all, which is a sourcing question, not a residency one.</p>
            </div>
          </div>
        </section>
        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• New York Appellate Division, Zelinsky v. Commissioner of Taxation and Finance, CV-25-1156 (July 2, 2026): <a href="https://decisions.courts.state.ny.us/ad3/Decisions/2026/CV-25-1156.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">decisions.courts.state.ny.us</a></li>
            <li>• New York Tax Department, TSB-M-06(5)I, convenience test for telecommuters: <a href="https://www.tax.ny.gov/pdf/memos/income/m06_5i.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">tax.ny.gov</a></li>
            <li>• New York Tax Department, 2026 estimated tax instructions (state rate schedules): <a href="https://www.tax.ny.gov/pdf/2026/inc/it2105i_2026.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">tax.ny.gov</a></li>
            <li>• Pennsylvania Department of Revenue, telework guidance: <a href="https://www.pa.gov/agencies/revenue/resources/tax-law-policies-bulletins-notices/telework-guidance" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">pa.gov</a></li>
            <li>• New Jersey Division of Taxation, convenience of the employer FAQ: <a href="https://www.nj.gov/treasury/taxation/conveniencerulefaq.shtml" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">nj.gov</a></li>
            <li>• New Jersey Division of Taxation, PA/NJ reciprocal agreement: <a href="https://www.nj.gov/treasury/taxation/njit25.shtml" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">nj.gov</a></li>
            <li>• Connecticut Office of Legislative Research, 2025-R-0067, convenience rule: <a href="https://www.cga.ct.gov/2025/rpt/pdf/2025-R-0067.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">cga.ct.gov</a></li>
            <li>• Nebraska Department of Revenue, 2027 Circular EN: <a href="https://revenue.nebraska.gov/sites/default/files/doc/business/Cir_En_2026/2027cir_en_whole.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">revenue.nebraska.gov</a></li>
            <li>• Delaware Division of Revenue, Schedule W (2025): <a href="https://revenuefiles.delaware.gov/2025/PITForms_Instructions/PIT-SCW_2025-01_PaperInteractiveIPM.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">revenuefiles.delaware.gov</a></li>
            <li>• Alabama Department of Revenue, withholding notice for nonresident employees (August 25, 2026): <a href="https://www.revenue.alabama.gov/notice-alabama-income-tax-withholding-guidance-for-nonresident-employees/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">revenue.alabama.gov</a></li>
            <li>• Minnesota Department of Revenue, reciprocity: <a href="https://www.revenue.state.mn.us/reciprocity-employee-withholding" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">revenue.state.mn.us</a></li>
            <li>• Tax Foundation, state reciprocity agreements: <a href="https://taxfoundation.org/research/all/state/state-reciprocity-agreements/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">taxfoundation.org</a></li>
            <li>• New Jersey Division of Taxation, NJ-1040 instructions (credit for tax paid to other jurisdictions): <a href="https://www.nj.gov/treasury/taxation/pdf/current/1040i.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">nj.gov</a></li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default RemoteWorkTaxesReciprocity2026;
