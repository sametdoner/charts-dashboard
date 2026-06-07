import { describe, expect, it } from 'vitest';
import { getLabelColor, labelColors } from './colors';

describe('getLabelColor', () => {
  it('returns the predefined color for a known label', () => {
    expect(getLabelColor('Amazon')).toBe(labelColors.Amazon);
  });

  it('returns a stable fallback color for an unknown label', () => {
    const label = 'Sephora';

    expect(getLabelColor(label)).toBe(getLabelColor(label));
  });

  it('returns a hex color for an unknown label', () => {
    expect(getLabelColor('Costco')).toMatch(/^#[0-9A-F]{6}$/);
  });
});
