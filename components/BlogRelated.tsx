import React from 'react';
import Link from 'next/link';
import { ToolType } from '../types';
import { calculatorGroups, guideGroups } from '../lib/site-map';
import { TOOL_METADATA } from '../lib/tool-metadata';
import { toolPath } from '../lib/paths';

/** Links to the matching calculator and up to four other guides on the same topic. */
const BlogRelated: React.FC<{ id: ToolType; calculator: ToolType | null }> = ({ id, calculator }) => {
  const group = guideGroups.find((g) => g.items.includes(id));
  const siblings = group ? group.items : [];
  const at = siblings.indexOf(id);
  // Start after the current guide and wrap, so every guide in a group gets linked.
  const others = [...siblings.slice(at + 1), ...siblings.slice(0, at)].slice(0, 4);
  const calc = calculatorGroups.flatMap((g) => g.items).find((i) => i.id === calculator);

  return (
    <aside className="mt-12 grid sm:grid-cols-2 gap-6">
      {calc && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <h2 className="font-bold text-slate-900 mb-2">Try it with your numbers</h2>
          <Link href={toolPath(calc.id)} className="text-indigo-600 font-semibold hover:underline">{calc.label}</Link>
          <p className="text-sm text-slate-600 mt-1">{calc.desc}</p>
        </div>
      )}
      {others.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <h2 className="font-bold text-slate-900 mb-2">More on {group!.title.toLowerCase()}</h2>
          <ul className="space-y-2">
            {others.map((o) => (
              <li key={o}><Link href={toolPath(o)} className="text-indigo-600 font-semibold hover:underline">{TOOL_METADATA[o].title}</Link></li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
};

export default BlogRelated;
