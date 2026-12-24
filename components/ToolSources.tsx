import React from 'react';

/** Visible source list under a calculator. Only list pages that were opened and checked. */
const ToolSources: React.FC<{ checked: string; items: Array<{ label: string; url: string }> }> = ({ checked, items }) => (
  <section className="mt-12 bg-white rounded-3xl p-8 border border-slate-200">
    <h2 className="text-xl font-black text-slate-900 mb-4">Sources</h2>
    <ul className="list-disc pl-6 space-y-1 text-sm text-slate-700">
      {items.map((s) => (
        <li key={s.url}>
          <a href={s.url} className="text-indigo-600 font-semibold hover:underline" rel="noopener" target="_blank">{s.label}</a>
        </li>
      ))}
    </ul>
    <p className="mt-3 text-sm text-slate-500">Checked {checked}. Results are estimates for planning, not financial advice.</p>
  </section>
);

export default ToolSources;
