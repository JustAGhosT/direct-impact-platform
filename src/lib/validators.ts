import { VALIDATION } from "./constants";

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 */
export function isValidPassword(password: string): { valid: boolean; message?: string } {
  if (password.length < VALIDATION.MIN_PASSWORD_LENGTH) {
    return {
      valid: false,
      message: `Password must be at least ${VALIDATION.MIN_PASSWORD_LENGTH} characters`,
    };
  }
  return { valid: true };
}

/**
 * Validate URL format
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Validate file type
 */
export function isValidImageType(file: File): boolean {
  return VALIDATION.ALLOWED_IMAGE_TYPES.includes(file.type);
}

/**
 * Validate file size
 */
export function isValidFileSize(file: File): boolean {
  return file.size <= VALIDATION.MAX_FILE_SIZE;
}

/**
 * Validate price range
 */
export function isValidPrice(priceInCents: number): { valid: boolean; message?: string } {
  if (priceInCents < 0) {
    return { valid: false, message: 'Price cannot be negative' };
  }
  return { valid: true };
}

/**
 * Validate US ZIP code
 */
export function isValidZipCode(zip: string): boolean {
  const zipRegex = /^\d{5}(-\d{4})?$/;
  return zipRegex.test(zip);
}

/**
 * Validate phone number (basic)
 */
export function isValidPhoneNumber(phone: string): boolean {
  const phoneRegex = /^\+?[\d\s\-()]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

/**
 * Sanitize string input
 */
export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>]/g, '');
}

/**
 * Validate required fields in object
 */
export function validateRequiredFields<T extends Record<string, any>>(
  obj: T,
  requiredFields: (keyof T)[]
): { valid: boolean; missingFields?: string[] } {
  const missingFields = requiredFields.filter(field => !obj[field]);
  
  if (missingFields.length > 0) {
    return {
      valid: false,
      missingFields: missingFields as string[],
    };
  }
  
  return { valid: true };
}
