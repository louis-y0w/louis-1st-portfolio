export type CurrencyCode = "USD" | "EUR" | "GBP";

/** Static demo rates — prices are authored in USD. */
export const CURRENCIES: Record<CurrencyCode, { label: string; rate: number; locale: string }> = {
  USD: { label: "USD $", rate: 1, locale: "en-US" },
  EUR: { label: "EUR €", rate: 0.92, locale: "en-IE" },
  GBP: { label: "GBP £", rate: 0.79, locale: "en-GB" },
};

const formatters = new Map<CurrencyCode, Intl.NumberFormat>();

export function formatMoney(usd: number, code: CurrencyCode = "USD") {
  const c = CURRENCIES[code];
  let f = formatters.get(code);
  if (!f) {
    f = new Intl.NumberFormat(c.locale, { style: "currency", currency: code, maximumFractionDigits: 0 });
    formatters.set(code, f);
  }
  return f.format(Math.round(usd * c.rate));
}

export const FREE_SHIPPING_USD = 150;
