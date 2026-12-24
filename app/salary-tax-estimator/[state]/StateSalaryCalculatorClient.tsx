'use client';

import React from 'react';
import SalaryCalculator from '../../../components/SalaryCalculator';
import SiteShell from '../../../components/SiteShell';
import AuthorCredentials from '../../../components/AuthorCredentials';
import { ToolType } from '../../../types';

import { EmbeddedToolContext } from '../../../components/ToolTitle';
type StateSalaryCalculatorClientProps = {
  stateCode: string;
  stateName: string;
  stateDescription: string;
  /** Server-rendered tables, rules, sources and FAQ for this state. */
  depthContent: React.ReactNode;
};

export default function StateSalaryCalculatorClient({ 
  stateCode, 
  stateName,
  stateDescription,
  depthContent
}: StateSalaryCalculatorClientProps) {
  const handleNavigate = (tool: ToolType) => {
    // Handle navigation if needed
    if (tool === ToolType.DASHBOARD) {
      if (typeof window !== 'undefined') {
        window.location.href = '/';
      }
      return;
    }
    
    // Handle blog posts
    if (tool.toString().startsWith('blog/')) {
      const blogSlug = tool.toString().replace('blog/', '');
      if (typeof window !== 'undefined') {
        window.location.href = `/blog/${blogSlug}`;
      }
      return;
    }
    
    const path = `/${tool}`;
    if (typeof window !== 'undefined') {
      window.location.href = path;
    }
  };

  return (
    <SiteShell activeTool={ToolType.SALARY_CALC}>
      <div className="w-full max-w-7xl mx-auto">
        {/* Unique SEO Header */}
        <header className="mb-8 text-center bg-white rounded-3xl border border-slate-200 shadow-sm p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
            {stateName} Paycheck Calculator 2026
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {stateDescription}
          </p>
        </header>

        {/* The Tool (Pre-selected state) */}
        <div className="mb-12">
          <EmbeddedToolContext.Provider value={true}>
            <SalaryCalculator 
              onNavigate={handleNavigate}
              initialState={stateCode}
              customTitle={`${stateName} Salary Paycheck Calculator 2026`}
              introText={`${stateName} is already selected. Enter your pay, filing status and any 401(k) or health insurance deductions to see what reaches your bank account in 2026.`}
            />
          </EmbeddedToolContext.Provider>
        </div>

        <div className="depth-content">{depthContent}</div>

        {/* Related State Tools */}
        <div className="mt-12 bg-gradient-to-br from-indigo-900 to-purple-900 text-white rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-black mb-6">
            More Financial Tools
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <a href={'/mortgage-payment-calculator/'} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all border border-white/20">
              <div className="text-3xl mb-2">🏡</div>
              {/* The per-state tier is retired (Nov 2026); these link national tools,
                  so the labels no longer promise a state-specific version. */}
              <div className="font-black text-lg">Mortgage Payment Calculator</div>
              <div className="text-sm text-indigo-200">Calculate home loan payments</div>
            </a>
            <a href={'/early-retirement-fire-planner/'} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all border border-white/20">
              <div className="text-3xl mb-2">🔥</div>
              <div className="font-black text-lg">FIRE Planner</div>
              <div className="text-sm text-indigo-200">Plan early retirement</div>
            </a>
            <a href={'/freelance-profit-hub/'} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all border border-white/20">
              <div className="text-3xl mb-2">💼</div>
              <div className="font-black text-lg">Freelance Profit Hub</div>
              <div className="text-sm text-indigo-200">Self-employment taxes</div>
            </a>
          </div>
        </div>

        {/* E-E-A-T: Author Credentials for Trust Signals */}
        <AuthorCredentials variant="full" />
      </div>
    </SiteShell>
  );
}
