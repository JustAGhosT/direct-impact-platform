// Application Constants

export const ORDER_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

export const TRACKING_STATUS = {
  LABEL_CREATED: 'label_created',
  PICKED_UP: 'picked_up',
  IN_TRANSIT: 'in_transit',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  DELIVERED: 'delivered',
  EXCEPTION: 'exception',
  RETURNED: 'returned',
} as const;

export const KYC_STATUS = {
  NOT_STARTED: 'not_started',
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const;

export const PAYOUT_METHOD_TYPE = {
  CRYPTO: 'crypto',
  BANK: 'bank',
} as const;

export const DOCUMENT_TYPE = {
  IDENTITY: 'identity',
  ADDRESS: 'address',
  REGISTRATION: 'registration',
} as const;

export const LICENSE_TYPE = {
  EXCLUSIVE: 'exclusive',
  NON_EXCLUSIVE: 'non-exclusive',
  PUBLIC_DOMAIN: 'public-domain',
} as const;

export const NOTIFICATION_TYPE = {
  ORDER_PLACED: 'order_placed',
  PAYMENT_CONFIRMED: 'payment_confirmed',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  EXCEPTION: 'exception',
} as const;

export const PRODUCT_TYPES = [
  { value: 't-shirt', label: 'T-Shirt' },
  { value: 'hoodie', label: 'Hoodie' },
  { value: 'mug', label: 'Mug' },
  { value: 'poster', label: 'Poster' },
  { value: 'sticker', label: 'Sticker' },
  { value: 'tote-bag', label: 'Tote Bag' },
] as const;

export const COUNTRIES = [
  { value: 'US', label: 'United States' },
  { value: 'CA', label: 'Canada' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'DE', label: 'Germany' },
  { value: 'FR', label: 'France' },
  { value: 'UA', label: 'Ukraine' },
  { value: 'AU', label: 'Australia' },
  { value: 'JP', label: 'Japan' },
  { value: 'ES', label: 'Spain' },
  { value: 'IT', label: 'Italy' },
  { value: 'NL', label: 'Netherlands' },
  { value: 'SE', label: 'Sweden' },
  { value: 'NO', label: 'Norway' },
  { value: 'DK', label: 'Denmark' },
  { value: 'PL', label: 'Poland' },
] as const;

export const CARRIERS = [
  { value: 'usps', label: 'USPS' },
  { value: 'ups', label: 'UPS' },
  { value: 'fedex', label: 'FedEx' },
  { value: 'dhl', label: 'DHL' },
  { value: 'ukraine-post', label: 'Ukraine Post' },
] as const;

export const SERVICE_LEVELS = [
  { value: 'standard', label: 'Standard Shipping' },
  { value: 'expedited', label: 'Expedited Shipping' },
  { value: 'overnight', label: 'Overnight Shipping' },
  { value: 'international', label: 'International Shipping' },
] as const;

// Pricing constants (in cents)
export const PRICING = {
  MIN_PRODUCT_PRICE: 500, // $5.00
  MAX_PRODUCT_PRICE: 100000, // $1000.00
  DEFAULT_SHIPPING: 500, // $5.00
  DEFAULT_TAX_RATE: 0.08, // 8%
} as const;

// Validation constants
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 6,
  MAX_PRODUCT_NAME_LENGTH: 100,
  MAX_DESCRIPTION_LENGTH: 500,
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'],
} as const;

// API Configuration
export const API_CONFIG = {
  PAGINATION_DEFAULT: 10,
  PAGINATION_MAX: 100,
  REQUEST_TIMEOUT: 30000, // 30 seconds
} as const;

// Storage bucket names
export const STORAGE_BUCKETS = {
  ASSETS: 'assets',
  KYC_DOCUMENTS: 'kyc_documents',
} as const;

// Date formats
export const DATE_FORMATS = {
  DISPLAY: 'MMMM d, yyyy',
  DISPLAY_WITH_TIME: 'MMMM d, yyyy h:mm a',
  SHORT: 'MMM d, yyyy',
  SHORT_WITH_TIME: 'MMM d, h:mm a',
  ISO: "yyyy-MM-dd'T'HH:mm:ss",
} as const;
