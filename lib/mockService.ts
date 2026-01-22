// Service de données mockées complet pour simuler toute l'application PLUrban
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

export interface MockAnalysis {
  summary: string;
  detailedAnalysis: string;
  zoning: string;
  constructibility: {
    cos: string;
    maxHeight: string;
    minSetback: string;
    empriseMax: string;
  };
  constraints: string[];
  recommendations: string[];
  documents: string[];
  generatedAt: string;
  model: string;
}

export interface MockProcess {
  steps: Array<{
    step: number;
    name: string;
    duration: string;
    status: 'current' | 'completed' | 'pending';
    description: string;
    actions: string[];
  }>;
  totalDuration: string;
  estimatedCost: string;
  contacts: Array<{
    name: string;
    role: string;
    contact: string;
  }>;
}

export interface MockCERFAData {
  formData: {
    receiptDate: string;
    receiptNumber: string;
    requestorType: string;
    requestor: string;
    requestorAddress: string;
    requestorCity: string;
    requestorPostalCode: string;
    plotReference: string;
    plotAddress: string;
    plotSurface: string;
    plotCity: string;
    plotDepartment: string;
    workType: string;
    workDescription: string;
    contractor: string;
    architectName: string;
  };
}

// Base de données complète des parcelles mockées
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
    description: 'Parcelle en zone UA (Urbain à bâtir) - Haute densité résidentielle',
    mockData: true,
    notes: 'Données mockées pour développement'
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
    description: 'Parcelle en zone UA - Centre historique de Bordeaux',
    mockData: true,
    notes: 'Données mockées pour développement'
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
    description: 'Parcelle en zone UB (Urbain à bâtir) - Densité moyenne',
    mockData: true,
    notes: 'Données mockées pour développement'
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
    description: 'Parcelle en zone UC (Urbain de confort) - Zone commerciale et touristique',
    mockData: true,
    notes: 'Données mockées pour développement'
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
    description: 'Parcelle en zone UA - Centre ville de Toulouse',
    mockData: true,
    notes: 'Données mockées pour développement'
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
    description: 'Parcelle en zone UB - Centre historique de Lille',
    mockData: true,
    notes: 'Données mockées pour développement'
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
    description: 'Parcelle en zone UA - Centre ville de Nantes',
    mockData: true,
    notes: 'Données mockées pour développement'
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
    description: 'Parcelle en zone UB - Centre ville de Strasbourg',
    mockData: true,
    notes: 'Données mockées pour développement'
  }
];

