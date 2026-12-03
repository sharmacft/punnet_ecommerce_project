export const currency = 'INR';

// Fixed rate for migrating the storefront's former USD demo prices.
export const legacyUsdToInr = amount => Math.round(amount * 90);

const formatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export const money = amount => formatter.format(amount);

export const priceRanges = [
  { value: 'under-900', legacyValue: 'under-10', label: 'Under ' + money(900), min: 0, max: 900 },
  { value: '900-to-1800', legacyValue: '10-to-20', label: money(900) + ' to under ' + money(1800), min: 900, max: 1800 },
  { value: '1800-to-2700', legacyValue: '20-to-30', label: money(1800) + ' to under ' + money(2700), min: 1800, max: 2700 },
  { value: '2700-and-up', legacyValue: '30-and-up', label: money(2700) + ' and up', min: 2700, max: Infinity },
];

export const budgetLabel = 'under ' + money(priceRanges[0].max);
export const budgetShopUrl = '/shop?price=' + priceRanges[0].value;
