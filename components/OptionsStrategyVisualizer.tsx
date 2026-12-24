
import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import ToolSources from './ToolSources';
import { clampNumber } from '../lib/clamp-number';

type OptionType = 'call' | 'put';
type PositionType = 'long' | 'short';

interface OptionLeg {
  id: string;
  type: OptionType;
  position: PositionType;
  strike: number;
  premium: number;
  quantity: number;
}

// #region calc
type Leg = Omit<OptionLeg, 'id'>;
const SHARES = 100;
const side = (leg: Leg) => (leg.position === 'long' ? 1 : -1) * clampNumber(leg.quantity, 0, 1e5) * SHARES;
const strikeOf = (leg: Leg) => clampNumber(leg.strike, 0, 1e6);
const premiumOf = (leg: Leg) => clampNumber(leg.premium, 0, 1e6);

const intrinsic = (type: OptionType, price: number, strike: number) =>
  Math.max(type === 'call' ? price - strike : strike - price, 0);

/** Profit or loss in dollars if every leg is held to expiration. */
const payoffAtExpiry = (legs: Leg[], price: number) =>
  legs.reduce((sum, leg) => sum + side(leg) * (intrinsic(leg.type, price, strikeOf(leg)) - premiumOf(leg)), 0);

/**
 * The payoff is a set of straight lines joined at the strikes, so its extremes
 * and zero crossings can be solved exactly instead of read off the chart.
 */
const analyzePayoff = (legs: Leg[]) => {
  const kinks = Array.from(new Set([0, ...legs.map(strikeOf)])).sort((a, b) => a - b);
  const values = kinks.map((k) => payoffAtExpiry(legs, k));
  const slopeAbove = legs.reduce((sum, leg) => sum + (leg.type === 'call' ? side(leg) : 0), 0);
  const roots: number[] = [];
  kinks.forEach((k, i) => {
    const v = values[i];
    const last = i === kinks.length - 1;
    const next = last ? v + slopeAbove : values[i + 1];
    const slope = last ? slopeAbove : (next - v) / (kinks[i + 1] - k);
    const slopeBefore = i > 0 ? (v - values[i - 1]) / (k - kinks[i - 1]) : 0;
    if (Math.abs(v) < 1e-9) {
      if (slope !== 0 || slopeBefore !== 0) roots.push(k);
    } else if (slope !== 0) {
      const root = k - v / slope;
      if (root > k && (last || root < kinks[i + 1] - 1e-9)) roots.push(root);
    }
  });
  return {
    maxProfit: slopeAbove > 0 ? Infinity : Math.max(...values),
    maxLoss: slopeAbove < 0 ? -Infinity : Math.min(...values),
    breakevens: roots,
  };
};

/** Standard normal cumulative distribution (Abramowitz and Stegun 26.2.17, error below 0.0000001). */
const normalCdf = (x: number) => {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const tail =
    (Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI)) *
    t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x >= 0 ? 1 - tail : tail;
};

/** Black-Scholes value per share: European exercise, no dividends. */
const optionValue = (type: OptionType, price: number, strike: number, days: number, ivPct: number, ratePct: number) => {
  const years = clampNumber(days, 0, 3650) / 365;
  const spread = (clampNumber(ivPct, 0, 1000) / 100) * Math.sqrt(years);
  const discounted = strike * Math.exp((-clampNumber(ratePct, 0, 100) / 100) * years);
  if (spread === 0 || price <= 0 || strike <= 0) return Math.max(type === 'call' ? price - discounted : discounted - price, 0);
  const d1 = Math.log(price / discounted) / spread + spread / 2;
  const d2 = d1 - spread;
  return type === 'call'
    ? price * normalCdf(d1) - discounted * normalCdf(d2)
    : discounted * normalCdf(-d2) - price * normalCdf(-d1);
};

/** Theoretical profit or loss in dollars with `days` left. */
const profitBeforeExpiry = (legs: Leg[], price: number, days: number, ivPct: number, ratePct: number) =>
  legs.reduce(
    (sum, leg) => sum + side(leg) * (optionValue(leg.type, price, strikeOf(leg), days, ivPct, ratePct) - premiumOf(leg)),
    0
  );
// #endregion calc

interface StrategyTemplate {
  name: string;
  description: string;
  legs: Omit<OptionLeg, 'id'>[];
  category: 'bullish' | 'bearish' | 'neutral' | 'volatile';
}

