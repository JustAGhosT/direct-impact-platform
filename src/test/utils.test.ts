import { describe, it, expect } from 'vitest';
import { cn } from '../lib/utils';

describe('utils', () => {
  describe('cn', () => {
    it('merges class names correctly', () => {
      const result = cn('text-red-500', 'bg-blue-500');
      expect(result).toBe('text-red-500 bg-blue-500');
    });

    it('handles conditional classes', () => {
      const result = cn('base-class', false && 'hidden', 'visible');
      expect(result).toBe('base-class visible');
    });

    it('handles undefined and null values', () => {
      const result = cn('base', undefined, null, 'extra');
      expect(result).toBe('base extra');
    });

    it('merges tailwind classes correctly', () => {
      const result = cn('px-2 py-1', 'px-4');
      // tailwind-merge should resolve to the last px value
      expect(result).toBe('py-1 px-4');
    });
  });
});
