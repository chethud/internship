/**
 * Format a number with consistent locale to avoid hydration errors
 * Uses 'en-US' locale to ensure server and client render the same format
 */
export function formatNumber(value: number): string {
  return value.toLocaleString('en-US');
}

/**
 * Format a currency value with consistent locale
 */
export function formatCurrency(value: number): string {
  return `$${value.toLocaleString('en-US')}`;
}

