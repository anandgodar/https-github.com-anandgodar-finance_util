import React, { useEffect, useMemo, useState } from 'react';
import ToolTitle from './ToolTitle';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

import { clampNumber } from '../lib/clamp-number';

// #region calc
/**
 * Yearly projection. Each year: add the contribution, pay the dividend on that
 * balance, take off tax, then apply price growth. With DRIP the after-tax
 * dividend is reinvested; without it the cash is counted separately.
 */
const projectDrip = (
  principal: number,
  annualContribution: number,
  dividendYield: number,
  priceGrowth: number,
  taxRate: number,
  years: number
) => {
  const add = clampNumber(annualContribution, 0, 1e9);
  const growth = 1 + clampNumber(priceGrowth, -99, 100) / 100;
  const netYield = (clampNumber(dividendYield, 0, 100) / 100) * (1 - clampNumber(taxRate, 0, 100) / 100);
  const horizon = Math.round(clampNumber(years, 1, 60));
  let withDrip = clampNumber(principal, 0, 1e12);
  let withoutDrip = withDrip;
  let cashTaken = 0;
  const rows = [];
  for (let year = 0; year <= horizon; year += 1) {
    rows.push({
      year,
      label: year === 0 ? 'Today' : `Year ${year}`,
      withDrip: Math.round(withDrip),
      withoutDrip: Math.round(withoutDrip),
      cashTaken: Math.round(cashTaken),
    });
    cashTaken += (withoutDrip + add) * netYield;
    withDrip = (withDrip + add) * (1 + netYield) * growth;
    withoutDrip = (withoutDrip + add) * growth;
  }
  return rows;
};

/** Three evenly spaced years to show income for, ending at the horizon. */
const incomeYears = (horizon: number) =>
  Array.from(new Set([Math.max(1, Math.round(horizon / 3)), Math.max(1, Math.round((2 * horizon) / 3)), horizon]));
// #endregion calc

interface DividendReinvestmentCalculatorProps {
  initialPrincipal?: number;
  initialDividendYield?: number;
  initialStockAppreciation?: number;
  initialTimeHorizon?: number;
}

