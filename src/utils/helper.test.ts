import { describe, expect, it } from 'vitest';
import { formatValue } from './helper';

describe('formatValue', () => {
  it('formats percent values with a percent sign', () => {
    expect(formatValue(72, 'percent')).toBe('72%');
  });

  it('formats number values as plain text', () => {
    expect(formatValue(72, 'number')).toBe('72');
  });

  it('defaults to plain text when no format is provided', () => {
    expect(formatValue(72)).toBe('72');
  });
});
