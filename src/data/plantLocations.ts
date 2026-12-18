export interface PlantLocation {
  id: number;
  name: string;
  coordinates: [number, number];
  status: 'exceptional' | 'good' | 'at-risk' | 'critical';
  score: number;
}

export const plantLocations: PlantLocation[] = [
  {
    id: 1,
    name: 'Bangalore',
    coordinates: [77.5946, 12.9716],
    status: 'exceptional',
    score: 96.5,
  },
  {
    id: 2,
    name: 'Hyderabad',
    coordinates: [78.4867, 17.385],
    status: 'good',
    score: 89.2,
  },
  {
    id: 3,
    name: 'Shanghai',
    coordinates: [121.4737, 31.2304],
    status: 'exceptional',
    score: 97.2,
  },
  {
    id: 4,
    name: 'Monterrey',
    coordinates: [-100.3161, 25.6866],
    status: 'critical',
    score: 61.9,
  },
  {
    id: 5,
    name: 'Barcelona',
    coordinates: [2.1734, 41.3851],
    status: 'good',
    score: 88.4,
  },
  {
    id: 6,
    name: 'Grenoble',
    coordinates: [5.7245, 45.1885],
    status: 'at-risk',
    score: 74.5,
  },
  {
    id: 7,
    name: 'Johannesburg',
    coordinates: [28.0473, -26.2041],
    status: 'at-risk',
    score: 72.4,
  },
  {
    id: 8,
    name: 'São Paulo',
    coordinates: [-46.6333, -23.5505],
    status: 'at-risk',
    score: 71.8,
  },
  {
    id: 9,
    name: 'Chicago',
    coordinates: [-87.6298, 41.8781],
    status: 'exceptional',
    score: 96.8,
  },
  {
    id: 10,
    name: 'Singapore',
    coordinates: [103.8198, 1.3521],
    status: 'good',
    score: 87.5,
  },
];