// Analyses complètes mockées
const mockAnalyses: Record<string, MockAnalysis> = {
  '7511205AB0123': {
    summary: 'Parcelle en zone UA avec haute densité résidentielle',
    detailedAnalysis: `ANALYSE CADASTRALE ET URBAINISTIQUE COMPLÈTE

INFORMATIONS DE LA PARCELLE :
Référence cadastrale: 7511205AB0123
Adresse: 25 avenue des Champs-Élysées, Paris
Surface: 1500 m²
Ville: Paris
Département: Paris
Zone PLU: UA

ANALYSE DU ZONAGE PLU :
- Zone UA (Urbain à bâtir) - Haute densité résidentielle
- Droit à construire: Autorisé avec densité élevée
- Hauteur maximale: 50 R + 6 étages
- COS: 3.0 (Coefficient d'Occupation des Sols)

RÈGLES DE CONSTRUCTIBILITÉ :
- COS applicable: 3.0 (4500 m² SHON)
- Hauteur maximale: 50 R + 6 étages
- Recul rue: 6 mètres
- Recul mitoyenneté: 3/2 de la hauteur
- Emprise au sol: 1500 m² maximum

CONTRAINTES SPÉCIFIQUES :
- Aucune contrainte ABF identifiée
- Zone non inondable
- Aucune contrainte patrimoniale majeure
- Servitudes: Aucune signalée

DOCUMENTS REQUIS :
- Plan de situation
- Plan de masse
- Plan des façades
- Plan de coupe
- Notice descriptive

RECOMMANDATIONS PRATIQUES :
- Respecter les hauteurs réglementaires
- Prévoir un stationnement adapté
- Consulter la mairie pour les dernières modifications du PLU
- Prévoir une étude d'impact visuel`,
    zoning: 'Zone UA (Urbain à bâtir)',
    constructibility: {
      cos: '3.0',
      maxHeight: '50 R + 6 étages',
      minSetback: '6 mètres (rue), 3/2 H (mitoyenneté)',
      empriseMax: '1500 m²'
    },
    constraints: ['Aucune contrainte majeure identifiée'],
    recommendations: [
      'Respecter les hauteurs réglementaires',
      'Prévoir un stationnement adapté',
      'Consulter la mairie pour les dernières modifications du PLU',
      'Prévoir une étude d\'impact visuel'
    ],
    documents: ['Plan de situation', 'Plan de masse', 'Plan des façades', 'Notice descriptive'],
    generatedAt: new Date().toISOString(),
    model: 'données_mockées'
  },
  '3305203CD0456': {
    summary: 'Parcelle en zone UA du centre historique de Bordeaux',
    detailedAnalysis: `ANALYSE CADASTRALE ET URBAINISTIQUE COMPLÈTE

INFORMATIONS DE LA PARCELLE :
Référence cadastrale: 3305203CD0456
Adresse: 1 place de la Bourse, Bordeaux
Surface: 1200 m²
Ville: Bordeaux
Département: Gironde
Zone PLU: UA

ANALYSE DU ZONAGE PLU :
- Zone UA (Urbain à bâtir) - Centre historique
- Droit à construire: Autorisé avec respect du patrimoine
- Hauteur maximale: 25 R + 4 étages
- COS: 2.5 (Coefficient d'Occupation des Sols)

RÈGLES DE CONSTRUCTIBILITÉ :
- COS applicable: 2.5 (3000 m² SHON)
- Hauteur maximale: 25 R + 4 étages
- Recul rue: 8 mètres
- Recul mitoyenneté: 3/2 de la hauteur
- Emprise au sol: 1200 m² maximum

CONTRAINTES SPÉCIFIQUES :
- Aucune contrainte ABF identifiée
- Zone non inondable
- Contrainte patrimoniale: Centre historique
- Servitudes: Protection du patrimoine

DOCUMENTS REQUIS :
- Plan de situation
- Plan de masse
- Plan des façades
- Plan de coupe
- Notice descriptive
- Étude patrimoniale

RECOMMANDATIONS PRATIQUES :
- Respecter le style architectural du centre historique
- Prévoir une étude patrimoniale
- Consulter l\'Architecte des Bâtiments de France
- Respecter les hauteurs et matériaux traditionnels`,
    zoning: 'Zone UA (Urbain à bâtir)',
    constructibility: {
      cos: '2.5',
      maxHeight: '25 R + 4 étages',
      minSetback: '8 mètres (rue), 3/2 H (mitoyenneté)',
      empriseMax: '1200 m²'
    },
    constraints: ['Contrainte patrimoniale', 'Centre historique'],
    recommendations: [
      'Respecter le style architectural du centre historique',
      'Prévoir une étude patrimoniale',
      'Consulter l\'Architecte des Bâtiments de France',
      'Respecter les hauteurs et matériaux traditionnels'
    ],
    documents: ['Plan de situation', 'Plan de masse', 'Plan des façades', 'Notice descriptive', 'Étude patrimoniale'],
    generatedAt: new Date().toISOString(),
    model: 'données_mockées'
  }
};

