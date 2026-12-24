
import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import ToolSources from './ToolSources';
import { clampNumber } from '../lib/clamp-number';

type Scenario = 'base' | 'upside' | 'downside';
type Industry = 'saas' | 'manufacturing' | 'retail' | 'custom';

interface IndustryTemplate {
  name: string;
  growth: number;
  margin: number;
  wacc: number;
  terminal: number;
}

// Example starting points, not measured industry averages.
const TEMPLATES: Record<Industry, IndustryTemplate> = {
  saas: { name: 'SaaS / High Growth', growth: 45, margin: 22, wacc: 11, terminal: 3.5 },
  manufacturing: { name: 'Industrial / Mature', growth: 6, margin: 12, wacc: 8, terminal: 2.0 },
  retail: { name: 'Consumer / Retail', growth: 12, margin: 8, wacc: 9, terminal: 2.2 },
  custom: { name: 'Custom Model', growth: 15, margin: 20, wacc: 10, terminal: 2.5 }
};

// #region calc
interface DcfInputs {
  revenue: number;
  growth: number;
  margin: number;
  taxRate: number;
  reinvestment: number;
  wacc: number;
  terminalGrowth: number;
}

/**
 * Five yearly cash flows plus a Gordon growth terminal value, end-of-year
 * discounting. Free cash flow = EBITDA - tax - reinvestment, where tax is charged on
 * EBITDA (no depreciation shield) and never goes below zero. Returns no value when
 * the discount rate is not above terminal growth, because the formula breaks down.
 */
const runDcf = ({ revenue, growth, margin, taxRate, reinvestment, wacc, terminalGrowth }: DcfInputs) => {
  const w = wacc / 100;
  const g = terminalGrowth / 100;
  let rev = clampNumber(revenue, 0, 1e13);
  const projection = [1, 2, 3, 4, 5].map((i) => {
    rev *= 1 + growth / 100;
    const ebitda = rev * (margin / 100);
    const tax = Math.max(0, ebitda * (taxRate / 100));
    const reinvest = rev * (reinvestment / 100);
    const fcf = ebitda - tax - reinvest;
    return { year: `Y${i}`, revenue: rev, ebitda, tax, reinvest, fcf, pv: fcf / Math.pow(1 + w, i) };
  });
  const pvOfCashFlows = projection.reduce((sum, p) => sum + p.pv, 0);
  if (!(w > g + 1e-9)) return { projection, pvOfCashFlows, terminalValue: null, pvOfTV: null, enterpriseValue: null };
  const terminalValue = (projection[4].fcf * (1 + g)) / (w - g);
  const pvOfTV = terminalValue / Math.pow(1 + w, 5);
  return { projection, pvOfCashFlows, terminalValue, pvOfTV, enterpriseValue: pvOfCashFlows + pvOfTV };
};

/** CAPM cost of equity, then the weighted average cost of capital. All rates in percent. */
const computeWacc = (riskFree: number, beta: number, premium: number, costOfDebt: number, debtToEquity: number, taxRate: number) => {
  const costOfEquity = riskFree + beta * premium;
  const de = clampNumber(debtToEquity, 0, 1000);
  return { costOfEquity, wacc: costOfEquity / (1 + de) + (de / (1 + de)) * costOfDebt * (1 - taxRate / 100) };
};
// #endregion calc

