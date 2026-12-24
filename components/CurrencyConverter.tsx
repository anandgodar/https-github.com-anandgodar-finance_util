import React, { useMemo, useState } from 'react';
import CalculatorFAQ from './CalculatorFAQ';
import ToolSources from './ToolSources';
import { clampNumber } from '../lib/clamp-number';

/**
 * Reference rates are typed in by hand from the Federal Reserve H.10 release and
 * are NOT live. When updating: copy the noon New York rates, change RATE_DATE,
 * and keep AUD, EUR, GBP and NZD inverted (H.10 quotes those in dollars per unit).
 */
const RATE_DATE = 'December 18, 2026';

const CURRENCIES = [
  { code: 'USD', name: 'US dollar', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', name: 'British pound', flag: '🇬🇧' },
  { code: 'JPY', name: 'Japanese yen', flag: '🇯🇵' },
  { code: 'INR', name: 'Indian rupee', flag: '🇮🇳' },
  { code: 'AUD', name: 'Australian dollar', flag: '🇦🇺' },
  { code: 'CAD', name: 'Canadian dollar', flag: '🇨🇦' },
  { code: 'CHF', name: 'Swiss franc', flag: '🇨🇭' },
  { code: 'CNY', name: 'Chinese yuan', flag: '🇨🇳' },
  { code: 'SGD', name: 'Singapore dollar', flag: '🇸🇬' },
  { code: 'AED', name: 'UAE dirham', flag: '🇦🇪' },
  { code: 'HKD', name: 'Hong Kong dollar', flag: '🇭🇰' },
  { code: 'NZD', name: 'New Zealand dollar', flag: '🇳🇿' },
  { code: 'BRL', name: 'Brazilian real', flag: '🇧🇷' },
  { code: 'MXN', name: 'Mexican peso', flag: '🇲🇽' },
];

// #region calc
/** Units of each currency per one US dollar. */
const PER_USD: Record<string, number> = {
  USD: 1,
  EUR: 1 / 1.0693,
  GBP: 1 / 1.2787,
  JPY: 161.67,
  INR: 92.31,
  AUD: 1 / 0.6475,
  CAD: 1.4418,
  CHF: 0.8683,
  CNY: 6.703,
  SGD: 1.302,
  AED: 3.6725, // central bank rate, December 14, 2026; not in H.10
  HKD: 7.8334,
  NZD: 1 / 0.5363,
  BRL: 5.6691,
  MXN: 20.064,
};

const referenceRate = (from: string, to: string) => PER_USD[to] / PER_USD[from];

/** What arrives after a flat fee (taken in the sending currency) and a percentage markup on the rate. */
const convert = (rawAmount: number, rate: number, rawMarkup: number, rawFee: number) => {
  const amount = clampNumber(rawAmount, 0, 1e12);
  const fee = Math.min(amount, clampNumber(rawFee, 0, 1e12));
  const markup = clampNumber(rawMarkup, 0, 100) / 100;
  const atReference = amount * rate;
  const received = (amount - fee) * rate * (1 - markup);
  return { atReference, received, costInTarget: atReference - received, costPct: amount > 0 ? (1 - (1 - fee / amount) * (1 - markup)) * 100 : 0 };
};
// #endregion calc

const rateText = (rate: number) =>
  rate.toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: rate < 0.1 ? 6 : 4 });

const inputCls = 'w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-black text-xl text-slate-900';
const labelCls = 'block text-xs font-bold text-slate-500 mb-2';