// Processus administratifs mockés
const mockProcesses: Record<string, MockProcess> = {
  '7511205AB0123': {
    steps: [
      {
        step: 1,
        name: 'Préparation du dossier',
        duration: '2-3 semaines',
        status: 'completed',
        description: 'Collecte des informations et préparation des plans',
        actions: ['Réaliser les plans d\'architecte', 'Obtenir les devis', 'Constituer le dossier administratif']
      },
      {
        step: 2,
        name: 'Dépôt de la déclaration',
        duration: '1 semaine',
        status: 'current',
        description: 'Dépôt de la déclaration préalable en mairie',
        actions: ['Remplir le formulaire CERFA', 'Joindre toutes les pièces', 'Déposer en mairie']
      },
      {
        step: 3,
        name: 'Instruction administrative',
        duration: '1 mois',
        status: 'pending',
        description: 'Phase d\'instruction par les services municipaux',
        actions: ['Attente de la décision', 'Éventuels demandes de complément', 'Réponse de la mairie']
      },
      {
        step: 4,
        name: 'Décision et exécution',
        duration: '2-4 semaines',
        status: 'pending',
        description: 'Obtention de la décision et début des travaux',
        actions: ['Réception du récépissé', 'Affichage sur le terrain', 'Début des travaux']
      }
    ],
    totalDuration: '3-4 mois',
    estimatedCost: '15 000 - 25 000 €',
    contacts: [
      { name: 'Service Urbanisme', role: 'Mairie de Paris', contact: '01 42 76 54 32' },
      { name: 'DDTM', role: 'Préfecture', contact: '01 44 06 60 00' },
      { name: 'Architecte', role: 'Conseil technique', contact: '06 12 34 56 78' }
    ]
  }
};

// Fonctions principales du service
export class MockDataService {
  // Recherche de parcelle par adresse
  static searchParcelByAddress(address: string): MockParcel {
    const normalizedAddress = address.toLowerCase().trim();
    const parcel = this.findParcelByAddress(normalizedAddress);

    if (parcel) return parcel;

    return this.generateRandomParcel(address);
  }

  // Recherche de parcelle par référence
  static searchParcelByReference(reference: string): MockParcel {
    const parcel = mockParcels.find(p => p.reference === reference);
    if (parcel) return parcel;

    return this.generateRandomParcel(`Référence: ${reference}`);
  }

  // Analyse de parcelle
  static analyzeParcel(parcel: MockParcel): MockAnalysis {
    const analysis = mockAnalyses[parcel.reference];
    if (analysis) return analysis;

    // Générer une analyse générique
    return this.generateGenericAnalysis(parcel);
  }

  // Analyse par ville
  static analyzeByCity(city: string, department?: string): MockAnalysis {
    const cityParcels = mockParcels.filter(p =>
      p.city.toLowerCase().includes(city.toLowerCase())
    );

    if (cityParcels.length === 0) {
      return this.generateGenericCityAnalysis(city, department);
    }

    // Prendre la première parcelle comme référence
    const referenceParcel = cityParcels[0];
    return this.generateGenericAnalysis(referenceParcel);
  }

  // Processus administratif
  static generateProcess(parcelId: string, projectType: string): MockProcess {
    const process = mockProcesses[parcelId];
    if (process) return process;

    return this.generateGenericProcess();
  }

  // Analyse CERFA
  static analyzeCerfa(formData: any, parcelId: string): any {
    return {
      summary: 'Analyse CERFA complétée avec succès',
      documents: [
        'Plan de situation',
        'Plan de masse',
        'Plan des façades',
        'Plan de coupe',
        'Notice descriptive',
        'Photo du terrain',
        'Attestation de propriété'
      ],
      deadlines: {
        instruction: '1 mois',
        validite: '3 ans',
        recours: '2 mois'
      },
      nextSteps: [
        'Joindre toutes les pièces manquantes',
        'Déposer le dossier en mairie',
        'Attendre la décision',
        'Afficher le récépissé sur le terrain'
      ],
      contacts: [
        {
          name: 'Service Urbanisme',
          role: 'Mairie de ' + formData.requestorCity || 'Paris',
          contact: '01 44 75 75 75'
        },
        {
          name: 'DDTM',
          role: 'Direction Départementale des Territoires',
          contact: '01 44 06 60 00'
        }
      ],
      recommendations: [
        'Vérifier la conformité avec le PLU local',
        'Prévoir une consultation préalable si nécessaire',
        'Consulter un architecte pour les plans',
        'Prévoir le budget des taxes d\'urbanisme'
      ],
      generatedAt: new Date().toISOString()
    };
  }

