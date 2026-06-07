const STORAGE_KEY = 'mindsite_dashboard_active_charts';

export function loadActiveChartIds(defaultIds: string[]): string[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultIds;

    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) && parsed.every((id) => typeof id === 'string')
      ? parsed
      : defaultIds;
  } catch (error) {
    console.error('Failed to load active chart IDs:', error);
    return defaultIds;
  }
}

export function saveActiveChartIds(ids: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}
