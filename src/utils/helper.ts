export function formatValue(value: number, format?: 'number' | 'percent') {
  if (format === 'percent') {
    return `${value}%`;
  }
  return value.toString();
}