import React from 'react';
import Link from 'next/link';
import { ToolType } from '../types';
import { calculatorGroups, learnItems } from '../lib/site-map';
import { toolPath } from '../lib/paths';

export const NavLinks: React.FC<{ activeTool: ToolType; onClick?: () => void }> = ({ activeTool, onClick }) => (
  <>
    {[...calculatorGroups, { title: 'Learn', items: learnItems }].map((group) => (
      <section key={group.title}>
        <h2 className="px-4 text-xs font-bold text-slate-500 mb-2">{group.title}</h2>
        <nav className="space-y-0.5" aria-label={group.title}>
          {group.items.map((item) => (
            <Link
              key={item.id}
              href={toolPath(item.id)}
              onClick={onClick}
              aria-current={activeTool === item.id ? 'page' : undefined}
              className={`block px-4 py-2 rounded-xl text-sm transition-colors ${
                activeTool === item.id ? 'bg-indigo-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-100 font-medium'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </section>
    ))}
  </>
);

const Sidebar: React.FC<{ activeTool: ToolType }> = ({ activeTool }) => (
  <div className="w-72 bg-white border-r h-screen sticky top-0 hidden md:flex flex-col z-40">
    <div className="p-6 border-b">
      <Link href="/" className="text-2xl font-black text-slate-900">
        Quant<span className="text-indigo-600">Curb</span>
      </Link>
    </div>
    <div className="flex-1 p-4 space-y-6 overflow-y-auto custom-scrollbar">
      <NavLinks activeTool={activeTool} />
    </div>
  </div>
);

export default Sidebar;
