/**
 * Capital loss harvesting math, shared by the CryptoTaxLossHarvester island
 * and the server-rendered prose on /crypto-tax-loss-harvester/.
 *
 * Follows Schedule D: short-term and long-term results are netted separately,
 * then against each other; a net loss reduces other income by up to $3,000 a
 * year and the rest carries forward (IRS Topic 409). Long-term means held for
 * MORE than one year, counted from the day after purchase (IRS digital asset
 * FAQ, holding period).
 */
export const CAPITAL_LOSS_LIMIT = 3000;

export interface HarvestInput {
  shortTermLoss: number;
  longTermLoss: number;
  /** Gains already realized this year, by type. */
  shortTermGains: number;
  longTermGains: number;
  /** Decimal marginal rates. */
  ordinaryRate: number;
  longTermRate: number;
  stateRate: number;
}

export interface HarvestResult {
  totalLoss: number;
  /** Loss used against this year's gains. */
  offsetsGains: number;
  /** Loss used against other income (max $3,000). */
  offsetsIncome: number;
  carryforward: number;
  federalSavings: number;
  stateSavings: number;
  totalSavings: number;
}

const clean = (n: number) => (Number.isFinite(n) ? Math.max(0, n) : 0);

/** Federal tax effect of a year's net short-term and long-term results (negative = tax cut). */
function federalEffect(st: number, lt: number, ordinary: number, longTerm: number): number {
  if (st >= 0 && lt >= 0) return st * ordinary + lt * longTerm;
  const net = st + lt;
  if (net < 0) return -Math.min(CAPITAL_LOSS_LIMIT, -net) * ordinary;
  return net * (st > lt ? ordinary : longTerm);
}

/** Change in taxable income: net gain, or up to $3,000 of net loss. */
const incomeEffect = (net: number) => Math.max(-CAPITAL_LOSS_LIMIT, net);

export function computeHarvest(i: HarvestInput): HarvestResult {
  const stLoss = clean(i.shortTermLoss);
  const ltLoss = clean(i.longTermLoss);
  const stGain = clean(i.shortTermGains);
  const ltGain = clean(i.longTermGains);
  const totalLoss = stLoss + ltLoss;
  const gains = stGain + ltGain;
  const offsetsGains = Math.min(totalLoss, gains);
  const offsetsIncome = Math.min(CAPITAL_LOSS_LIMIT, totalLoss - offsetsGains);
  const federalSavings =
    federalEffect(stGain, ltGain, i.ordinaryRate, i.longTermRate) -
    federalEffect(stGain - stLoss, ltGain - ltLoss, i.ordinaryRate, i.longTermRate);
  const stateSavings = (incomeEffect(gains) - incomeEffect(gains - totalLoss)) * clean(i.stateRate);
  return {
    totalLoss,
    offsetsGains,
    offsetsIncome,
    carryforward: totalLoss - offsetsGains - offsetsIncome,
    federalSavings,
    stateSavings,
    totalSavings: federalSavings + stateSavings,
  };
}

const utcDay = (y: number, m: number, d: number) => Date.UTC(y, m, d);

/** Days held and whether a sale on `sale` is long-term (after the first anniversary of the purchase date). */
export function holdingPeriod(purchaseDate: string, sale: Date): { days: number; isLongTerm: boolean } {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(purchaseDate);
  if (!m) return { days: 0, isLongTerm: false };
  const [y, mo, d] = [Number(m[1]), Number(m[2]) - 1, Number(m[3])];
  const bought = utcDay(y, mo, d);
  const sold = utcDay(sale.getFullYear(), sale.getMonth(), sale.getDate());
  return {
    days: Math.max(0, Math.round((sold - bought) / 86400000)),
    isLongTerm: sold > utcDay(y + 1, mo, d),
  };
}
