import React from 'react';
import Link from 'next/link';
import { ToolType } from '../types';
import { guideGroups } from '../lib/site-map';
import { TOOL_METADATA } from '../lib/tool-metadata';
import { toolPath } from '../lib/paths';
import contentDates from '../lib/content-dates.json';

const dates = contentDates as Record<string, { published: string; modified: string }>;
const monthOf = (id: ToolType) => {
  const d = dates[id.replace('blog/', '')]?.modified;
  return d
    ? new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
    : null;
};
const anchor = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, '-');

const BlogIndex: React.FC = () => (
  <div className="space-y-12 pb-10">
    <header className="max-w-3xl space-y-4 pt-4">
      <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">Guides</h1>
      <p className="text-lg text-slate-600 leading-relaxed">
        Worked examples for US paychecks, taxes, mortgages, debt and retirement. Every guide lists its sources and links
        the calculator that runs the same math on your own numbers.
      </p>
      <nav aria-label="Guide topics" className="flex flex-wrap gap-2 pt-2">
        {guideGroups.map((g) => (
          <a key={g.title} href={`#${anchor(g.title)}`} className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-sm font-semibold text-slate-700 hover:border-indigo-400">
            {g.title}
          </a>
        ))}
      </nav>
    </header>

    {guideGroups.map((g) => (
      <section key={g.title} id={anchor(g.title)} className="space-y-4 scroll-mt-6">
        <h2 className="text-2xl font-black text-slate-900">{g.title}</h2>
        <ul className="grid md:grid-cols-2 gap-4">
          {g.items.map((id) => (
            <li key={id}>
              <Link href={toolPath(id)} className="block h-full bg-white rounded-2xl border border-slate-200 p-5 hover:border-indigo-400 transition-colors">
                <h3 className="font-bold text-slate-900 mb-1">{TOOL_METADATA[id].title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{TOOL_METADATA[id].desc}</p>
                {monthOf(id) && <p className="text-xs text-slate-500 mt-2">Updated {monthOf(id)}</p>}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
);

export default BlogIndex;