const STRATEGY_TEMPLATES: Record<string, StrategyTemplate> = {
  longCall: {
    name: 'Long Call',
    description: 'Unlimited upside; the most you can lose is the premium.',
    category: 'bullish',
    legs: [{ type: 'call', position: 'long', strike: 150, premium: 5, quantity: 1 }]
  },
  bullCallSpread: {
    name: 'Bull Call Spread',
    description: 'Limited risk, limited profit. Buy lower strike, sell higher strike call.',
    category: 'bullish',
    legs: [
      { type: 'call', position: 'long', strike: 145, premium: 7, quantity: 1 },
      { type: 'call', position: 'short', strike: 155, premium: 3, quantity: 1 }
    ]
  },
  bearPutSpread: {
    name: 'Bear Put Spread',
    description: 'Limited risk bearish strategy. Buy higher strike, sell lower strike put.',
    category: 'bearish',
    legs: [
      { type: 'put', position: 'long', strike: 150, premium: 6, quantity: 1 },
      { type: 'put', position: 'short', strike: 140, premium: 2, quantity: 1 }
    ]
  },
  ironCondor: {
    name: 'Iron Condor',
    description: 'Sell a put spread and a call spread. Keeps the net premium if the price finishes between the two sold strikes.',
    category: 'neutral',
    legs: [
      { type: 'put', position: 'long', strike: 135, premium: 1, quantity: 1 },
      { type: 'put', position: 'short', strike: 145, premium: 3, quantity: 1 },
      { type: 'call', position: 'short', strike: 155, premium: 3, quantity: 1 },
      { type: 'call', position: 'long', strike: 165, premium: 1, quantity: 1 }
    ]
  },
  ironButterfly: {
    name: 'Iron Butterfly',
    description: 'Like an iron condor with both sold strikes in the middle: a bigger credit, a narrower profit zone.',
    category: 'neutral',
    legs: [
      { type: 'put', position: 'long', strike: 140, premium: 2, quantity: 1 },
      { type: 'put', position: 'short', strike: 150, premium: 6, quantity: 1 },
      { type: 'call', position: 'short', strike: 150, premium: 6, quantity: 1 },
      { type: 'call', position: 'long', strike: 160, premium: 2, quantity: 1 }
    ]
  },
  straddle: {
    name: 'Long Straddle',
    description: 'Buy a call and a put at the same strike. Profits from a large move in either direction.',
    category: 'volatile',
    legs: [
      { type: 'call', position: 'long', strike: 150, premium: 5, quantity: 1 },
      { type: 'put', position: 'long', strike: 150, premium: 5, quantity: 1 }
    ]
  },
  strangle: {
    name: 'Long Strangle',
    description: 'Cheaper than a straddle, but the price has to move further.',
    category: 'volatile',
    legs: [
      { type: 'call', position: 'long', strike: 155, premium: 3, quantity: 1 },
      { type: 'put', position: 'long', strike: 145, premium: 3, quantity: 1 }
    ]
  }
};

