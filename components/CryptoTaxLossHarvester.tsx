import React, { useMemo, useState } from 'react';
import CalculatorFAQ from './CalculatorFAQ';
import { ToolType } from '../types';
import { computeHarvest, holdingPeriod } from '../lib/crypto-loss';

type AssetRow = {
  id: string;
  assetName: string;
  purchasePrice: number;
  currentPrice: number;
  quantity: number;
  purchaseDate: string; // ISO date string
};

interface CryptoTaxLossHarvesterProps {
  onNavigate?: (tool: ToolType) => void;
}

// Federal marginal rates: ordinary income and short-term gains
const FEDERAL_TAX_BRACKETS = [
  { rate: 0.10, label: '10%' },
  { rate: 0.12, label: '12%' },
  { rate: 0.22, label: '22%' },
  { rate: 0.24, label: '24%' },
  { rate: 0.32, label: '32%' },
  { rate: 0.35, label: '35%' },
  { rate: 0.37, label: '37%' },
];

// Long-term capital gains rates
const LONG_TERM_TAX_BRACKETS = [
  { rate: 0.00, label: '0%' },
  { rate: 0.15, label: '15%' },
  { rate: 0.20, label: '20%' },
];

const CryptoTaxLossHarvester: React.FC<CryptoTaxLossHarvesterProps> = () => {
  const [rows, setRows] = useState<AssetRow[]>([
    {
      id: 'row-1',
      assetName: 'BTC',
      purchasePrice: 48000,
      currentPrice: 42000,
      quantity: 0.5,
      purchaseDate: '2024-03-15',
    },
  ]);
  const [federalTaxBracket, setFederalTaxBracket] = useState<number>(0.22);
  const [longTermRate, setLongTermRate] = useState<number>(0.15);
  const [stateRate, setStateRate] = useState<number>(0);
  const [shortTermGains, setShortTermGains] = useState<number>(0);
  const [longTermGains, setLongTermGains] = useState<number>(0);
  const updateRow = (id: string, field: keyof AssetRow, value: string) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              [field]: field === 'assetName' || field === 'purchaseDate' ? value : Number(value),
            }
          : row,
      ),
    );
  };

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}`,
        assetName: '',
        purchasePrice: 0,
        currentPrice: 0,
        quantity: 0,
        purchaseDate: new Date().toISOString().split('T')[0],
      },
    ]);
  };

  const deleteRow = (id: string) => {
    if (rows.length === 1) {
      alert('You must have at least one row.');
      return;
    }
    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  const calculations = useMemo(() => {
    const today = new Date();
    const rowData = rows.map((row) => {
      const quantity = Math.max(0, row.quantity || 0);
      const loss = Math.max(0, ((row.purchasePrice || 0) - (row.currentPrice || 0)) * quantity);
      return { ...row, loss, holdingPeriod: holdingPeriod(row.purchaseDate, today) };
    });
    const sum = (longTerm: boolean) =>
      rowData.filter((row) => row.holdingPeriod.isLongTerm === longTerm).reduce((total, row) => total + row.loss, 0);
    const shortTermLoss = sum(false);
    const longTermLoss = sum(true);

    // Netting follows Schedule D (lib/crypto-loss.ts): losses offset gains
    // first, then up to $3,000 of other income, and the rest carries forward.
    const harvest = computeHarvest({
      shortTermLoss,
      longTermLoss,
      shortTermGains,
      longTermGains,
      ordinaryRate: federalTaxBracket,
      longTermRate,
      stateRate: Math.min(20, Math.max(0, stateRate || 0)) / 100,
    });
    return { rowData, shortTermLoss, longTermLoss, ...harvest };
  }, [rows, federalTaxBracket, longTermRate, stateRate, shortTermGains, longTermGains]);

  const formatCurrency = (value: number) =>
    value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-24 animate-in fade-in duration-500">
      <header className="space-y-4">
        <p className="text-emerald-500 text-xs font-bold uppercase tracking-[0.3em]">Tax year 2026</p>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900">
          Crypto <span className="text-emerald-500">Tax Loss Harvesting Calculator</span>
        </h1>
        <p className="text-slate-600 max-w-3xl text-lg font-medium">
          Enter positions that are down and any gains you have already taken this year. The calculator nets them the way
          Schedule D does and shows the 2026 tax saved and the loss left to carry forward. The numbers in the table are an example.
        </p>
      </header>

      {/* Wash sale status */}
      <div className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-8 space-y-4">
        <h2 className="text-2xl font-black text-slate-900">Can you sell and buy straight back?</h2>
        <p className="text-slate-700 text-lg font-medium leading-relaxed">
          Under the law in force in late December 2026, yes for coins you own directly. The wash sale rule (section 1091) covers &quot;stock or securities&quot;, and the IRS treats ordinary crypto as property. It does apply to tokenized stocks and other tokens that are securities.
        </p>
        <p className="text-slate-700 font-medium leading-relaxed">
          <strong>A pending bill could change that backwards in time.</strong> H.R. 10357 would extend the rule to traded digital assets. The House Ways and Means Committee approved it on September 16, 2026, and as approved it would reach sales after September 14, 2026. It is not law. If you want the loss to stand either way, wait 31 days before buying the same coin again. <a href="/blog/no-wash-sale-rule-crypto-tax-loss-harvesting/" className="text-indigo-600 font-semibold hover:underline">Details and options</a>.
        </p>
      </div>

      {/* Portfolio Loss Table */}
      <section className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold">Your Positions</p>
            <p className="text-sm text-slate-500 mt-1">Purchase price and current price are per coin. The date sets short-term or long-term, as if you sold today.</p>
          </div>
          <button
            type="button"
            onClick={addRow}
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-widest transition-colors"
          >
            + Add Asset
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] tracking-[0.2em]">
              <tr>
                <th className="text-left px-6 py-3 font-bold">Asset</th>
                <th className="text-left px-6 py-3 font-bold">Purchase Date</th>
                <th className="text-right px-6 py-3 font-bold">Purchase Price</th>
                <th className="text-right px-6 py-3 font-bold">Current Price</th>
                <th className="text-right px-6 py-3 font-bold">Quantity</th>
                <th className="text-right px-6 py-3 font-bold">Holding Period</th>
                <th className="text-right px-6 py-3 font-bold">Loss</th>
                <th className="text-center px-6 py-3 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {calculations.rowData.map((row) => {
                return (
                  <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <input aria-label="Coin"
                        value={row.assetName}
                        onChange={(event) => updateRow(row.id, 'assetName', event.target.value)}
                        placeholder="BTC, ETH, SOL..."
                        className="w-32 bg-transparent border border-slate-200 rounded-xl px-3 py-2 font-bold text-slate-700 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <input aria-label="Purchase date"
                        type="date"
                        value={row.purchaseDate}
                        onChange={(event) => updateRow(row.id, 'purchaseDate', event.target.value)}
                        className="w-40 bg-transparent border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <input aria-label="Purchase price ($)"
                        type="number" inputMode="decimal"
                        value={row.purchasePrice}
                        onChange={(event) => updateRow(row.id, 'purchasePrice', event.target.value)}
                        className="w-32 text-right bg-transparent border border-slate-200 rounded-xl px-3 py-2 font-semibold focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <input aria-label="Current price ($)"
                        type="number" inputMode="decimal"
                        value={row.currentPrice}
                        onChange={(event) => updateRow(row.id, 'currentPrice', event.target.value)}
                        className="w-32 text-right bg-transparent border border-slate-200 rounded-xl px-3 py-2 font-semibold focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <input aria-label="Quantity"
                        type="number" inputMode="decimal"
                        step="0.0001"
                        value={row.quantity}
                        onChange={(event) => updateRow(row.id, 'quantity', event.target.value)}
                        className="w-28 text-right bg-transparent border border-slate-200 rounded-xl px-3 py-2 font-semibold focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex flex-col items-end">
                        <span className="font-bold text-slate-700">{row.holdingPeriod.days} days</span>
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full mt-1 ${
                          row.holdingPeriod.isLongTerm
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}>
                          {row.holdingPeriod.isLongTerm ? 'Long-Term' : 'Short-Term'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-slate-700">
                      {formatCurrency(row.loss)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => deleteRow(row.id)}
                        className="px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Delete row"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 text-[180px] text-white/5 font-black">Σ</div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold mb-3">Total Unrealized Loss</p>
          <p className="text-5xl font-black text-emerald-400 mb-4">
            {formatCurrency(calculations.totalLoss)}
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-orange-300 font-semibold">Short-Term:</span>
              <span className="text-white font-bold">{formatCurrency(calculations.shortTermLoss)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-300 font-semibold">Long-Term:</span>
              <span className="text-white font-bold">{formatCurrency(calculations.longTermLoss)}</span>
            </div>
          </div>
        </div>

        <div className="bg-white border-2 border-emerald-200 rounded-3xl p-8 shadow-sm space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold mb-3">Estimated 2026 Tax Saved</p>
            <p className="text-4xl font-black text-emerald-600">
              {formatCurrency(calculations.totalSavings)}
            </p>
            <p className="text-xs text-slate-500 mt-2">Federal {formatCurrency(calculations.federalSavings)} + state {formatCurrency(calculations.stateSavings)}</p>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold mb-3">Where the loss goes</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600 font-medium">Against this year&apos;s gains:</span>
                <span className="font-bold text-emerald-600">{formatCurrency(calculations.offsetsGains)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 font-medium">Against other income:</span>
                <span className="font-bold text-emerald-600">{formatCurrency(calculations.offsetsIncome)}</span>
              </div>
              {calculations.carryforward > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-600 font-medium">Carried to 2027:</span>
                  <span className="font-bold text-blue-600">{formatCurrency(calculations.carryforward)}</span>
                </div>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-3 italic">
              Losses cancel gains first. After that, up to $3,000 a year ($1,500 if married filing separately; not modeled) reduces other income.
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold mb-3">Your Tax Rates</p>
            <div className="text-sm text-slate-600 mb-3 font-medium">Income and short-term gains:</div>
            <div className="grid grid-cols-4 gap-2 mb-4">
              {FEDERAL_TAX_BRACKETS.map((bracket) => (
                <button
                  key={bracket.rate}
                  type="button"
                  onClick={() => setFederalTaxBracket(bracket.rate)}
                  className={`py-2 rounded-lg text-xs font-bold transition-all ${
                    federalTaxBracket === bracket.rate
                      ? 'bg-orange-500 text-white shadow-lg scale-105'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {bracket.label}
                </button>
              ))}
            </div>

            <div className="text-sm text-slate-600 mb-3 font-medium">Long-term gains (held over one year):</div>
            <div className="grid grid-cols-3 gap-2">
              {LONG_TERM_TAX_BRACKETS.map((bracket) => (
                <button
                  key={bracket.rate}
                  type="button"
                  onClick={() => setLongTermRate(bracket.rate)}
                  className={`py-2 rounded-lg text-xs font-bold transition-all ${
                    longTermRate === bracket.rate
                      ? 'bg-blue-500 text-white shadow-lg scale-105'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {bracket.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {[
              { label: 'Short-term gains taken in 2026 ($)', value: shortTermGains, set: setShortTermGains },
              { label: 'Long-term gains taken in 2026 ($)', value: longTermGains, set: setLongTermGains },
              { label: 'State income tax rate (%)', value: stateRate, set: setStateRate },
            ].map((f) => (
              <label key={f.label} className="block text-xs text-slate-500 font-bold">
                {f.label}
                <input
                  type="number" inputMode="decimal"
                  min="0"
                  value={f.value}
                  onChange={(event) => f.set(Number(event.target.value))}
                  className="mt-1 w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:ring-2 focus:ring-emerald-500"
                />
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Explainer */}
      <section className="mt-16 pt-12 border-t border-slate-200 space-y-12">
        <header className="max-w-3xl">
          <h2 className="text-4xl font-black text-slate-900 leading-tight">
            What a crypto loss is <span className="text-emerald-600">worth</span>
          </h2>
          <p className="text-slate-600 mt-4 text-lg font-medium leading-relaxed">
            The value of a loss depends on what it cancels, not on how long you held the coin. That is why the calculator asks for the gains you have already taken this year.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <h3 className="text-xl font-black text-slate-900 border-l-4 border-emerald-600 pl-6">1. Losses meet gains</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium pl-6">
              Short-term losses cancel short-term gains and long-term losses cancel long-term gains. If one side is still negative it is set against the other. Cancelling a short-term gain saves your income tax rate (10% to 37%); cancelling a long-term gain saves 0%, 15% or 20%. Gains on stocks and most NFTs count too.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-black text-slate-900 border-l-4 border-blue-600 pl-6">2. Then $3,000 of income</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium pl-6">
              If losses are bigger than gains, up to $3,000 of the rest reduces wages and other income at your ordinary rate, whether the loss was short-term or long-term. In the 22% bracket that is worth $660 of federal tax.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-black text-slate-900 border-l-4 border-purple-600 pl-6">3. The rest waits</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium pl-6">
              Anything left carries forward with no expiry date and keeps its short-term or long-term character. If you buy back at a lower price, your future gain is larger, so part of the saving is a delay rather than a cut.
            </p>
          </div>
        </div>
      </section>

      {/* How to Report */}
      <section className="bg-white border border-slate-200 rounded-3xl p-10 space-y-6">
        <h2 className="text-2xl font-black text-slate-900">Reporting the sale on your 2026 return</h2>
        <ol className="list-decimal pl-6 space-y-3 text-sm text-slate-600 leading-relaxed">
          <li><strong>Sell by December 31, 2026</strong> for the loss to count on the 2026 return. Moving coins between your own wallets is not a sale.</li>
          <li><strong>Form 8949:</strong> list each sale with the dates, proceeds, cost basis and gain or loss, short-term and long-term separately. Brokers report sales to you and the IRS on Form 1099-DA; check their basis figure against your own records.</li>
          <li><strong>Schedule D:</strong> carry the totals over. The net loss allowed (up to $3,000) goes to Form 1040.</li>
          <li><strong>Next year:</strong> the unused loss goes on the 2027 Schedule D as a short-term or long-term carryover.</li>
          <li><strong>Form 1040 question:</strong> answer &quot;Yes&quot; to the digital asset question if you sold or exchanged any.</li>
        </ol>
      </section>

      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl p-8 border border-emerald-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <a href="/blog/no-wash-sale-rule-crypto-tax-loss-harvesting/" className="text-left bg-white rounded-2xl p-6 border border-emerald-200 hover:shadow-lg transition-all">
            <h3 className="font-bold text-slate-900 mb-2">Crypto wash sale rule in 2026</h3>
            <p className="text-sm text-slate-600">What is law, what the pending bill would change, and three ways to handle it.</p>
          </a>
          <a href="/blog/tax-brackets-explained-2025/" className="text-left bg-white rounded-2xl p-6 border border-emerald-200 hover:shadow-lg transition-all">
            <h3 className="font-bold text-slate-900 mb-2">Tax brackets 2026</h3>
            <p className="text-sm text-slate-600">Find the rate your first $3,000 of net loss is worth.</p>
          </a>
          <a href="/quarterly-estimated-tax-calculator/" className="text-left bg-white rounded-2xl p-6 border border-emerald-200 hover:shadow-lg transition-all">
            <h3 className="font-bold text-slate-900 mb-2">Quarterly Tax Calculator</h3>
            <p className="text-sm text-slate-600">Estimated payments on self-employment income. It does not include capital gains.</p>
          </a>
          <a href="/salary-tax-estimator/" className="text-left bg-white rounded-2xl p-6 border border-emerald-200 hover:shadow-lg transition-all">
            <h3 className="font-bold text-slate-900 mb-2">Salary Calculator</h3>
            <p className="text-sm text-slate-600">Find your federal bracket from a salary.</p>
          </a>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="Crypto Tax Loss Harvester"
        calculatorUrl="https://quantcurb.com/crypto-tax-loss-harvester/"
        faqs={[
          {
            question: "Does the wash sale rule apply to cryptocurrency?",
            answer: "Not to coins you hold directly, under the law in force in late December 2026: section 1091 covers stock and securities. It does cover tokenized securities. H.R. 10357, approved by the House Ways and Means Committee on September 16, 2026, would extend it to traded digital assets for sales after September 14, 2026. It had not become law when we checked on December 24, 2026."
          },
          {
            question: "How is the tax saving calculated?",
            answer: "The calculator works out the tax on your year's net gains with and without the loss, and the difference is the saving. For example, a $10,000 loss with no gains in the 22% bracket saves $660 this year (22% of $3,000) and carries $7,000 forward. The same loss against $10,000 of long-term gains taxed at 15% saves $1,500."
          },
          {
            question: "Is my crypto short-term or long-term?",
            answer: "Long-term means held for more than one year. The IRS counts from the day after you bought to the day you sell, so coins bought on December 24, 2025 become long-term if sold on December 25, 2026 or later. One year or less is short-term."
          },
          {
            question: "Which coins am I selling if I bought at different prices?",
            answer: "If you do not choose, the earliest units in that wallet or account are treated as sold first. You can pick a higher-cost lot instead if you identify it in your records no later than the time of the sale. For example, with lots bought at $30,000, $40,000 and $50,000 and a price of $35,000, selling the $50,000 lot gives a $15,000 loss, while the oldest lot would give a $5,000 gain. For coins held at a broker, choosing in your own records is temporary relief for sales through December 31, 2026 (IRS Notice 2026-20)."
          },
          {
            question: "Can crypto losses offset stock or NFT gains?",
            answer: "Yes. Crypto, stocks and NFTs held as investments are all capital assets, so the results meet on Schedule D. Some NFTs may be collectibles, whose long-term gains are taxed at up to 28%; the calculator does not model that rate."
          },
          {
            question: "What does the calculator leave out?",
            answer: "The 3.8% net investment income tax, the 28% collectibles rate, the $1,500 limit for married people filing separately, earlier years' carryovers, trading fees, and states with their own rules for capital losses. It assumes one tax rate for the whole amount."
          }
        ]}
      />
    </div>
  );
};

export default CryptoTaxLossHarvester;