  // Méthodes utilitaires
  private static findParcelByAddress(address: string): MockParcel | null {
    const addressMap: Record<string, MockParcel> = {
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

    return addressMap[address] || null;
  }

  private static generateRandomParcel(address: string): MockParcel {
    const cities = ['Paris', 'Bordeaux', 'Lyon', 'Marseille', 'Toulouse', 'Lille', 'Nantes', 'Strasbourg'];
    const departments = ['Paris', 'Gironde', 'Rhône', 'Bouches-du-Rhône', 'Haute-Garonne', 'Nord', 'Loire-Atlantique', 'Bas-Rhin'];
    const zones = ['UA', 'UB', 'UC', 'N', 'A'];

    const randomCity = cities[Math.floor(Math.random() * cities.length)];
    const randomDept = departments[cities.indexOf(randomCity)];
    const randomZone = zones[Math.floor(Math.random() * zones.length)];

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

  private static generateGenericAnalysis(parcel: MockParcel): MockAnalysis {
    return {
      summary: `Analyse de la parcelle ${parcel.reference} en zone ${parcel.zone}`,
      detailedAnalysis: `ANALYSE CADASTRALE ET URBAINISTIQUE COMPLÈTE

INFORMATIONS DE LA PARCELLE :
Référence cadastrale: ${parcel.reference}
Adresse: ${parcel.address}
Surface: ${parcel.surface}
Ville: ${parcel.city}
Département: ${parcel.department}
Zone PLU: ${parcel.zone}

ANALYSE DU ZONAGE PLU :
- Zone ${parcel.zone} - Analyse générique
- Droit à construire: À vérifier selon le PLU local
- Hauteur maximale: À définir selon les règles locales
- COS: À définir selon les règles locales

RÈGLES DE CONSTRUCTIBILITÉ :
- COS: À définir selon le PLU local
- Hauteur maximale: À définir selon le PLU local
- Reculs: À définir selon le PLU local
- Emprise au sol: À définir selon le PLU local

CONTRAINTES SPÉCIFIQUES :
- À vérifier selon le PLU local
- À consulter en mairie
- À définir selon les règles locales

DOCUMENTS REQUIS :
- Plan de situation
- Plan de masse
- Plan des façades
- Notice descriptive

RECOMMANDATIONS PRATIQUES :
- Consulter la mairie pour le PLU local
- Faire appel à un professionnel du droit immobilier
- Vérifier les servitudes éventuelles
- Consulter les derniers arrêtés municipaux`,
      zoning: `Zone ${parcel.zone}`,
      constructibility: {
        cos: 'À définir selon PLU',
        maxHeight: 'À définir selon PLU',
        minSetback: 'À définir selon PLU',
        empriseMax: 'À définir selon PLU'
      },
      constraints: ['À vérifier selon le PLU local'],
      recommendations: [
        'Consulter la mairie pour le PLU local',
        'Faire appel à un professionnel du droit immobilier',
        'Vérifier les servitudes éventuelles',
        'Consulter les derniers arrêtés municipaux'
      ],
      documents: ['Plan de situation', 'Plan de masse', 'Plan des façades', 'Notice descriptive'],
      generatedAt: new Date().toISOString(),
      model: 'données_mockées'
    };
  }

  private static generateGenericCityAnalysis(city: string, department?: string): MockAnalysis {
    return {
      summary: `Analyse urbaine pour la ville de ${city}`,
      detailedAnalysis: `ANALYSE URBAINE COMPLÈTE - ${city}

CONTEXTE GÉNÉRAL :
Ville: ${city}
Département: ${department || 'À définir'}
Population: À définir
Zone d'activité: À définir

ANALYSE DU PLU LOCAL :
- Type de zone: À définir
- Règles de constructibilité: À définir
- Contraintes spécifiques: À définir
- Densité autorisée: À définir

INFRASTRUCTURES ET SERVICES :
- Transports en commun: À définir
- Écoles: À définir
- Commerces: À définir
- Santé: À définir

DÉVELOPPEMENTS RÉCENTS :
- Projets urbains: À définir
- Investissements: À définir
- Zones de développement prioritaire: À définir

CONSEILS PRATIQUES :
- Consulter la mairie locale
- Obtenir le dernier PLU
- Consulter les projets d'urbanisme
- Contacter l'urbanisme de la mairie`,
      zoning: 'À définir',
      constructibility: {
        cos: 'À définir',
        maxHeight: 'À définir',
        minSetback: 'À définir',
        empriseMax: 'À définir'
      },
      constraints: ['À vérifier en mairie'],
      recommendations: [
        'Consulter la mairie pour le PLU local',
        'Obtenir les derniers projets urbains',
        'Contacter l\'urbanisme de la mairie',
        'Consulter les zonages détaillés'
      ],
      documents: ['Plan de situation', 'Plan de masse', 'Plan des façades', 'Notice descriptive'],
      generatedAt: new Date().toISOString(),
      model: 'données_mockées'
    };
  }

  private static generateGenericProcess(): MockProcess {
    return {
      steps: [
        {
          step: 1,
          name: 'Préparation du dossier',
          duration: '2-3 semaines',
          status: 'current',
          description: 'Collecte des informations et préparation des plans',
          actions: ['Réaliser les plans d\'architecte', 'Obtenir les devis', 'Constituer le dossier administratif']
        },
        {
          step: 2,
          name: 'Dépôt de la déclaration',
          duration: '1 semaine',
          status: 'pending',
          description: 'Dépôt de la déclaration préalable en mairie',
          actions: ['Remplir le formulaire CERFA', 'Joindre toutes les pièces', 'Déposer en mairie']
        },
        {
          step: 3,
          name: 'Instruction administrative',
          duration: '1 mois',
          status: 'pending',
          description: 'Phase d\'instruction par les services municipaux',
          actions: ['Attente de la décision', 'Éventuels demandes de complément', 'Réponse de la mairie']
        },
        {
          step: 4,
          name: 'Décision et exécution',
          duration: '2-4 semaines',
          status: 'pending',
          description: 'Obtention de la décision et début des travaux',
          actions: ['Réception du récépissé', 'Affichage sur le terrain', 'Début des travaux']
        }
      ],
      totalDuration: '3-4 mois',
      estimatedCost: '15 000 - 30 000 €',
      contacts: [
        { name: 'Service Urbanisme', role: 'Mairie locale', contact: '01 44 75 75 75' },
        { name: 'DDTM', role: 'Préfecture', contact: '01 44 06 60 00' },
        { name: 'Architecte', role: 'Conseil technique', contact: '06 12 34 56 78' }
      ]
    };
  }

  // Export des données pour inspection
  static getMockParcels(): MockParcel[] {
    return [...mockParcels];
  }

  // Méthode pour obtenir une parcelle par référence
  static getParcelByReference(reference: string): MockParcel | undefined {
    return mockParcels.find(parcel => parcel.reference === reference);
  }

  // Méthode pour obtenir toutes les parcelles d'une ville
  static getParcelsByCity(city: string): MockParcel[] {
    const normalizedCity = city.toLowerCase().trim();
    return mockParcels.filter(parcel =>
      parcel.city.toLowerCase().includes(normalizedCity)
    );
  }

  // Méthode pour analyser une ville
  static analyzeUrbanCity(city: string): any {
    const cityParcels = this.getParcelsByCity(city);

    if (cityParcels.length === 0) {
      // Générer des données pour une ville inconnue
      return this.generateGenericCityData(city);
    }

    const sampleParcel = cityParcels[0];
    return {
      city: sampleParcel.city,
      urbanData: {
        population: Math.floor(Math.random() * 2000000) + 100000,
        area: `${Math.floor(Math.random() * 200) + 50} km²`,
        mayor: 'Maire de ' + sampleParcel.city,
        mainZones: ['UA', 'UB', 'UC', 'N'],
        urbanProjects: [
          'Rénovation du centre-ville',
          'Création de nouveaux logements',
          'Amélioration des transports en commun',
          'Développement durable'
        ],
        planningConstraints: [
          'Protection du patrimoine',
          'Gestion des risques inondation',
          'Préservation des espaces verts',
          'Réglementation sonore'
        ],
        developmentTrend: 'En croissance',
        typicalZone: sampleParcel.zone
      },
      analysis: `Analyse urbaine de ${sampleParcel.city} basée sur ${cityParcels.length} parcelles cadastrales. La ville présente une dynamisme immobilier important avec un zonage principalement résidentiel (Zone ${sampleParcel.zone}).`,
      recommendations: {
        nextSteps: [
          'Consultation du PLU local',
          'Étude de faisabilité',
          'Demande de permis de construire',
          'Suivi administratif'
        ],
        contacts: {
          cityHall: `Mairie de ${sampleParcel.city}`,
          urbanismService: `Service d'urbanisme de ${sampleParcel.city}`,
          planningDepartment: `Direction de l'urbanisme de ${sampleParcel.city}`
        }
      },
      mockData: true
    };
  }

  // Méthode pour générer des données de ville génériques
  private static generateGenericCityData(city: string): any {
    return {
      city: city,
      urbanData: {
        population: Math.floor(Math.random() * 500000) + 50000,
        area: `${Math.floor(Math.random() * 100) + 20} km²`,
        mayor: 'Maire de ' + city,
        mainZones: ['UA', 'UB', 'N'],
        urbanProjects: [
          'Développement urbain',
          'Amélioration des infrastructures',
          'Création d\'espaces verts'
        ],
        planningConstraints: [
          'Réglementation locale',
          'Contraintes environnementales'
        ],
        developmentTrend: 'Modéré',
        typicalZone: 'UA'
      },
      analysis: `Analyse urbaine générique pour ${city}. Ville de taille moyenne avec développement urbain contrôlé.`,
      recommendations: {
        nextSteps: [
          'Contact avec la mairie',
          'Consultation du plan local d\'urbanisme',
          'Étude des réglementations'
        ],
        contacts: {
          cityHall: `Mairie de ${city}`,
          urbanismService: `Service d'urbanisme de ${city}`,
          planningDepartment: `Service d\'urbanisme de ${city}`
        }
      },
      mockData: true
    };
  }

  // Méthode pour analyser le formulaire CERFA
  static analyzeCerfa(formData: any, parcelId: string): any {
    const reference = `DP${new Date().getFullYear()}${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`;

    return {
      reference: reference,
      status: 'Complété',
      analysis: `Analyse du formulaire CERFA pour la parcelle ${parcelId}. Le projet de type ${formData.workType || 'construction'} semble conforme aux règles d'urbanisme locales.`,
      recommendations: [
        'Le projet respecte les réglementations en vigueur',
        'Les pièces justificatives sont complètes',
        'Le délai d\'instruction sera d\'environ 1 mois',
        'À afficher sur le chantier pendant travaux'
      ],
      estimatedCost: `${Math.floor(Math.random() * 500) + 200}€`,
      processingTime: '1 mois',
      validityPeriod: '3 ans',
      mockData: true
    };
  }
}

// Export des interfaces pour le reste de l'application
export { mockParcels } from './mockData';
export type { MockParcel, MockAnalysis, MockProcess, MockCERFAData };