const CurrencyConverter: React.FC = () => {
  const [amount, setAmount] = useState<number>(1000);
  const [base, setBase] = useState<string>('USD');
  const [target, setTarget] = useState<string>('EUR');
  const [ownRate, setOwnRate] = useState<string>('');
  const [markup, setMarkup] = useState<number>(3);
  const [fee, setFee] = useState<number>(0);

  const reference = referenceRate(base, target);
  const typedRate = Number(ownRate);
  const usingOwnRate = ownRate !== '' && Number.isFinite(typedRate) && typedRate > 0;
  const rate = usingOwnRate ? typedRate : reference;
  const result = useMemo(() => convert(amount, rate, markup, fee), [amount, rate, markup, fee]);

  const money = (n: number, code: string) =>
    `${n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 })} ${code}`;
  const pick = (from: string, to: string) => {
    setBase(from);
    setTarget(to);
    setOwnRate('');
  };

  return (
    <article className="max-w-6xl mx-auto space-y-10 pb-24">
      <header className="bg-white p-8 md:p-12 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight">
            Currency <span className="text-sky-600">Converter</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium leading-relaxed">
            Convert an amount and see what a rate markup and a transfer fee take out of it. The built-in rates are fixed reference
            rates from {RATE_DATE}. They do not update, so for a real transfer type in today&apos;s rate.
          </p>
        </div>
        <div className="bg-slate-900 px-8 py-8 rounded-[2.5rem] text-white min-w-[280px]">
          <p className="text-[10px] font-black uppercase tracking-widest text-sky-400 mb-2">
            {usingOwnRate ? 'Rate you entered' : `Reference rate, ${RATE_DATE}`}
          </p>
          <p className="text-3xl font-black tracking-tighter">1 {base} =</p>
          <p className="text-4xl font-black tracking-tighter text-sky-400">
            {rateText(rate)} <span className="text-xl text-slate-300">{target}</span>
          </p>
        </div>
      </header>

      <div className="grid lg:grid-cols-2 gap-8">
        <section className="bg-white rounded-[3rem] border border-slate-200 p-8 space-y-6">
          <h2 className="text-xl font-black text-slate-900">Your transfer</h2>
          <label className="block">
            <span className={labelCls}>Amount you send ({base})</span>
            <input type="number" inputMode="decimal" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className={inputCls} />
          </label>
          <div className="grid grid-cols-[1fr_auto_1fr] gap-3 items-end">
            <label className="block">
              <span className={labelCls}>From</span>
              <select value={base} onChange={(e) => pick(e.target.value, target)} className={inputCls}>
                {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.code}</option>)}
              </select>
            </label>
            <button
              type="button"
              onClick={() => pick(target, base)}
              className="p-4 rounded-2xl bg-slate-900 text-white font-black text-xl"
              aria-label="Swap currencies"
            >
              ⇄
            </button>
            <label className="block">
              <span className={labelCls}>To</span>
              <select value={target} onChange={(e) => pick(base, e.target.value)} className={inputCls}>
                {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.code}</option>)}
              </select>
            </label>
          </div>
          <label className="block">
            <span className={labelCls}>Today&apos;s mid-market rate, {target} per {base} (optional)</span>
            <input
              type="number" inputMode="decimal" step="any"
              value={ownRate}
              onChange={(e) => setOwnRate(e.target.value)}
              placeholder={rateText(reference)}
              className={inputCls}
            />
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className={labelCls}>Provider&apos;s rate markup (%)</span>
              <input type="number" inputMode="decimal" step="0.1" value={markup} onChange={(e) => setMarkup(Number(e.target.value))} className={inputCls} />
            </label>
            <label className="block">
              <span className={labelCls}>Flat fee ({base})</span>
              <input type="number" inputMode="decimal" value={fee} onChange={(e) => setFee(Number(e.target.value))} className={inputCls} />
            </label>
          </div>
          <p className="text-xs text-slate-500">The 3% markup is only an example. Use the steps below to work out your provider&apos;s real one.</p>
        </section>

        <section className="bg-slate-900 rounded-[3rem] text-white p-8 space-y-6">
          <h2 className="text-xl font-black">Result</h2>
          <div>
            <p className="text-sm font-bold text-slate-400">With no markup and no fee</p>
            <p className="text-4xl font-black tracking-tight break-words">{money(result.atReference, target)}</p>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400">After your provider&apos;s markup and fee</p>
            <p className="text-4xl font-black tracking-tight text-sky-400 break-words">{money(result.received, target)}</p>
          </div>
          <div className="pt-6 border-t border-white/10">
            <p className="text-sm font-bold text-slate-400">Cost of converting</p>
            <p className="text-2xl font-black text-rose-400 break-words">
              {money(result.costInTarget, target)} <span className="text-base text-slate-300">({result.costPct.toFixed(2)}% of what you send)</span>
            </p>
          </div>
        </section>
      </div>

      <section className="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
        <h2 className="text-2xl font-black text-slate-900">Reference rates for one US dollar, {RATE_DATE}</h2>
        <p className="text-slate-600 font-medium leading-relaxed max-w-3xl">
          Noon buying rates in New York from the Federal Reserve&apos;s H.10 release. The UAE dirham is not in that release; its
          3.6725 is the UAE central bank&apos;s published rate for December 14, 2026. Rates between two other currencies are worked out through the dollar.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-300 text-slate-900">
                <th className="py-2 pr-4">Currency</th><th className="py-2 pr-4">1 USD buys</th><th className="py-2 pr-4">1 unit in USD</th><th className="py-2"></th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {CURRENCIES.filter((c) => c.code !== 'USD').map((c) => (
                <tr key={c.code} className="border-b border-slate-100">
                  <td className="py-2 pr-4">{c.flag} {c.name} ({c.code})</td>
                  <td className="py-2 pr-4">{rateText(referenceRate('USD', c.code))}</td>
                  <td className="py-2 pr-4">{rateText(referenceRate(c.code, 'USD'))}</td>
                  <td className="py-2">
                    <button type="button" onClick={() => pick('USD', c.code)} className="text-sky-700 font-bold hover:underline">Convert</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-4">
        <h2 className="text-2xl font-black text-slate-900">How to find your provider&apos;s real markup</h2>
        <ol className="list-decimal pl-6 space-y-2 text-slate-700 font-medium leading-relaxed">
          <li>Look up the mid-market rate for the pair at the moment you get the quote. That is the midpoint between the buying and selling prices banks quote each other.</li>
          <li>Ask the provider how much will arrive, not just the rate, and divide it by the amount left after any flat fee. That is the rate you are really getting.</li>
          <li>Markup = 1 minus (your rate / mid-market rate).</li>
        </ol>
        <p className="text-slate-700 font-medium leading-relaxed">
          <strong>Example:</strong> you send $1,000, the provider charges a $5 fee and 900 euros arrive. Your rate is 900 / 995 = 0.9045. At a
          mid-market rate of 0.9352 the markup is 1 - 0.9045 / 0.9352 = 3.3%. The full amount at the mid-market rate would be 935.19 euros, so the transfer costs 35.19 euros in all, even
          though the visible fee was $5.
        </p>
        <p className="text-slate-700 font-medium leading-relaxed">
          On a larger transfer the markup matters more than the fee: 3% of $50,000 is $1,500, while 0.5% is $250.
        </p>
      </section>

      <CalculatorFAQ
        calculatorName="Currency Converter"
        calculatorUrl="https://quantcurb.com/currency-exchange-intel/"
        faqs={[
          {
            question: 'Are these exchange rates live?',
            answer: `No. They are reference rates for ${RATE_DATE}, typed in from the Federal Reserve's H.10 release, and they stay the same until we edit the page. Type a current rate into the optional field for anything that involves real money.`,
          },
          {
            question: 'Why is the rate my bank gives me worse than this one?',
            answer: 'Banks, card issuers and transfer services usually sell you currency at a rate below the mid-market rate and keep the difference, sometimes with a separate fee as well. A service that advertises no fee can still charge through the rate, so compare the amount that arrives.',
          },
          {
            question: 'How do I convert between two currencies that are not the dollar?',
            answer: 'Divide one dollar rate by the other. With 92.31 rupees and 1.4418 Canadian dollars per US dollar, one Canadian dollar is 92.31 / 1.4418 = 64.02 rupees. The calculator does this for every pair in the list.',
          },
        ]}
      />

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'Federal Reserve H.10 Foreign Exchange Rates, December 21, 2026 release', url: 'https://www.federalreserve.gov/releases/h10/current/' },
          { label: 'Central Bank of the UAE: exchange rates against the dirham, December 14, 2026', url: 'https://centralbank.ae/umbraco/Surface/Exchange/GetExchangeRateAllCurrencyDate?dateTime=2026-12-14' },
        ]}
      />
    </article>
  );
};

export default CurrencyConverter;
