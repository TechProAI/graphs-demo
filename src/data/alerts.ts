export interface Alert {
  id: number;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  title: string;
  plant: string;
  line: string;
  risk: number;
  fpy: number;
  age: string;
}

const sampleAlerts: Alert[] = [
  {
    id: 1,
    severity: 'High',
    title: 'FPY below threshold',
    plant: 'Marktheidenfeld',
    line: 'DE-MKT-L3',
    risk: 0.69,
    fpy: 88.1,
    age: '3 h ago',
  },
  {
    id: 2,
    severity: 'High',
    title: 'FPY below threshold',
    plant: 'Johannesburg',
    line: 'ZA-JNB-L3',
    risk: 0.64,
    fpy: 87.0,
    age: '4 h ago',
  },
  {
    id: 3,
    severity: 'Medium',
    title: 'Defect rate rising',
    plant: 'Telford',
    line: 'GB-TLF-L2',
    risk: 0.49,
    fpy: 95.1,
    age: '6 min ago',
  },
  {
    id: 4,
    severity: 'Medium',
    title: 'Defect rate rising',
    plant: 'Apodaca',
    line: 'MX-APO-L3',
    risk: 0.50,
    fpy: 90.9,
    age: '12 min ago',
  },
];

export const alerts: Alert[] = Array.from(
  { length: 10000 },
  (_, index) => ({
    ...sampleAlerts[index % sampleAlerts.length]!,
    id: index + 1,
  })
);