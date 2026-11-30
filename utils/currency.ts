export function parseCurrencyToCents(text: string | null): number {
  const normalized = text?.replace(/[^0-9.]/g, '');
  const amount = Number.parseFloat(normalized ?? '');

  if (Number.isNaN(amount)) {
    throw new Error(`Unable to parse a currency value from "${text}"`);
  }

  return Math.round(amount * 100);
}