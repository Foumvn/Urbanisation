// Données mockées identiques à celles générées par le backend
export interface MockParcel {
  id: string;
  reference: string;
  address: string;
  surface: string;
  zone: string;
  coordinates: [number, number];
  city: string;
  department: string;
  section: string;
  numero: string;
  description: string;
  mockData?: boolean;
  notes?: string;
}

export interface MockSearchResult {
  success: boolean;
  search: {
    type: 'address';
    query: string;
    openRouterGenerated: boolean;
  };
  parcel: MockParcel;
  analysisPreview: string;
  message: string;
}

// Base de données mockée des parcelles
const mockParcels: MockParcel[] = [
  {
    id: '7511205AB0123',
    reference: '7511205AB0123',
    address: '25 avenue des Champs-Élysées, Paris',
    surface: '1500 m²',
    zone: 'UA',
    coordinates: [2.3522, 48.8566],
    city: 'Paris',
    department: 'Paris',
    section: 'A',
    numero: 'B0123',
    description: 'Parcelle analysée à partir de l\'adresse: 25 avenue des Champs-Élysées, Paris',
    mockData: true,
    notes: 'Données générées automatiquement pour développement hors ligne'
  },
  {
    id: '3305203CD0456',
    reference: '3305203CD0456',
    address: '1 place de la Bourse, Bordeaux',
    surface: '1200 m²',
    zone: 'UA',
    coordinates: [-0.5795, 44.8378],
    city: 'Bordeaux',
    department: 'Gironde',
    section: 'C',
    numero: 'D0456',
    description: 'Parcelle analysée à partir de l\'adresse: 1 place de la Bourse, Bordeaux',
    mockData: true,
    notes: 'Données générées automatiquement pour développement hors ligne'
  },
  {
    id: '6908502EF0789',
    reference: '6908502EF0789',
    address: '2 place Bellecour, Lyon',
    surface: '950 m²',
    zone: 'UB',
    coordinates: [4.8357, 45.7640],
    city: 'Lyon',
    department: 'Rhône',
    section: 'E',
    numero: 'F0789',
    description: 'Parcelle analysée à partir de l\'adresse: 2 place Bellecour, Lyon',
    mockData: true,
    notes: 'Données générées automatiquement pour développement hors ligne'
  },
  {
    id: '1312304GH1234',
    reference: '1312304GH1234',
    address: 'Vieux Port, Marseille',
    surface: '1800 m²',
    zone: 'UC',
    coordinates: [5.3698, 43.2965],
    city: 'Marseille',
    department: 'Bouches-du-Rhône',
    section: 'G',
    numero: 'H1234',
    description: 'Parcelle analysée à partir de l\'adresse: Vieux Port, Marseille',
    mockData: true,
    notes: 'Données générées automatiquement pour développement hors ligne'
  },
  {
    id: '3114505IJ5678',
    reference: '3114505IJ5678',
    address: '1 Capitole, Toulouse',
    surface: '1100 m²',
    zone: 'UA',
    coordinates: [1.4442, 43.6045],
    city: 'Toulouse',
    department: 'Haute-Garonne',
    section: 'I',
    numero: 'J5678',
    description: 'Parcelle analysée à partir de l\'adresse: 1 Capitole, Toulouse',
    mockData: true,
    notes: 'Données générées automatiquement pour développement hors ligne'
  },
  {
    id: '5911206KL9012',
    reference: '5911206KL9012',
    address: '1 Grand Place, Lille',
    surface: '850 m²',
    zone: 'UB',
    coordinates: [3.0573, 50.6292],
    city: 'Lille',
    department: 'Nord',
    section: 'K',
    numero: 'L9012',
    description: 'Parcelle analysée à partir de l\'adresse: 1 Grand Place, Lille',
    mockData: true,
    notes: 'Données générées automatiquement pour développement hors ligne'
  },
  {
    id: '4411707MN3456',
    reference: '4411707MN3456',
    address: '1 Place Royale, Nantes',
    surface: '1300 m²',
    zone: 'UA',
    coordinates: [-1.5534, 47.2184],
    city: 'Nantes',
    department: 'Loire-Atlantique',
    section: 'M',
    numero: 'N3456',
    description: 'Parcelle analysée à partir de l\'adresse: 1 Place Royale, Nantes',
    mockData: true,
    notes: 'Données générées automatiquement pour développement hors ligne'
  },
  {
    id: '6711808OP7890',
    reference: '6711808OP7890',
    address: '1 Place Kléber, Strasbourg',
    surface: '1000 m²',
    zone: 'UB',
    coordinates: [7.7521, 48.5831],
    city: 'Strasbourg',
    department: 'Bas-Rhin',
    section: 'O',
    numero: 'P7890',
    description: 'Parcelle analysée à partir de l\'adresse: 1 Place Kléber, Strasbourg',
    mockData: true,
    notes: 'Données générées automatiquement pour développement hors ligne'
  }
];

