// Utility functions for formatting data

/**
 * Format price in cents to dollar string
 */
export function formatPrice(priceInCents: number): string {
  return `$${(priceInCents / 100).toFixed(2)}`;
}

/**
 * Format price in cents to dollar number
 */
export function centsToDollars(priceInCents: number): number {
  return priceInCents / 100;
}

/**
 * Convert dollars to cents
 */
export function dollarsToCents(dollars: number): number {
  return Math.round(dollars * 100);
}

/**
 * Format order ID to short display format
 */
export function formatOrderId(orderId: string): string {
  return `#${orderId.slice(0, 8).toUpperCase()}`;
}

/**
 * Format tracking number for display
 */
export function formatTrackingNumber(trackingNumber: string): string {
  // Format in groups of 4 for readability
  return trackingNumber.replace(/(.{4})/g, '$1 ').trim();
}

/**
 * Calculate tax amount
 */
export function calculateTax(subtotal: number, taxRate: number): number {
  return Math.round(subtotal * taxRate);
}

/**
 * Calculate order total
 */
export function calculateOrderTotal(subtotal: number, shipping: number, tax: number): number {
  return subtotal + shipping + tax;
}

/**
 * Format shipping address to single line
 */
export function formatAddress(address: {
  address: string;
  city: string;
  state: string;
  zip: string;
  country?: string;
}): string {
  const parts = [
    address.address,
    address.city,
    `${address.state} ${address.zip}`,
  ];
  
  if (address.country) {
    parts.push(address.country);
  }
  
  return parts.join(', ');
}

/**
 * Get initials from name
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Truncate text to specified length
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

/**
 * Format file size in bytes to human readable format
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, decimals: number = 0): string {
  return `${value.toFixed(decimals)}%`;
}
