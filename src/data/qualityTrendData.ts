export type KpiType = 'FPY' | 'MDR' | 'COPQ'

interface TrendData {
    data: number[]
    target: number
    unit: string
    color: string
}

export const qualityTrendData: Record<KpiType, TrendData> = {
  FPY: {
    data: [92, 95, 93, 96, 94],
    target: 95,
    unit: '%',
    color: '#22c55e',
  },
  MDR: {
    data: [1.6, 1.8, 1.7, 2.0, 2.1],
    target: 1.5,
    unit: '%',
    color: '#ef4444',
  },
  COPQ: {
    data: [2.1, 1.9, 2.0, 1.8, 1.84],
    target: 2,
    unit: 'M',
    color: '#3b82f6',
  },
};