// API Service for Urbania Backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface Parcel {
  id: string;
  address: string;
  surface: string;
  zone: string;
  city: string;
  coordinates: number[];
}

export interface UrbanData {
  population: number;
  area: string;
  mayor: string;
  mainZones: string[];
  urbanProjects: string[];
  planningConstraints: string[];
  averageParcels: number;
  typicalZone: string;
  developmentTrend: string;
}

export interface AnalysisResponse {
  success: boolean;
  data?: any;
  error?: string;
  message?: string;
}

// Generic API request function
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

// Health Check
export const healthApi = {
  check: () => apiRequest('/health'),
};

// Parcel APIs
export const parcelApi = {
  // Search by address
  searchByAddress: (address: string): Promise<AnalysisResponse> =>
    apiRequest('/parcels/search/address', {
      method: 'POST',
      body: JSON.stringify({ address }),
    }),

  // Search by reference
  searchByReference: (reference: string): Promise<AnalysisResponse> =>
    apiRequest('/parcels/search/reference', {
      method: 'POST',
      body: JSON.stringify({ reference }),
    }),

  // Search by city (NEW)
  searchByCity: (city: string): Promise<AnalysisResponse> =>
    apiRequest('/parcels/search/city', {
      method: 'POST',
      body: JSON.stringify({ city }),
    }),

  // Get parcel details
  getDetails: (parcelId: string): Promise<AnalysisResponse> =>
    apiRequest(`/parcels/${parcelId}`),

  // Analyze parcel
  analyzeParcel: (parcelId: string): Promise<AnalysisResponse> =>
    apiRequest(`/parcels/${parcelId}/analysis`),
};

// Analysis APIs
export const analysisApi = {
  // Analyze CERFA form
  analyzeCerfa: (formData: any, parcelId: string): Promise<AnalysisResponse> =>
    apiRequest('/analysis/cerfa', {
      method: 'POST',
      body: JSON.stringify({ formData, parcelId }),
    }),

  // Generate administrative process
  generateProcess: (parcelId: string, projectType: string): Promise<AnalysisResponse> =>
    apiRequest('/analysis/process', {
      method: 'POST',
      body: JSON.stringify({ parcelId, projectType }),
    }),

  // Urban city analysis (NEW)
  analyzeUrbanCity: (cityName: string): Promise<AnalysisResponse> =>
    apiRequest('/analysis/urban-city', {
      method: 'POST',
      body: JSON.stringify({ cityName }),
    }),
};

// Urban analysis service
export const urbanService = {
  // Get all available cities for urban analysis
  getAvailableCities: (): Promise<string[]> => {
    // This would normally come from the backend, but for now we return the list
    return Promise.resolve([
      'Paris',
      'Lyon',
      'Marseille',
      'Toulouse',
      'Nantes',
      'Lille',
      'Strasbourg',
      'Bordeaux',
      'Nice',
      'Rennes',
    ]);
  },

  // Format urban data for display
  formatUrbanData: (data: any) => {
    if (!data || !data.success) return null;

    const urbanData = data.data;
    return {
      city: urbanData.city,
      demographics: {
        population: urbanData.population,
        area: urbanData.area,
        mayor: urbanData.mayor,
      },
      planning: {
        typicalZone: urbanData.typicalZone,
        averageParcels: urbanData.averageParcels,
        developmentTrend: urbanData.developmentTrend,
      },
      zoning: urbanData.mainZones,
      projects: urbanData.urbanProjects,
      constraints: urbanData.planningConstraints,
    };
  },

  // Format parcel search results
  formatSearchResults: (data: any) => {
    if (!data || !data.success) return [];

    if (data.parcels) {
      // City search returns array of parcels
      return data.parcels.map((parcel: any) => ({
        id: parcel.id,
        address: parcel.address,
        surface: parcel.surface,
        zone: parcel.zone,
        city: parcel.city,
        coordinates: parcel.coordinates,
      }));
    } else if (data.parcel) {
      // Single parcel search
      return [{
        id: data.parcel.id,
        address: data.parcel.address,
        surface: data.parcel.surface,
        zone: data.parcel.zone,
        city: data.parcel.city,
        coordinates: data.parcel.coordinates,
      }];
    }

    return [];
  },
};

// Error handling utility
export const handleApiError = (error: any) => {
  if (error.message?.includes('HTTP error!')) {
    const status = parseInt(error.message.match(/status: (\d+)/)?.[1] || '500');

    switch (status) {
      case 400:
        return 'Données invalides. Veuillez vérifier les informations.';
      case 404:
        return 'Ressource non trouvée. Veuillez réessayer.';
      case 500:
        return 'Erreur serveur. Veuillez contacter support.';
      default:
        return 'Une erreur est survenue. Veuillez réessayer.';
    }
  }

  return 'Erreur de connexion. Vérifiez votre connexion internet.';
};

// Search utility with debouncing
export const createSearch = (delay: number = 300) => {
  let timeoutId: NodeJS.Timeout;

  return async (searchType: 'address' | 'reference' | 'city', query: string) => {
    clearTimeout(timeoutId);

    return new Promise((resolve) => {
      timeoutId = setTimeout(async () => {
        try {
          let result;

          switch (searchType) {
            case 'address':
              result = await parcelApi.searchByAddress(query);
              break;
            case 'reference':
              result = await parcelApi.searchByReference(query);
              break;
            case 'city':
              result = await parcelApi.searchByCity(query);
              break;
            default:
              result = { success: false, error: 'Type de recherche invalide' };
          }

          resolve(result);
        } catch (error) {
          resolve({ success: false, error: error.message });
        }
      }, delay);
    });
  };
};