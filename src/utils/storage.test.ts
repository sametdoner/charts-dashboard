import { beforeEach, describe, expect, it, vi } from 'vitest';
import { loadActiveChartIds, saveActiveChartIds } from './storage';

const createLocalStorageMock = () => {
  let store: Record<string, string> = {};

  return {
    clear: () => {
      store = {};
    },
    getItem: (key: string) => store[key] ?? null,
    removeItem: (key: string) => {
      delete store[key];
    },
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
  };
};

describe('chart storage', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', createLocalStorageMock());
  });

  it('returns default chart ids when storage is empty', () => {
    expect(loadActiveChartIds(['chart-a', 'chart-b'])).toEqual(['chart-a', 'chart-b']);
  });

  it('loads stored chart ids when storage contains a valid string array', () => {
    localStorage.setItem('mindsite_dashboard_active_charts', JSON.stringify(['chart-c']));

    expect(loadActiveChartIds(['chart-a'])).toEqual(['chart-c']);
  });

  it('returns default chart ids when storage contains invalid data', () => {
    localStorage.setItem('mindsite_dashboard_active_charts', JSON.stringify([123]));

    expect(loadActiveChartIds(['chart-a'])).toEqual(['chart-a']);
  });

  it('saves chart ids as JSON', () => {
    saveActiveChartIds(['chart-a', 'chart-b']);

    expect(localStorage.getItem('mindsite_dashboard_active_charts')).toBe(JSON.stringify(['chart-a', 'chart-b']));
  });
});
