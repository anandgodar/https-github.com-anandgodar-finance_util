import React from 'react';
import Link from 'next/link';

const link = 'text-indigo-600 font-semibold hover:underline';
const h2 = 'text-2xl font-black text-slate-900';

const AboutUs: React.FC = () => (
  <article className="max-w-3xl space-y-10 pb-10 text-slate-700 leading-relaxed">
    <header className="space-y-4 pt-4">
      <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">About QuantCurb</h1>
      <p className="text-lg text-slate-600">
        QuantCurb is an independent website with free calculators and guides for US pay, tax, mortgages, debt, retirement
        and investing. It has no outside publisher and sells no financial products.
      </p>
    </header>

    <section className="space-y-3">
      <h2 className={h2}>What it is for</h2>
      <p>
        Most money questions come down to arithmetic with someone else&apos;s rules: a bracket the IRS set, a limit a
        lender applies, a payroll rate a state publishes. The calculators do that arithmetic on your own numbers and show
        the rule. The guides work through one example at a time, so you can redo it by hand and see whether you agree.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className={h2}>How figures are checked</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          Tax brackets, deductions, contribution limits and payroll rates are taken from the IRS, the Social Security
          Administration, HHS and state revenue departments. Each page that rests on them lists the documents.
        </li>
        <li>
          In December 2026 every calculator was compared with a second, separately written calculation, including zero,
          very large and phase-out inputs. The paycheck pages for all 51 jurisdictions were reviewed against state sources.
        </li>
        <li>
          Dates on guides change only when the content changes, not every time the site is published.
        </li>
        <li>
          A page says so when a figure is a draft, an estimate or could not be confirmed.
        </li>
      </ul>
      <p>
        The formulas and limits of each tool are on the <Link href="/methodology-assumptions/" className={link}>how we calculate</Link> page.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className={h2}>What it is not</h2>
      <p>
        QuantCurb is not a tax preparer, lender, broker or financial adviser, and it gives no personal advice. The results
        are estimates. For a decision that depends on your full return, contract or health
        coverage, ask a qualified professional or the agency named on the page.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className={h2}>How it is paid for</h2>
      <p>
        The site is free and meant to be supported by advertising. It lists no lender rates, takes no payment for
        recommending a product, and has no affiliate links. The numbers you type into a calculator stay in your browser;
        the <Link href="/privacy-policy/" className={link}>privacy policy</Link> covers analytics and ads.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className={h2}>Corrections</h2>
      <p>
        If a figure looks wrong, <Link href="/contact-us/" className={link}>send the page address and the numbers you used</Link>.
        Confirmed mistakes are fixed on the page and its date is updated.
      </p>
    </section>
  </article>
);

export default AboutUs;
