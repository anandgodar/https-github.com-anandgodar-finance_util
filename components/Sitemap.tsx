import React from 'react';
import Link from 'next/link';
import { ToolType } from '../types';
import { calculatorGroups, guideGroups, learnItems } from '../lib/site-map';
import { TOOL_METADATA } from '../lib/tool-metadata';
import { usStates } from '../lib/state-data';
import { toolPath } from '../lib/paths';

const link = 'text-indigo-600 font-semibold hover:underline';
const company: Array<[ToolType, string]> = [
  [ToolType.ABOUT, 'About QuantCurb'],
  [ToolType.CONTACT, 'Contact and corrections'],
  [ToolType.PRIVACY, 'Privacy policy'],
  [ToolType.TERMS, 'Terms of use'],
  [ToolType.DISCLAIMER, 'Disclaimer']
];

const Sitemap: React.FC = () => (
  <div className="max-w-5xl space-y-12 pb-10">
    <h1 className="text-3xl md:text-5xl font-black text-slate-900 pt-4">All pages</h1>

    <section className="space-y-6">
      <h2 className="text-2xl font-black text-slate-900">Calculators</h2>
      <div className="grid sm:grid-cols-2 gap-8">
        {calculatorGroups.map((g) => (
          <div key={g.title}>
            <h3 className="font-bold text-slate-900 mb-2">
              {g.hub ? <Link href={toolPath(g.hub)} className="hover:underline">{g.title}</Link> : g.title}
            </h3>
            <ul className="space-y-1">
              {g.items.map((i) => (
                <li key={i.id}><Link href={toolPath(i.id)} className={link}>{i.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section className="space-y-6">
      <h2 className="text-2xl font-black text-slate-900">Guides</h2>
      <div className="grid sm:grid-cols-2 gap-8">
        {guideGroups.map((g) => (
          <div key={g.title}>
            <h3 className="font-bold text-slate-900 mb-2">{g.title}</h3>
            <ul className="space-y-1">
              {g.items.map((id) => (
                <li key={id}><Link href={toolPath(id)} className={link}>{TOOL_METADATA[id].title}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section className="space-y-4">
      <h2 className="text-2xl font-black text-slate-900">Paycheck calculator by state</h2>
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1">
        {usStates.map((s) => (
          <li key={s.slug}><Link href={`/salary-tax-estimator/${s.slug}/`} className={link}>{s.name}</Link></li>
        ))}
      </ul>
    </section>

    <section className="space-y-4">
      <h2 className="text-2xl font-black text-slate-900">Learn and company pages</h2>
      <ul className="space-y-1">
        {learnItems.map((i) => (
          <li key={i.id}><Link href={toolPath(i.id)} className={link}>{i.label}</Link></li>
        ))}
        {company.map(([id, label]) => (
          <li key={id}><Link href={toolPath(id)} className={link}>{label}</Link></li>
        ))}
      </ul>
    </section>
  </div>
);

export default Sitemap;