// Mapping adresses vers parcelles
const addressToParcelMap: Record<string, MockParcel> = {
  '25 avenue des champs-élysées, paris': mockParcels[0],
  '25 avenue des champs-elysees, paris': mockParcels[0],
  'champs-élysées, paris': mockParcels[0],
  'champs-elysees, paris': mockParcels[0],
  '1 place de la bourse, bordeaux': mockParcels[1],
  'place de la bourse, bordeaux': mockParcels[1],
  '2 place bellecour, lyon': mockParcels[2],
  'place bellecour, lyon': mockParcels[2],
  'vieux port, marseille': mockParcels[3],
  'vie port, marseille': mockParcels[3],
  '1 capitole, toulouse': mockParcels[4],
  'capitole, toulouse': mockParcels[4],
  '1 grand place, lille': mockParcels[5],
  'grand place, lille': mockParcels[5],
  '1 place royale, nantes': mockParcels[6],
  'place royale, nantes': mockParcels[6],
  '1 place kléber, strasbourg': mockParcels[7],
  'place kleber, strasbourg': mockParcels[7],
};

// Fonction pour simuler la recherche de parcelle par adresse
export function searchParcelByAddress(address: string): MockSearchResult {
  const normalizedAddress = address.toLowerCase().trim();
  const parcel = addressToParcelMap[normalizedAddress] || generateRandomParcel(address);

  return {
    success: true,
    search: {
      type: 'address',
      query: address,
      openRouterGenerated: false // Utilisation de données locales
    },
    parcel: parcel,
    analysisPreview: parcel.description,
    message: 'Parcelle analysée avec données mockées locales'
  };
}

// Fonction pour générer une parcelle aléatoire pour des adresses non reconnues
function generateRandomParcel(address: string): MockParcel {
  const cities = ['Paris', 'Bordeaux', 'Lyon', 'Marseille', 'Toulouse', 'Lille', 'Nantes', 'Strasbourg'];
  const departments = ['Paris', 'Gironde', 'Rhône', 'Bouches-du-Rhône', 'Haute-Garonne', 'Nord', 'Loire-Atlantique', 'Bas-Rhin'];
  const zones = ['UA', 'UB', 'UC', 'N', 'A'];

  const randomCity = cities[Math.floor(Math.random() * cities.length)];
  const randomDept = departments[cities.indexOf(randomCity)];
  const randomZone = zones[Math.floor(Math.random() * zones.length)];

  // Coordonnées approximatives pour les villes
  const cityCoords: Record<string, [number, number]> = {
    'Paris': [2.3522, 48.8566],
    'Bordeaux': [-0.5795, 44.8378],
    'Lyon': [4.8357, 45.7640],
    'Marseille': [5.3698, 43.2965],
    'Toulouse': [1.4442, 43.6045],
    'Lille': [3.0573, 50.6292],
    'Nantes': [-1.5534, 47.2184],
    'Strasbourg': [7.7521, 48.5831]
  };

  const coords = cityCoords[randomCity] || [2.3522, 48.8566];
  const randomCoords: [number, number] = [
    coords[0] + (Math.random() - 0.5) * 0.02,
    coords[1] + (Math.random() - 0.5) * 0.02
  ];

  const deptCode = departments.indexOf(randomDept) + 1;
  const randomSection = String.fromCharCode(65 + Math.floor(Math.random() * 20));
  const randomNumero = String(Math.floor(Math.random() * 9000) + 1000);
  const randomSurface = Math.floor(Math.random() * 2500) + 500;

  const reference = `${String(deptCode).padStart(2, '0')}${String(Math.floor(Math.random() * 900) + 100).padStart(3, '0')}000AB${String(Math.floor(Math.random() * 9000) + 1000).padStart(4, '0')}`;

  return {
    id: reference,
    reference: reference,
    address: address,
    surface: `${randomSurface} m²`,
    zone: randomZone,
    coordinates: randomCoords,
    city: randomCity,
    department: randomDept,
    section: randomSection,
    numero: randomNumero,
    description: `Parcelle mockée - Analyse automatique pour: ${address}`,
    mockData: true,
    notes: 'Données générées automatiquement pour développement hors ligne'
  };
}

// Export des données pour inspection
export { mockParcels };

// Fonction utilitaire pour obtenir toutes les parcelles
export function getAllParcels(): MockParcel[] {
  return [...mockParcels];
}

// Fonction pour obtenir une parcelle par référence
export function getParcelByReference(reference: string): MockParcel | undefined {
  return mockParcels.find(parcel => parcel.reference === reference);
}