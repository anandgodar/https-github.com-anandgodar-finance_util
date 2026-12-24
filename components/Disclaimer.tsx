import React from 'react';
import Link from 'next/link';

const h2 = 'text-xl font-black text-slate-900';
const link = 'text-indigo-600 font-semibold hover:underline';

const Disclaimer: React.FC = () => (
  <article className="max-w-3xl space-y-8 pb-10 text-slate-700 leading-relaxed">
    <h1 className="text-3xl md:text-5xl font-black text-slate-900 pt-4">Disclaimer</h1>

    <section className="space-y-2">
      <h2 className={h2}>No professional advice</h2>
      <p>
        QuantCurb (quantcurb.com) publishes calculators and guides for learning and planning. Nothing on the site is
        financial, tax, investment or legal advice, and using it does not create a client relationship. Ask a qualified
        professional before a decision that depends on your own circumstances.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className={h2}>Accuracy</h2>
      <p>
        Figures are taken from the sources named on each page and checked before they are published. Rates, tax rules and
        limits change, sometimes during the year, and mistakes are possible. Results are provided as they are, without
        a guarantee. Check a figure that matters with its source. The <Link href="/methodology-assumptions/" className={link}>how
        we calculate</Link> page says what each calculator leaves out.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className={h2}>Taxes and benefits</h2>
      <p>
        The tax calculators cover common situations: wages, self-employment income and the standard deduction. They do
        not replace a tax return. Your refund or balance due depends on facts the calculators do not ask for, such as
        itemized deductions, other credits, local taxes and income from more than one state. Subsidy and credit results
        are estimates too. The IRS, your state or your health insurance marketplace makes the final decision.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className={h2}>Borrowing</h2>
      <p>
        Payment results use the rate, term and costs you type in. They are not a loan offer, a quote or a sign that you
        would be approved. The lender&apos;s own disclosure shows the rate, fees and payment you would actually get.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className={h2}>Investments and exchange rates</h2>
      <p>
        Projections assume a constant or simulated return. Real investments can lose money, and past results do not
        predict future ones. Exchange rates in the currency converter are dated reference rates, not live quotes, and
        your bank will use its own rate.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className={h2}>Advertising</h2>
      <p>
        QuantCurb is free and may show advertising, including Google AdSense. Advertisers have no influence over the
        calculators or guides. The site has no affiliate links. The <Link href="/privacy-policy/" className={link}>privacy
        policy</Link> explains ad cookies.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className={h2}>Terms</h2>
      <p>
        Your use of the site is covered by the <Link href="/terms/" className={link}>terms of use</Link>.
      </p>
    </section>

    <p className="text-sm text-slate-500">Last updated December 2026</p>
  </article>
);

export default Disclaimer;
