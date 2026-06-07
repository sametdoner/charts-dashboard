export const labelColors: Record<string, string> = {
  Amazon: '#2563EB',
  Walmart: '#16A34A',
  Target: '#DC2626',
  BestBuy: '#9333EA',
  Apple: '#EA580C',
  Samsung: '#0891B2',
  Nike: '#BE123C',
  Adidas: '#4F46E5',
}

const fallbackColors = [
  '#7C3AED',
  '#DB2777',
  '#059669',
  '#D97706',
  '#0F766E',
  '#B91C1C',
  '#4338CA',
  '#A16207',
  '#0284C7',
  '#65A30D',
  '#C026D3',
  '#CA8A04',
]

function hashLabel(label: string) {
  let hash = 0

  for (let index = 0; index < label.length; index += 1) {
    hash = label.charCodeAt(index) + ((hash << 5) - hash)
  }

  return Math.abs(hash)
}

export function getLabelColor(label: string) {
  return labelColors[label] ?? fallbackColors[hashLabel(label) % fallbackColors.length]
}
