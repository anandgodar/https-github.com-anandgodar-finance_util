import React from 'react';
import Link from 'next/link';
import { ToolType } from '../types';
import { calculatorGroups } from '../lib/site-map';
import { TOOL_METADATA } from '../lib/tool-metadata';
import { toolPath } from '../lib/paths';
import { FEDERAL_2026, FICA_2026 } from '../lib/state-tax-2026/federal';
import { computeFederalTax } from '../lib/paycheck-engine';

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

const startHere: ToolType[] = [
  ToolType.BLOG_TAKE_HOME_PAY,
  ToolType.BLOG_QUARTERLY_TAX,
  ToolType.BLOG_DTI_GUIDE,
  ToolType.BLOG_STUDENT_LOANS,
  ToolType.BLOG_CTC_2025,
  ToolType.BLOG_FIRE_GUIDE
];

/** Home page. Server-friendly: plain links, and an example computed by the paycheck engine itself. */
const Dashboard: React.FC = () => {
  const salary = 70000;
  const fed = computeFederalTax(salary, 'single');
  const ss = salary * FICA_2026.socialSecurity.rate;
  const medicare = salary * FICA_2026.medicare.rate;
  const net = salary - fed.tax - ss - medicare;

  return (
    <div className="space-y-14 pb-10">
      <header className="max-w-3xl space-y-4 pt-4">
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
          Free calculators for US pay, tax, mortgages and retirement
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          Enter your own numbers and see the result, the formula behind it and the IRS, state or lender source it
          relies on. No account is needed, and what you type stays in your browser.
        </p>
      </header>

      {calculatorGroups.map((group) => (
        <section key={group.title} className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-2xl font-black text-slate-900">{group.title}</h2>
            {group.hub && (
              <Link href={toolPath(group.hub)} className="text-sm font-semibold text-indigo-600 hover:underline whitespace-nowrap">
                Which one do I need?
              </Link>
            )}
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {group.items.map((item) => (
              <li key={item.id}>
                <Link
                  href={toolPath(item.id)}
                  className="block h-full bg-white rounded-2xl border border-slate-200 p-5 hover:border-indigo-400 transition-colors"
                >
                  <span className="block font-bold text-slate-900 mb-1">{item.label}</span>
                  <span className="block text-sm text-slate-600 leading-relaxed">{item.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 max-w-4xl space-y-4">
        <h2 className="text-2xl font-black text-slate-900">An example: {usd(salary)} a year, single, no state income tax</h2>
        <p className="text-slate-700 leading-relaxed">
          For 2026 the standard deduction is {usd(fed.standardDeduction)}, which leaves {usd(fed.taxableIncome)} to tax.
          This is how the paycheck calculator gets from the salary to the money in your account.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <tbody>
              {[
                ['Salary', usd(salary)],
                ['Federal income tax', `-${usd(fed.tax)}`],
                ['Social Security (6.2%)', `-${usd(ss)}`],
                ['Medicare (1.45%)', `-${usd(medicare)}`],
                ['Take-home for the year', usd(net)],
                ['Take-home per two-week paycheck', usd(net / 26)]
              ].map(([k, v], i) => (
                <tr key={k} className="border-b border-slate-100">
                  <th scope="row" className={`py-2 pr-4 ${i >= 4 ? 'font-bold text-slate-900' : 'font-normal text-slate-700'}`}>{k}</th>
                  <td className={`py-2 text-right ${i >= 4 ? 'font-bold text-slate-900' : 'text-slate-700'}`}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-600">
          Sources: <a className="text-indigo-600 font-semibold hover:underline" href={FEDERAL_2026.provenance.sourceUrl}>IRS 2026 brackets and standard deduction</a>{' '}
          and <a className="text-indigo-600 font-semibold hover:underline" href={FICA_2026.socialSecurity.sourceUrl}>Social Security 2026 figures</a>.
          To add your state, a 401(k) or health premiums, use the{' '}
          <Link className="text-indigo-600 font-semibold hover:underline" href="/salary-tax-estimator/">paycheck calculator</Link>.
        </p>
      </section>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-black text-slate-900">Guides to start with</h2>
          <Link href="/blog/" className="text-sm font-semibold text-indigo-600 hover:underline whitespace-nowrap">All guides</Link>
        </div>
        <ul className="grid md:grid-cols-2 gap-4">
          {startHere.map((id) => (
            <li key={id}>
              <Link href={toolPath(id)} className="block h-full bg-white rounded-2xl border border-slate-200 p-5 hover:border-indigo-400 transition-colors">
                <span className="block font-bold text-slate-900 mb-1">{TOOL_METADATA[id].title}</span>
                <span className="block text-sm text-slate-600 leading-relaxed">{TOOL_METADATA[id].desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-3xl space-y-3 text-slate-700 leading-relaxed">
        <h2 className="text-2xl font-black text-slate-900">How the figures are checked</h2>
        <p>
          Tax brackets, limits and rates come from the IRS, the Social Security Administration, HHS and state revenue
          departments, and the page names the document. In December 2026 each calculator was run against a second,
          separately written calculation, and the differences were fixed.
        </p>
        <p>
          The results are still estimates. They leave out things that depend on your own return or contract, and each
          page says which. Read <Link className="text-indigo-600 font-semibold hover:underline" href="/methodology-assumptions/">how we calculate</Link>,
          or <Link className="text-indigo-600 font-semibold hover:underline" href="/contact-us/">tell us about a mistake</Link>.
        </p>
      </section>
    </div>
  );
};

export default Dashboard;
