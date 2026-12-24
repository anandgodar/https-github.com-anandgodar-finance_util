'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

import Footer from './Footer';
import Sidebar, { NavLinks } from './Sidebar';
import { ToolType } from '../types';

type SiteShellProps = {
  activeTool?: ToolType;
  children: React.ReactNode;
};

/** Page frame shared by every route: side menu, mobile menu, footer. All navigation is plain links. */
const SiteShell: React.FC<SiteShellProps> = ({ activeTool = ToolType.BLOG_INDEX, children }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <div className="flex min-h-screen bg-slate-50 flex-col md:flex-row">
      <Sidebar activeTool={activeTool} />

      <div className="flex-1 flex flex-col min-h-screen min-w-0 overflow-x-hidden">
        <header className="flex justify-between items-center px-4 py-3 md:hidden bg-white border-b">
          <Link href="/" className="text-xl font-black text-slate-900">
            Quant<span className="text-indigo-600">Curb</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="px-4 py-2 rounded-xl bg-slate-100 text-slate-800 font-bold text-sm"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </header>
        {menuOpen && (
          <div id="mobile-menu" className="md:hidden bg-white border-b px-2 py-4 space-y-6">
            <NavLinks activeTool={activeTool} onClick={() => setMenuOpen(false)} />
          </div>
        )}

        <div className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">{children}</div>

        <Footer />
      </div>
    </div>
  );
};

export default SiteShell;
