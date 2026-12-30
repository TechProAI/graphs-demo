import type { KpiCardProps } from "../pages/ExecutiveSummary/components/KpiCard/KpiCard.types";

export const kpiData: KpiCardProps[] = [
  {
    id: 'fpy',
    title: 'First Pass Yield',
    value: '92.3%',
    change: -0.3,
    target: '95%',
    higherIsBetter: true,
    trendData: [95, 93, 94, 91, 93, 92.3],
  },
  {
    id: 'copq',
    title: 'Cost of Poor Quality',
    value: '€1.84M',
    change: -2.4,
    target: '€2M',
    higherIsBetter: false,
    trendData: [2.1, 1.9, 2.0, 1.8, 1.9, 1.84],
  },
  {
    id: 'mdr',
    title: 'Manufacturing Defect Rate',
    value: '2.1%',
    change: 0.2,
    target: '1.5%',
    higherIsBetter: false,
    trendData: [1.6, 1.8, 1.7, 1.9, 2.0, 2.1],
  },
  {
    id: 'ffr',
    title: 'Field Failure Rate',
    value: '0.8%',
    change: -0.1,
    target: '1%',
    higherIsBetter: false,
    trendData: [1.1, 0.9, 1.0, 0.8, 0.9, 0.8],
  },
  {
    id: 'waranty',
    title: 'Waranty Cost',
    value: '€1.84M',
    change: -0.1,
    target: '1%',
    higherIsBetter: false,
    trendData: [1.4, 1.2, 1.0, 0.8, 0.9, 0.8],
  },
];