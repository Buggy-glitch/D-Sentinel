export interface JakartaRegion {
  id: string;
  name: string;
  color: string;
  coordinates: [number, number][];
  vulnerability: number; // 0-100 score
  populationDensity: number; // inhabitants per km2
}

export interface InfrastructureItem {
  id: string;
  name: string;
  type: 'hospital' | 'power';
  position: [number, number];
  status: 'operational' | 'at-risk';
}

export interface HistoricalExtent {
  id: string;
  name: string;
  coordinates: [number, number][][];
}

export const JAKARTA_REGIONS: JakartaRegion[] = [
  {
    id: 'jakarta-utara',
    name: 'North Jakarta',
    color: '#3b82f6',
    coordinates: [
      [-6.0891, 106.6713], [-6.0712, 106.7538], [-6.0963, 106.8456], [-6.0927, 106.9421],
      [-6.1365, 106.9745], [-6.1584, 106.9157], [-6.1555, 106.8124], [-6.1265, 106.7456],
      [-6.1189, 106.6745]
    ],
    vulnerability: 85,
    populationDensity: 12500
  },
  {
    id: 'jakarta-barat',
    name: 'West Jakarta',
    color: '#8b5cf6',
    coordinates: [
      [-6.1265, 106.7456], [-6.1555, 106.8124], [-6.2154, 106.8045], [-6.2345, 106.7123],
      [-6.2045, 106.6623], [-6.1265, 106.6745], [-6.1265, 106.7456]
    ],
    vulnerability: 65,
    populationDensity: 19000
  },
  {
    id: 'jakarta-pusat',
    name: 'Central Jakarta',
    color: '#ec4899',
    coordinates: [
      [-6.1555, 106.8124], [-6.1584, 106.9157], [-6.2123, 106.8845], [-6.2345, 106.8745],
      [-6.2254, 106.8345], [-6.2154, 106.8045], [-6.1555, 106.8124]
    ],
    vulnerability: 45,
    populationDensity: 18500
  },
  {
    id: 'jakarta-selatan',
    name: 'South Jakarta',
    color: '#10b981',
    coordinates: [
      [-6.2154, 106.8045], [-6.2254, 106.8345], [-6.2345, 106.8745], [-6.3123, 106.9123],
      [-6.3745, 106.8456], [-6.3545, 106.7845], [-6.3145, 106.7345], [-6.2345, 106.7123],
      [-6.2154, 106.8045]
    ],
    vulnerability: 30,
    populationDensity: 16000
  },
  {
    id: 'jakarta-timur',
    name: 'East Jakarta',
    color: '#f59e0b',
    coordinates: [
      [-6.1584, 106.9157], [-6.1365, 106.9745], [-6.2245, 106.9845], [-6.3545, 106.9245],
      [-6.3123, 106.9123], [-6.2345, 106.8745], [-6.2123, 106.8845], [-6.1584, 106.9157]
    ],
    vulnerability: 55,
    populationDensity: 15500
  }
];

export const INFRASTRUCTURE: InfrastructureItem[] = [
  { id: 'hosp-01', name: 'RSUD Koja', type: 'hospital', position: [-6.1114, 106.9012], status: 'at-risk' },
  { id: 'hosp-02', name: 'RSPAD Gatot Soebroto', type: 'hospital', position: [-6.1764, 106.8361], status: 'operational' },
  { id: 'hosp-03', name: 'RS Fatmawati', type: 'hospital', position: [-6.2954, 106.7941], status: 'operational' },
  { id: 'power-01', name: 'Muara Karang Power Plant', type: 'power', position: [-6.1084, 106.7912], status: 'at-risk' },
  { id: 'power-02', name: 'Gambir Substation', type: 'power', position: [-6.1824, 106.8291], status: 'operational' },
];

export const HISTORICAL_EXTENTS: HistoricalExtent[] = [
  {
    id: 'flood-2007',
    name: 'Major Flood 2007',
    coordinates: [[
      [-6.10, 106.70], [-6.05, 106.80], [-6.08, 106.95], [-6.15, 106.90],
      [-6.20, 106.85], [-6.18, 106.75], [-6.12, 106.72]
    ]]
  }
];