const DividendReinvestmentCalculator: React.FC<DividendReinvestmentCalculatorProps> = ({
  initialPrincipal: initialPrincipalProp,
  initialDividendYield: initialDividendYieldProp,
  initialStockAppreciation: initialStockAppreciationProp,
  initialTimeHorizon: initialTimeHorizonProp,
}) => {
  const [initialPrincipal, setInitialPrincipal] = useState<number>(initialPrincipalProp ?? 50000);
  const [annualContribution, setAnnualContribution] = useState<number>(12000);
  const [dividendYield, setDividendYield] = useState<number>(initialDividendYieldProp ?? 3);
  const [stockAppreciation, setStockAppreciation] = useState<number>(initialStockAppreciationProp ?? 6);
  const [timeHorizon, setTimeHorizon] = useState<number>(initialTimeHorizonProp ?? 30);
  const [taxRate, setTaxRate] = useState<number>(15);
  const [reinvestDividends, setReinvestDividends] = useState<boolean>(true);

  useEffect(() => {
    if (typeof initialPrincipalProp === 'number') {
      setInitialPrincipal(initialPrincipalProp);
    }
  }, [initialPrincipalProp]);

  useEffect(() => {
    if (typeof initialDividendYieldProp === 'number') {
      setDividendYield(initialDividendYieldProp);
    }
  }, [initialDividendYieldProp]);

  useEffect(() => {
    if (typeof initialStockAppreciationProp === 'number') {
      setStockAppreciation(initialStockAppreciationProp);
    }
  }, [initialStockAppreciationProp]);

  useEffect(() => {
    if (typeof initialTimeHorizonProp === 'number') {
      setTimeHorizon(initialTimeHorizonProp);
    }
  }, [initialTimeHorizonProp]);

  const chartData = useMemo(
    () => projectDrip(initialPrincipal, annualContribution, dividendYield, stockAppreciation, taxRate, timeHorizon),
    [annualContribution, dividendYield, initialPrincipal, stockAppreciation, taxRate, timeHorizon]
  );
  const final = chartData[chartData.length - 1];

  const formatCurrency = (value: number) =>
    `$${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

  const incomeForYear = (year: number) => {
    const row = chartData[Math.min(year, chartData.length - 1)];
    const base = reinvestDividends ? row.withDrip : row.withoutDrip;
    return (base * (dividendYield / 100) * (1 - taxRate / 100)) / 12;
  };

  const sliderClass =
    'w-full accent-emerald-400/80 bg-slate-800 h-2 rounded-full appearance-none cursor-pointer';

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-24">
      <header className="space-y-3">
        <p className="text-emerald-600 text-xs font-bold uppercase tracking-[0.3em]">Dividend Reinvestment</p>
        <ToolTitle className="text-4xl font-black text-slate-900">
          Dividend Reinvestment <span className="text-emerald-600">(DRIP)</span> Calculator
        </ToolTitle>
        <p className="text-slate-600 max-w-3xl">
          Compare reinvesting dividends with taking them in cash, using a yield, price growth, tax rate and time span you choose.
        </p>
      </header>

      <div className="grid lg:grid-cols-[360px_1fr] gap-8">
        <section className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl">
          <div>
            <label className="block text-xs uppercase tracking-[0.3em] text-slate-400">Initial Principal ($)</label>
            <div className="mt-3 flex items-baseline justify-between text-slate-200">
              <span className="text-2xl font-bold">{formatCurrency(initialPrincipal)}</span>
              <span className="text-xs text-slate-500">$0 - $500k</span>
            </div>
            <input aria-label="Initial Principal ($)"
              className={sliderClass}
              type="range"
              min={0}
              max={500000}
              step={1000}
              value={initialPrincipal}
              onChange={(event) => setInitialPrincipal(Number(event.target.value))}
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.3em] text-slate-400">Annual Contribution ($)</label>
            <div className="mt-3 flex items-baseline justify-between text-slate-200">
              <span className="text-2xl font-bold">{formatCurrency(annualContribution)}</span>
              <span className="text-xs text-slate-500">$0 - $100k</span>
            </div>
            <input aria-label="Annual Contribution ($)"
              className={sliderClass}
              type="range"
              min={0}
              max={100000}
              step={500}
              value={annualContribution}
              onChange={(event) => setAnnualContribution(Number(event.target.value))}
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.3em] text-slate-400">Dividend Yield (%)</label>
            <div className="mt-3 flex items-baseline justify-between text-slate-200">
              <span className="text-2xl font-bold">{dividendYield.toFixed(2)}%</span>
              <span className="text-xs text-slate-500">0% - 10%</span>
            </div>
            <input aria-label="Dividend Yield (%)"
              className={sliderClass}
              type="range"
              min={0}
              max={10}
              step={0.1}
              value={dividendYield}
              onChange={(event) => setDividendYield(Number(event.target.value))}
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.3em] text-slate-400">Share Price Growth (% a year)</label>
            <div className="mt-3 flex items-baseline justify-between text-slate-200">
              <span className="text-2xl font-bold">{stockAppreciation.toFixed(2)}%</span>
              <span className="text-xs text-slate-500">0% - 15%</span>
            </div>
            <input aria-label="Share Price Growth (% a year)"
              className={sliderClass}
              type="range"
              min={0}
              max={15}
              step={0.1}
              value={stockAppreciation}
              onChange={(event) => setStockAppreciation(Number(event.target.value))}
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.3em] text-slate-400">Time Horizon (Years)</label>
            <div className="mt-3 flex items-baseline justify-between text-slate-200">
              <span className="text-2xl font-bold">{timeHorizon} yrs</span>
              <span className="text-xs text-slate-500">1 - 40</span>
            </div>
            <input aria-label="Time Horizon (Years)"
              className={sliderClass}
              type="range"
              min={1}
              max={40}
              step={1}
              value={timeHorizon}
              onChange={(event) => setTimeHorizon(Number(event.target.value))}
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.3em] text-slate-400">Tax on Dividends (%)</label>
            <div className="mt-3 flex items-baseline justify-between text-slate-200">
              <span className="text-2xl font-bold">{taxRate.toFixed(1)}%</span>
              <span className="text-xs text-slate-500">0% - 37%</span>
            </div>
            <input aria-label="Tax on Dividends (%)"
              className={sliderClass}
              type="range"
              min={0}
              max={37}
              step={0.5}
              value={taxRate}
              onChange={(event) => setTaxRate(Number(event.target.value))}
            />
          </div>

          <div className="pt-4 border-t border-slate-800">
            <label className="block text-xs uppercase tracking-[0.3em] text-slate-400 mb-3">Show Income With Reinvesting?</label>
            <div className="flex gap-3">
              <button
                type="button"
                className={`flex-1 py-3 rounded-2xl text-sm font-bold transition ${
                  reinvestDividends
                    ? 'bg-emerald-500 text-slate-900'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
                onClick={() => setReinvestDividends(true)}
              >
                Yes
              </button>
              <button
                type="button"
                className={`flex-1 py-3 rounded-2xl text-sm font-bold transition ${
                  reinvestDividends
                    ? 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    : 'bg-rose-500 text-white'
                }`}
                onClick={() => setReinvestDividends(false)}
              >
                No
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">What Reinvesting Adds</p>
              <p className="mt-4 text-4xl font-black text-emerald-500">{formatCurrency(final.withDrip - final.withoutDrip - final.cashTaken)}</p>
              <p className="mt-3 text-sm text-slate-400">
                Extra value at year {final.year} from reinvesting, after counting the cash you would have received without it.
              </p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Value at Year {final.year}</p>
              <div className="mt-4 space-y-2 text-slate-200">
                <p className="text-lg font-semibold">
                  With DRIP: <span className="text-emerald-400">{formatCurrency(final.withDrip)}</span>
                </p>
                <p className="text-lg font-semibold">
                  Without DRIP: <span className="text-rose-400">{formatCurrency(final.withoutDrip)}</span>
                </p>
                <p className="text-sm text-slate-400">plus {formatCurrency(final.cashTaken)} of after-tax dividends taken as cash</p>
              </div>
              <p className="mt-3 text-sm text-slate-400">Calculated once a year at a constant yield and growth rate.</p>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl h-[360px]">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-4">Portfolio Value Over Time</p>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ left: 8, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f2937" />
                <XAxis dataKey="label" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={10}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `$${Number(value) / 1000}k`}
                />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ background: '#0f172a', border: '1px solid #1f2937', borderRadius: 12 }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Legend wrapperStyle={{ color: '#e2e8f0' }} />
                <Line
                  type="monotone"
                  dataKey="withDrip"
                  name="With DRIP"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="withoutDrip"
                  name="Without DRIP"
                  stroke="#f43f5e"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Monthly Dividend Income</p>
            <div className="mt-4 grid md:grid-cols-3 gap-4 text-slate-200">
              {incomeYears(final.year).map((year) => (
                <div key={year} className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Year {year}</p>
                  <p className="mt-2 text-2xl font-bold text-emerald-400">
                    {formatCurrency(incomeForYear(year))}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">After-tax dividends / month</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DividendReinvestmentCalculator;
