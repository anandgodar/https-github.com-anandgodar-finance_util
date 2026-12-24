import React from 'react';
import Link from 'next/link';

const columns = [
  {
    title: 'Calculators',
    links: [
      { href: '/salary-tax-estimator/', label: 'Paycheck calculator' },
      { href: '/mortgage-payment-calculator/', label: 'Mortgage payment' },
      { href: '/quarterly-estimated-tax-calculator/', label: 'Quarterly estimated tax' },
      { href: '/aca-health-insurance-subsidy-calculator/', label: 'ACA subsidy' },
      { href: '/early-retirement-fire-planner/', label: 'Early retirement (FIRE)' }
    ]
  },
  {
    title: 'By topic',
    links: [
      { href: '/tax-calculators/', label: 'Tax calculators' },
      { href: '/mortgage-calculators/', label: 'Mortgage calculators' },
      { href: '/retirement-calculators/', label: 'Retirement calculators' },
      { href: '/investment-calculators/', label: 'Investment calculators' },
      { href: '/blog/', label: 'All guides' }
    ]
  },
  {
    title: 'QuantCurb',
    links: [
      { href: '/about-quantcurb/', label: 'About' },
      { href: '/methodology-assumptions/', label: 'How we calculate' },
      { href: '/contact-us/', label: 'Contact and corrections' },
      { href: '/privacy-policy/', label: 'Privacy policy' },
      { href: '/terms/', label: 'Terms of use' },
      { href: '/legal-disclaimer/', label: 'Disclaimer' },
      { href: '/sitemap/', label: 'All pages' }
    ]
  }
];

const Footer: React.FC = () => (
  <footer className="bg-white border-t mt-12 pt-12 pb-10 px-6 md:px-12">
    <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-4">
      <div>
        <p className="text-xl font-black text-slate-900 mb-3">QuantCurb</p>
        <p className="text-slate-600 text-sm leading-relaxed">
          Free US calculators for pay, tax, mortgages, debt and retirement, with the formula and the source shown.
        </p>
      </div>
      {columns.map((col) => (
        <nav key={col.title} aria-label={col.title}>
          <p className="text-sm font-bold text-slate-900 mb-3">{col.title}</p>
          <ul className="space-y-2">
            {col.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-slate-600 hover:text-indigo-600">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>
    <div className="max-w-7xl mx-auto border-t mt-10 pt-6 text-xs text-slate-500 leading-relaxed space-y-2">
      <p>
        Results are estimates for learning and planning, not financial, tax, investment or legal advice. Check the
        figures that matter with the source named on the page or a qualified professional before you act on them.
      </p>
      <p>&copy; {new Date().getFullYear()} QuantCurb</p>
    </div>
  </footer>
);

export default Footer;