const OptionsStrategyVisualizer: React.FC = () => {
  const [stockPrice, setStockPrice] = useState<number>(150);
  const [legs, setLegs] = useState<OptionLeg[]>([
    { id: '1', type: 'call', position: 'long', strike: 150, premium: 5, quantity: 1 }
  ]);
  const [daysLeft, setDaysLeft] = useState<number>(30);
  const [impliedVol, setImpliedVol] = useState<number>(30); // % a year
  const [riskFree, setRiskFree] = useState<number>(4);
  const [selectedCategory, setSelectedCategory] = useState<string>('bullish');

  const loadStrategy = (templateKey: string) => {
    const template = STRATEGY_TEMPLATES[templateKey];
    const newLegs = template.legs.map((leg, idx) => ({
      ...leg,
      id: `${Date.now()}-${idx}`
    }));
    setLegs(newLegs);
  };

  const addLeg = () => {
    setLegs([...legs, {
      id: Date.now().toString(),
      type: 'call',
      position: 'long',
      strike: stockPrice,
      premium: 5,
      quantity: 1
    }]);
  };

  const updateLeg = (id: string, field: keyof OptionLeg, value: any) => {
    setLegs(current => current.map(leg => leg.id === id ? { ...leg, [field]: value } : leg));
  };

  const removeLeg = (id: string) => {
    if (legs.length > 1) setLegs(legs.filter(leg => leg.id !== id));
  };

  const chartData = useMemo(() => {
    const anchors = [...legs.map(strikeOf), ...(stockPrice > 0 ? [clampNumber(stockPrice, 0, 1e6)] : [])];
    const lo = Math.min(...anchors);
    const hi = Math.max(...anchors);
    const pad = Math.max((hi - lo) * 0.5, hi * 0.12, 1);
    const start = Math.max(0, lo - pad);
    const end = hi + pad;
    const grid = Array.from({ length: 121 }, (_, i) => start + ((end - start) * i) / 120);
    // Include the strikes themselves so the corners are drawn where they belong.
    const prices = Array.from(new Set([...grid, ...legs.map(strikeOf)])).sort((a, b) => a - b);
    return prices.map((price) => ({
      price: Number(price.toFixed(2)),
      plAtExpiry: Math.round(payoffAtExpiry(legs, price)),
      plNow: Math.round(profitBeforeExpiry(legs, price, daysLeft, impliedVol, riskFree)),
    }));
  }, [legs, stockPrice, daysLeft, impliedVol, riskFree]);

  const { maxProfit, maxLoss, breakevens } = useMemo(() => analyzePayoff(legs), [legs]);
  const plNowAtPrice = profitBeforeExpiry(legs, clampNumber(stockPrice, 0, 1e6), daysLeft, impliedVol, riskFree);
  const usd = (n: number) => `${n < 0 ? '-' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-24 px-4 md:px-0">
      {/* Header */}
      <header className="bg-white p-8 md:p-10 rounded-3xl md:rounded-[4rem] border border-slate-100 shadow-sm">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-indigo-600 text-white rounded-xl font-black text-xs shadow-lg">OPTIONS</span>
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter">
              Strategy <span className="text-indigo-600">Visualizer</span>
            </h1>
          </div>
          <p className="text-slate-500 max-w-3xl font-medium text-sm md:text-base leading-relaxed">
            Build multi-leg options strategies and see profit, loss and breakevens at expiration for one contract (100 shares) or many.
          </p>
        </div>
      </header>

      {/* Strategy Templates */}
      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-4">Quick Strategy Templates</h3>

        <div className="flex flex-wrap gap-2 mb-4">
          {(['bullish', 'bearish', 'neutral', 'volatile'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {Object.entries(STRATEGY_TEMPLATES)
            .filter(([_, template]) => template.category === selectedCategory)
            .map(([key, template]) => (
              <button
                key={key}
                onClick={() => loadStrategy(key)}
                className="text-left p-4 bg-slate-50 hover:bg-indigo-50 rounded-2xl border border-slate-200 hover:border-indigo-300 transition-all group"
              >
                <h4 className="text-sm font-black text-slate-900 mb-1 group-hover:text-indigo-600">
                  {template.name}
                </h4>
                <p className="text-[10px] text-slate-500 leading-relaxed">{template.description}</p>
                <div className="mt-2 text-[9px] font-bold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  Click to load →
                </div>
              </button>
            ))}
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Position Builder */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">Position Legs</h3>
              <button
                onClick={addLeg}
                className="px-4 py-2 bg-indigo-600 text-white text-[10px] font-black rounded-xl hover:bg-indigo-700 transition-all"
              >
                + Add Leg
              </button>
            </div>

            <div className="space-y-3">
              {legs.map(leg => (
                <div key={leg.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex justify-between items-center">
                    <select aria-label="Position and option type"
                      value={`${leg.position}-${leg.type}`}
                      onChange={(e) => {
                        const [pos, type] = e.target.value.split('-');
                        updateLeg(leg.id, 'position', pos);
                        updateLeg(leg.id, 'type', type);
                      }}
                      className="text-xs font-bold bg-white border border-slate-300 rounded-lg px-2 py-1"
                    >
                      <option value="long-call">Buy Call</option>
                      <option value="short-call">Sell Call</option>
                      <option value="long-put">Buy Put</option>
                      <option value="short-put">Sell Put</option>
                    </select>
                    {legs.length > 1 && (
                      <button
                        onClick={() => removeLeg(leg.id)}
                        className="text-red-500 hover:text-red-700 text-sm font-bold"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <label className="space-y-1">
                      <span className="text-[9px] text-slate-500 font-bold uppercase">Strike</span>
                      <input
                        type="number" inputMode="decimal"
                        value={leg.strike}
                        onChange={(e) => updateLeg(leg.id, 'strike', Number(e.target.value))}
                        className="w-full px-2 py-1.5 text-sm font-bold bg-white border border-slate-300 rounded-lg"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-[9px] text-slate-500 font-bold uppercase">Premium</span>
                      <input
                        type="number" inputMode="decimal"
                        step="0.1"
                        value={leg.premium}
                        onChange={(e) => updateLeg(leg.id, 'premium', Number(e.target.value))}
                        className="w-full px-2 py-1.5 text-sm font-bold bg-white border border-slate-300 rounded-lg"
                      />
                    </label>
                  </div>

                  <label className="space-y-1">
                    <span className="text-[9px] text-slate-500 font-bold uppercase">Quantity (Contracts)</span>
                    <input
                      type="number" inputMode="decimal"
                      value={leg.quantity}
                      onChange={(e) => updateLeg(leg.id, 'quantity', Number(e.target.value))}
                      className="w-full px-2 py-1.5 text-sm font-bold bg-white border border-slate-300 rounded-lg"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>


          {/* Risk Metrics */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 space-y-3">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">At Expiration</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-600">Most You Can Make</span>
                <span className="text-sm font-black text-slate-900">
                  {maxProfit === Infinity ? 'Unlimited' : usd(maxProfit)}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-600">Most You Can Lose</span>
                <span className={`text-sm font-black ${maxLoss === -Infinity ? 'text-red-600' : 'text-slate-900'}`}>
                  {maxLoss === -Infinity ? 'Unlimited' : usd(maxLoss)}
                </span>
              </div>
              {breakevens.length > 0 && (
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs font-bold text-slate-600">Breakeven{breakevens.length > 1 ? 's' : ''}</span>
                  <span className="text-sm font-black text-indigo-600">
                    {breakevens.map(b => `$${b.toFixed(2)}`).join(', ')}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Chart */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100">
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">Profit/Loss Diagram</h3>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-500">Current Price:</span>
                    <input
                      type="number" inputMode="decimal"
                      value={stockPrice}
                      onChange={(e) => setStockPrice(Number(e.target.value))}
                      className="w-20 px-2 py-1 text-sm font-bold bg-slate-50 border border-slate-300 rounded-lg"
                    />
                  </label>
                </div>
              </div>

              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis
                      dataKey="price"
                      type="number"
                      domain={['dataMin', 'dataMax']}
                      tickFormatter={(value) => `$${Math.round(Number(value))}`}
                      stroke="#94a3b8"
                      fontSize={11}
                      label={{ value: 'Stock Price', position: 'insideBottom', offset: -5, fontSize: 10, fontWeight: 700 }}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      fontSize={11}
                      label={{ value: 'Profit/Loss ($)', angle: -90, position: 'insideLeft', fontSize: 10, fontWeight: 700 }}
                    />
                    <Tooltip
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      formatter={(value: any, name: any) => [usd(Number(value)), name]}
                      labelFormatter={(value) => `Stock at $${value}`}
                    />
                    <ReferenceLine y={0} stroke="#64748b" strokeWidth={2} strokeDasharray="5 5" />
                    <ReferenceLine x={stockPrice} stroke="#6366f1" strokeWidth={2} label={{ value: 'Current', position: 'top', fontSize: 10, fontWeight: 700 }} />
                    <Line type="linear" dataKey="plAtExpiry" stroke="#10b981" strokeWidth={3} dot={false} name="At expiration" />
                    {daysLeft > 0 && (
                      <Line type="monotone" dataKey="plNow" stroke="#f59e0b" strokeWidth={2} dot={false} strokeDasharray="5 5" name={`With ${daysLeft} days left`} />
                    )}
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-500">Before expiration (dashed line)</h4>
                <div className="grid sm:grid-cols-3 gap-4">
                  <label className="space-y-1">
                    <span className="text-[10px] text-slate-500 font-bold">Days left: {daysLeft}</span>
                    <input type="range" min="0" max="365" step="1" value={daysLeft} onChange={(e) => setDaysLeft(Number(e.target.value))} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500" />
                  </label>
                  <label className="space-y-1">
                    <span className="text-[10px] text-slate-500 font-bold">Implied volatility: {impliedVol}% a year</span>
                    <input type="range" min="5" max="150" step="1" value={impliedVol} onChange={(e) => setImpliedVol(Number(e.target.value))} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500" />
                  </label>
                  <label className="space-y-1">
                    <span className="text-[10px] text-slate-500 font-bold">Interest rate: {riskFree}%</span>
                    <input type="range" min="0" max="10" step="0.25" value={riskFree} onChange={(e) => setRiskFree(Number(e.target.value))} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500" />
                  </label>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  With the stock at {usd(stockPrice)} and {daysLeft} days left, the position would show about <strong>{usd(plNowAtPrice)}</strong> by the
                  Black-Scholes formula, using one volatility for every leg and no dividends. Lower the volatility to see what a drop after earnings does.
                </p>
              </div>
            </div>
          </div>

          {/* Educational Section */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-8 rounded-3xl text-white">
            <h3 className="text-sm font-black text-indigo-300 uppercase tracking-wider mb-4">Reading the Chart</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h4 className="text-xs font-black text-white uppercase">Solid line</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Profit or loss if you hold every leg to expiration. Spreads flatten out on both sides because the bought option caps the sold one. A sold call with nothing against it keeps falling: its loss has no limit.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-xs font-black text-white uppercase">Dashed line</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  An estimate of the profit or loss with time left. Slide the days down to watch time value drain away, and the volatility up or down to see how much of the premium depends on it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'OCC: Equity options product specifications (100 shares per contract, American-style exercise)', url: 'https://www.theocc.com/clearance-and-settlement/clearing/equity-options-product-specifications' },
          { label: 'FINRA: Options (what buyers and sellers can lose)', url: 'https://www.finra.org/investors/investing/investment-products/options' },
        ]}
      />
    </div>
  );
};

export default OptionsStrategyVisualizer;