const ExcelModeler: React.FC = () => {
  const [industry, setIndustry] = useState<Industry>('custom');
  const [scenario, setScenario] = useState<Scenario>('base');

  // Base Inputs (Controlled by Template or Manual)
  const [revenueBase, setRevenueBase] = useState<number>(5000000);
  const [growthRate, setGrowthRate] = useState<number>(15);
  const [ebitdaMargin, setEbitdaMargin] = useState<number>(20);
  const [taxRate, setTaxRate] = useState<number>(21);
  const [reinvestment, setReinvestment] = useState<number>(5); // capex and working capital, % of revenue
  const [discountRate, setDiscountRate] = useState<number>(10);
  const [terminalGrowth, setTerminalGrowth] = useState<number>(2.5);
  const [showFormulas, setShowFormulas] = useState<boolean>(false);

  // WACC Wizard State
  const [showWACCWizard, setShowWACCWizard] = useState<boolean>(false);
  const [riskFreeRate, setRiskFreeRate] = useState<number>(5.0); // 10-year Treasury, 5.02% on Dec 22, 2026 (Fed H.15)
  const [beta, setBeta] = useState<number>(1.2);
  const [marketRiskPremium, setMarketRiskPremium] = useState<number>(4.2); // implied premium at the start of 2026 (Damodaran)
  const [costOfDebt, setCostOfDebt] = useState<number>(6.5);
  const [debtToEquity, setDebtToEquity] = useState<number>(0.4); // D/E ratio

  const { costOfEquity, wacc: calculatedWACC } = useMemo(
    () => computeWacc(riskFreeRate, beta, marketRiskPremium, costOfDebt, debtToEquity, taxRate),
    [riskFreeRate, beta, marketRiskPremium, costOfDebt, debtToEquity, taxRate]
  );

  const applyTemplate = (key: Industry) => {
    const t = TEMPLATES[key];
    setIndustry(key);
    setGrowthRate(t.growth);
    setEbitdaMargin(t.margin);
    setDiscountRate(t.wacc);
    setTerminalGrowth(t.terminal);
  };

  // Scenario Logic
  const activeParams = useMemo(() => {
    switch (scenario) {
      case 'upside': return { growth: growthRate * 1.25, margin: ebitdaMargin + 5 };
      case 'downside': return { growth: growthRate * 0.75, margin: ebitdaMargin - 8 };
      default: return { growth: growthRate, margin: ebitdaMargin };
    }
  }, [scenario, growthRate, ebitdaMargin]);

  const inputs: DcfInputs = {
    revenue: revenueBase,
    growth: activeParams.growth,
    margin: activeParams.margin,
    taxRate,
    reinvestment,
    wacc: discountRate,
    terminalGrowth,
  };
  const deps = [revenueBase, activeParams, taxRate, reinvestment, discountRate, terminalGrowth];
  const modelData = useMemo(() => runDcf(inputs), deps);

  const waccSteps = [-2, -1, 0, 1, 2].map((d) => Number((discountRate + d).toFixed(1)));
  const growthSteps = [-4, -2, 0, 2, 4].map((d) => Number((activeParams.growth + d).toFixed(1)));
  const sensitivityGrid = useMemo(
    () => growthSteps.map((growth) => waccSteps.map((wacc) => runDcf({ ...inputs, growth, wacc }).enterpriseValue)),
    deps
  );

  const inMillions = (n: number | null, digits = 1) =>
    n === null ? 'n/a' : `${n < 0 ? '-' : ''}$${Math.abs(n / 1e6).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}M`;
  const lastEbitda = modelData.projection[4].ebitda;
  const exitMultiple = modelData.terminalValue !== null && lastEbitda > 0 ? modelData.terminalValue / lastEbitda : null;
  const terminalShare =
    modelData.enterpriseValue !== null && modelData.enterpriseValue > 0 && modelData.pvOfTV !== null && modelData.pvOfTV > 0
      ? (modelData.pvOfTV / modelData.enterpriseValue) * 100
      : null;

  const chartData = [
    ...modelData.projection.map(p => ({ name: p.year, value: Math.round(p.pv), type: 'Cash Flow' })),
    { name: 'Terminal', value: Math.round(modelData.pvOfTV ?? 0), type: 'Terminal Value' }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500 pb-24">
      {/* Header with KPI Cards */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="space-y-4 relative z-10">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight">DCF <span className="text-green-600">Calculator</span></h1>
          </div>
          <p className="text-slate-500 max-w-lg font-medium text-sm leading-relaxed">
            Estimate what a business is worth from five years of projected cash flow plus a terminal value, and see how much the
            answer moves with growth and the discount rate. It runs in the page and does not create an Excel file. The industry buttons load example inputs.
          </p>
          
          <div className="flex flex-wrap gap-2">
            {(Object.keys(TEMPLATES) as Industry[]).map(t => (
              <button 
                key={t}
                onClick={() => applyTemplate(t)}
                className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border ${
                  industry === t ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-slate-50 text-slate-400 border-slate-100 hover:bg-white'
                }`}
              >
                {TEMPLATES[t].name}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full md:w-auto relative z-10">
          <div className="bg-slate-900 px-8 py-6 rounded-[2.5rem] text-white flex flex-col justify-center">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-green-400 mb-1">Implied Exit Multiple (TV / Y5 EBITDA)</p>
            <p className="text-4xl font-black tracking-tighter">{exitMultiple === null ? 'n/a' : `${exitMultiple.toFixed(1)}x`}</p>
          </div>
          <div className="bg-green-600 px-8 py-6 rounded-[2.5rem] text-white shadow-2xl shadow-green-200 flex flex-col justify-center border border-green-500">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-green-100 mb-1">Enterprise Value</p>
            <p className="text-4xl font-black tracking-tighter">{inMillions(modelData.enterpriseValue)}</p>
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Model Assuptions Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] border-b pb-4 flex justify-between items-center">
              <span>Assumptions</span>
              <button onClick={() => setShowFormulas(!showFormulas)} className="text-green-600 text-[9px] hover:underline font-black">{showFormulas ? 'HIDE FORMULAS' : 'VIEW FORMULAS'}</button>
            </h3>
            
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-end px-2">
                  <label className="text-[10px] font-black text-slate-900 uppercase">Last Year's Revenue ($)</label>
                  <span className="text-sm font-black text-green-600">${(revenueBase / 1000000).toFixed(1)}M</span>
                </div>
                <input aria-label="Last Year's Revenue ($)" type="range" min="1000000" max="100000000" step="1000000" value={revenueBase} onChange={e => setRevenueBase(Number(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-green-600" />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end px-2">
                  <label className="text-[10px] font-black text-slate-900 uppercase">Yearly Growth (%)</label>
                  <span className="text-sm font-black text-green-600">{growthRate}%</span>
                </div>
                <input aria-label="Yearly Growth (%)" type="range" min="0" max="100" step="1" value={growthRate} onChange={e => { setGrowthRate(Number(e.target.value)); setIndustry('custom'); }} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-green-600" />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end px-2">
                  <label className="text-[10px] font-black text-slate-900 uppercase">EBITDA Margin (%)</label>
                  <span className="text-sm font-black text-green-600">{ebitdaMargin}%</span>
                </div>
                <input aria-label="EBITDA Margin (%)" type="range" min="5" max="60" step="1" value={ebitdaMargin} onChange={e => { setEbitdaMargin(Number(e.target.value)); setIndustry('custom'); }} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-green-600" />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end px-2">
                  <label className="text-[10px] font-black text-slate-900 uppercase">Reinvestment: Capex + Working Capital (% of revenue)</label>
                  <span className="text-sm font-black text-green-600">{reinvestment}%</span>
                </div>
                <input aria-label="Reinvestment: Capex + Working Capital (% of revenue)" type="range" min="0" max="30" step="1" value={reinvestment} onChange={e => setReinvestment(Number(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-green-600" />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end px-2">
                  <label className="text-[10px] font-black text-slate-900 uppercase">Tax Rate (%)</label>
                  <span className="text-sm font-black text-green-600">{taxRate}%</span>
                </div>
                <input aria-label="Tax Rate (%)" type="range" min="0" max="40" step="1" value={taxRate} onChange={e => setTaxRate(Number(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-green-600" />
              </div>
            </div>

            <div className="pt-8 border-t border-slate-50 flex gap-2">
              {(['base', 'upside', 'downside'] as Scenario[]).map(s => (
                <button 
                  key={s}
                  onClick={() => setScenario(s)}
                  className={`flex-1 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all ${
                    scenario === s ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500">Upside: growth x 1.25 and margin + 5 points. Downside: growth x 0.75 and margin - 8 points.</p>
          </section>

          <section className="bg-slate-900 p-8 rounded-[3rem] text-white space-y-8 border border-slate-800 shadow-2xl">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <h3 className="text-[10px] font-black text-green-400 uppercase tracking-[0.3em]">Discount Rate</h3>
              <button
                onClick={() => setShowWACCWizard(!showWACCWizard)}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-[9px] font-black uppercase tracking-wider rounded-xl transition-all"
              >
                {showWACCWizard ? 'Hide' : 'WACC Wizard'}
              </button>
            </div>

            {showWACCWizard ? (
              <div className="space-y-6 bg-white/5 p-6 rounded-2xl border border-white/10">
                <h4 className="text-xs font-black text-green-300 uppercase tracking-widest">CAPM Calculator (Cost of Equity)</h4>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                      Risk-Free Rate (Rf)
                      <span className="cursor-help" title="US 10-Year Treasury Yield">ⓘ</span>
                    </label>
                    <input aria-label="Risk-Free Rate (Rf)"
                      type="number" inputMode="decimal"
                      step="0.1"
                      value={riskFreeRate}
                      onChange={e => setRiskFreeRate(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-900 border border-white/20 rounded-lg text-white text-sm font-bold"
                    />
                    <span className="text-[8px] text-slate-500">10-year Treasury: 5.02% on Dec 22, 2026</span>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                      Beta (β)
                      <span className="cursor-help" title="How much the stock moves with the market; 1 = same as the market">ⓘ</span>
                    </label>
                    <input aria-label="Beta (β)"
                      type="number" inputMode="decimal"
                      step="0.1"
                      value={beta}
                      onChange={e => setBeta(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-900 border border-white/20 rounded-lg text-white text-sm font-bold"
                    />
                    <span className="text-[8px] text-slate-500">1 = moves with the market</span>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                      Equity Risk Premium
                      <span className="cursor-help" title="Expected market return - Rf">ⓘ</span>
                    </label>
                    <input aria-label="Equity Risk Premium"
                      type="number" inputMode="decimal"
                      step="0.1"
                      value={marketRiskPremium}
                      onChange={e => setMarketRiskPremium(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-900 border border-white/20 rounded-lg text-white text-sm font-bold"
                    />
                    <span className="text-[8px] text-slate-500">Implied, Jan 2026: 4.23%. Average 1928-2024: 7.0%</span>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-green-300 uppercase">Cost of Equity (Ke)</label>
                    <div className="px-3 py-2 bg-green-600/20 border border-green-500/30 rounded-lg text-green-300 text-lg font-black">
                      {costOfEquity.toFixed(2)}%
                    </div>
                    <span className="text-[8px] text-slate-500">= Rf + β × (Rm - Rf)</span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 space-y-4">
                  <h4 className="text-xs font-black text-green-300 uppercase tracking-widest">Capital Structure</h4>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Cost of Debt (Kd)</label>
                      <input aria-label="Cost of Debt (Kd)"
                        type="number" inputMode="decimal"
                        step="0.1"
                        value={costOfDebt}
                        onChange={e => setCostOfDebt(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-slate-900 border border-white/20 rounded-lg text-white text-sm font-bold"
                      />
                      <span className="text-[8px] text-slate-500">Interest rate before tax</span>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">D/E Ratio</label>
                      <input aria-label="D/E Ratio"
                        type="number" inputMode="decimal"
                        step="0.1"
                        value={debtToEquity}
                        onChange={e => setDebtToEquity(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-slate-900 border border-white/20 rounded-lg text-white text-sm font-bold"
                      />
                      <span className="text-[8px] text-slate-500">Debt / Equity</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4 rounded-xl">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-black text-green-100 uppercase tracking-widest">Calculated WACC</span>
                      <span className="text-2xl font-black text-white">{calculatedWACC.toFixed(2)}%</span>
                    </div>
                    <button
                      onClick={() => {
                        setDiscountRate(Number(calculatedWACC.toFixed(1)));
                        setShowWACCWizard(false);
                      }}
                      className="mt-3 w-full py-2 bg-white text-green-700 rounded-lg text-[10px] font-black uppercase tracking-wider hover:bg-green-50 transition-all"
                    >
                      Apply to Model
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-end px-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase">Cost of Capital (WACC)</label>
                    <span className="text-sm font-black text-green-400">{discountRate}%</span>
                  </div>
                  <input aria-label="Cost of Capital (WACC)" type="range" min="5" max="25" step="0.1" value={discountRate} onChange={e => setDiscountRate(Number(e.target.value))} className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-green-500" />
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-end px-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase">Terminal Growth Rate</label>
                    <span className="text-sm font-black text-green-400">{terminalGrowth}%</span>
                  </div>
                  <input aria-label="Terminal Growth Rate" type="range" min="1" max="5" step="0.1" value={terminalGrowth} onChange={e => setTerminalGrowth(Number(e.target.value))} className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-green-500" />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Spreadsheet Engine */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-slate-50 border-b p-6 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Five-Year Projection ($M)</h4>
                </div>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="p-4 text-[9px] font-black text-slate-300 uppercase border-r text-center w-12">#</th>
                    <th className="p-4 text-[9px] font-black text-slate-400 uppercase border-r">Valuation Line Item</th>
                    {modelData.projection.map(p => <th key={p.year} className="p-4 text-center text-[10px] font-black text-slate-800">{p.year}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 font-mono text-[11px]">
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-center text-slate-200 border-r bg-slate-50/30">1</td>
                    <td className="p-4 font-bold text-slate-500 border-r bg-slate-50/20">Revenue ($M)</td>
                    {modelData.projection.map((p, i) => (
                      <td key={i} className="p-4 text-center">
                        {showFormulas ? `= prior year x (1 + growth)` : (p.revenue / 1000000).toFixed(1)}
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-center text-slate-200 border-r bg-slate-50/30">2</td>
                    <td className="p-4 font-bold text-slate-500 border-r bg-slate-50/20">EBITDA</td>
                    {modelData.projection.map((p, i) => (
                      <td key={i} className="p-4 text-center text-slate-900 font-bold">
                        {showFormulas ? `= revenue x margin` : (p.ebitda / 1000000).toFixed(1)}
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-center text-slate-200 border-r bg-slate-50/30">3</td>
                    <td className="p-4 font-bold text-slate-500 border-r bg-slate-50/20">Tax on EBITDA</td>
                    {modelData.projection.map((p, i) => (
                      <td key={i} className="p-4 text-center text-rose-500">
                        {showFormulas ? `= EBITDA x tax rate` : `(${(p.tax / 1000000).toFixed(1)})`}
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-center text-slate-200 border-r bg-slate-50/30">4</td>
                    <td className="p-4 font-bold text-slate-500 border-r bg-slate-50/20">Reinvestment</td>
                    {modelData.projection.map((p, i) => (
                      <td key={i} className="p-4 text-center text-rose-500">
                        {showFormulas ? `= revenue x reinvestment` : `(${(p.reinvest / 1000000).toFixed(1)})`}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-green-50/30 font-black border-t-2 border-slate-100">
                    <td className="p-4 text-center text-green-300 border-r bg-green-50/50">5</td>
                    <td className="p-4 text-slate-900 border-r">Free Cash Flow (FCF)</td>
                    {modelData.projection.map((p, i) => (
                      <td key={i} className="p-4 text-center text-green-600">
                        {showFormulas ? `= EBITDA - tax - reinvestment` : (p.fcf / 1000000).toFixed(1)}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-slate-900 text-white font-black">
                    <td className="p-4 text-center text-slate-500 border-r border-slate-800">6</td>
                    <td className="p-4 border-r border-slate-800">Present Value (PV)</td>
                    {modelData.projection.map((p, i) => (
                      <td key={i} className="p-4 text-center">
                        {showFormulas ? `= FCF / (1 + WACC)^${i + 1}` : (p.pv / 1000000).toFixed(1)}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="p-6 bg-slate-50 text-xs text-slate-600 font-medium">
              {modelData.enterpriseValue === null
                ? 'No value can be shown: the discount rate has to be higher than terminal growth.'
                : `Sum of present values ${inMillions(modelData.pvOfCashFlows)} + present value of terminal value ${inMillions(modelData.pvOfTV)} = enterprise value ${inMillions(modelData.enterpriseValue)}`}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Where the Value Comes From</h4>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                    <YAxis tickFormatter={(value) => `${Math.round(Number(value) / 1e6)}M`} stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(value: any) => inMillions(Number(value), 2)} cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                    <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.type === 'Terminal Value' ? '#10b981' : '#6366f1'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-[10px] text-slate-400 font-bold text-center leading-relaxed">
                {terminalShare === null ? 'Terminal value share is not meaningful with these inputs.' : <>Terminal value is <strong>{terminalShare.toFixed(0)}%</strong> of the total, so the answer rests heavily on the discount rate and terminal growth.</>}
              </p>
            </div>

            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
              <div className="flex justify-between items-end">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">WACC vs Growth Grid</h4>
                <span className="text-[9px] font-black text-green-600">Enterprise value</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-center border-collapse text-[10px]">
                  <thead>
                    <tr>
                      <th className="p-2 bg-slate-50 font-black text-slate-400 border border-slate-100">G \ WACC</th>
                      {waccSteps.map(w => <th key={w} className="p-2 bg-slate-900 text-white font-black border border-slate-800">{w}%</th>)}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {growthSteps.map((g, ridx) => (
                      <tr key={g}>
                        <td className="p-2 bg-slate-50 font-black text-slate-900 border border-slate-100">{g}%</td>
                        {sensitivityGrid[ridx].map((val, cidx) => (
                          <td key={cidx} className={`p-2 font-bold border border-slate-100 ${cidx === 2 && ridx === 2 ? 'bg-green-100 text-green-700' : 'text-slate-500'}`}>{inMillions(val, 0)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[9px] text-slate-400 leading-relaxed font-bold text-center uppercase tracking-widest">The highlighted cell is your current setting.</p>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white p-8 md:p-12 rounded-[3rem] border border-slate-200 space-y-8">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">How the valuation works</h2>
        <div className="grid md:grid-cols-2 gap-10 text-slate-700 leading-relaxed font-medium">
          <div className="space-y-4">
            <p>
              A discounted cash flow model says a business is worth the cash it will produce, with each year&apos;s cash marked down for the wait
              and the risk. Here revenue grows at one rate for five years, EBITDA is a fixed share of revenue, and tax and reinvestment come off to leave free cash flow.
              Each year is divided by (1 + WACC) raised to the number of years.
            </p>
            <p>
              After year five the model assumes growth at the terminal rate forever: terminal value = year 5 cash flow x (1 + g) / (WACC - g).
              Keep g at or below long-run growth in the economy. As g gets close to WACC the value shoots up, which is a sign to doubt the inputs, not a bargain.
            </p>
          </div>
          <div className="space-y-4">
            <p>
              <strong>Worked example (the starting inputs):</strong> $5.0M of revenue growing 15%, 20% EBITDA margin, 21% tax (the US federal corporate rate), 5% reinvestment,
              10% WACC and 2.5% terminal growth. Year 1 revenue is $5.75M, EBITDA $1.15M, tax $0.24M, reinvestment $0.29M and free cash flow $0.62M.
              The five years of cash flow are worth $3.09M today and the terminal value $9.22M, so the business comes out at $12.3M, with 75% of that from the terminal value.
            </p>
            <p>
              <strong>Simplifications:</strong> tax is charged on EBITDA, so the tax saving from depreciation is left out, and growth is flat instead of fading.
              The result is enterprise value. To get to a value per share, subtract debt, add cash, and divide by the number of diluted shares.
            </p>
          </div>
        </div>
      </section>

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'Federal Reserve H.15: 10-year Treasury yield', url: 'https://www.federalreserve.gov/releases/h15/' },
          { label: 'Aswath Damodaran: implied equity risk premium at the start of 2026', url: 'https://aswathdamodaran.substack.com/p/data-update-2-for-2026-a-testing' },
          { label: 'Aswath Damodaran, NYU Stern: historical returns on stocks, bonds and bills, 1928-2024', url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html' },
        ]}
      />
    </div>
  );
};

export default ExcelModeler;
