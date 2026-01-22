'use client';

import { useState, useEffect } from 'react';
import {
  Building,
  MapPin,
  Users,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  Download,
  Info
} from 'lucide-react';
import { MockDataService } from '@/lib/mockService';

interface Parcel {
  id: string;
  address: string;
  surface: string;
  zone: string;
  city: string;
  coordinates: number[];
  reference?: string;
  department?: string;
}

interface UrbanData {
  city: string;
  urbanData: {
    population: number;
    area: string;
    mayor: string;
    mainZones: string[];
    urbanProjects: string[];
    planningConstraints: string[];
    developmentTrend: string;
    typicalZone?: string;
  };
  analysis: string;
  recommendations: {
    nextSteps: string[];
    contacts: {
      cityHall: string;
      urbanismService: string;
      planningDepartment: string;
    };
  };
  mockData?: boolean;
}

interface UrbanAnalysisProps {
  selectedParcel?: Parcel | null;
}

export default function UrbanAnalysis({ selectedParcel }: UrbanAnalysisProps) {
  const [loading, setLoading] = useState(false);
  const [urbanAnalysis, setUrbanAnalysis] = useState<UrbanData | null>(null);
  const [error, setError] = useState('');

  // Load urban analysis for the selected parcel's city
  const loadUrbanAnalysis = async () => {
    if (!selectedParcel) return;

    setLoading(true);
    setError('');

    try {
      const urbanResult = MockDataService.analyzeUrbanCity(selectedParcel.city);

      setUrbanAnalysis({
        city: urbanResult.city,
        urbanData: urbanResult.urbanData,
        analysis: urbanResult.analysis,
        recommendations: urbanResult.recommendations,
        mockData: true
      });
    } catch (err) {
      setError(`Erreur: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Load analysis when component mounts or parcel changes
  useEffect(() => {
    if (selectedParcel) {
      loadUrbanAnalysis();
    }
  }, [selectedParcel]);

  const handleRefresh = () => {
    if (selectedParcel) {
      loadUrbanAnalysis();
    }
  };

  if (!selectedParcel) {
    return (
      <div className="text-center py-16">
        <Building className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-muted-foreground mb-4">Analyse Urbaine</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Effectuez d'abord une recherche de parcelle pour accéder à l'analyse urbaine complète de la ville.
        </p>
        <button
          onClick={() => {
            // Navigate to search tab - this would be handled by parent component
          }}
          className="btn-primary"
        >
          Commencer une recherche
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <RefreshCw className="w-8 h-8 animate-spin text-primary" />
        <span className="ml-3 text-muted-foreground">Chargement de l'analyse urbaine...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-muted-foreground mb-4">Erreur d'analyse</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          {error}
        </p>
        <button
          onClick={handleRefresh}
          className="btn-primary"
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (!urbanAnalysis) {
    return (
      <div className="text-center py-16">
        <Info className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-muted-foreground mb-4">Aucune analyse disponible</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          L'analyse urbaine pour {selectedParcel.city} n'est pas disponible pour le moment.
        </p>
        <button
          onClick={handleRefresh}
          className="btn-primary"
        >
          Actualiser
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <Building className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Analyse Urbaine de {urbanAnalysis.city}
            </h2>
            <p className="text-muted-foreground text-sm">
              Basé sur la parcelle: {selectedParcel.reference || selectedParcel.id} • {selectedParcel.address}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-accent rounded-lg transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Actualiser
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-accent rounded-lg transition-all">
            <Download className="w-4 h-4" />
            Exporter
          </button>
        </div>
      </div>

      {/* City Overview */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Vue d'ensemble de {urbanAnalysis.city}
          </h3>
          <div className="text-2xl font-bold text-primary">
            {urbanAnalysis.urbanData.population.toLocaleString()} habitants
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/50 backdrop-blur-sm rounded-lg p-4">
            <p className="text-sm text-muted-foreground">Maire</p>
            <p className="font-semibold text-foreground">{urbanAnalysis.urbanData.mayor}</p>
          </div>
          <div className="bg-white/50 backdrop-blur-sm rounded-lg p-4">
            <p className="text-sm text-muted-foreground">Surface</p>
            <p className="font-semibold text-foreground">{urbanAnalysis.urbanData.area}</p>
          </div>
          <div className="bg-white/50 backdrop-blur-sm rounded-lg p-4">
            <p className="text-sm text-muted-foreground">Tendance</p>
            <p className="font-semibold text-primary">{urbanAnalysis.urbanData.developmentTrend}</p>
          </div>
          <div className="bg-white/50 backdrop-blur-sm rounded-lg p-4">
            <p className="text-sm text-muted-foreground">Zone typique</p>
            <p className="font-semibold text-foreground">{urbanAnalysis.urbanData.typicalZone || 'UA'}</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Zoning Information */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Zonage urbain principal
          </h4>
          <div className="space-y-3">
            {urbanAnalysis.urbanData.mainZones.map((zone, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    zone.includes('UA') ? 'bg-green-500' :
                    zone.includes('UB') ? 'bg-blue-500' :
                    zone.includes('AU') ? 'bg-amber-500' : 'bg-purple-500'
                  }`} />
                  <span className="text-sm font-medium text-foreground">{zone}</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {zone.includes('UA') ? 'Zone d\'habitat' :
                   zone.includes('UB') ? 'Zone d\'activités' :
                   zone.includes('AU') ? 'À urbaniser' : 'Nature'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Urban Projects */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Projets urbains en cours
          </h4>
          <ul className="space-y-3">
            {urbanAnalysis.urbanData.urbanProjects.map((project, index) => (
              <li key={index} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-sm font-medium text-foreground">{project}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Planning Constraints */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            Contraintes d'urbanisme
          </h4>
          <ul className="space-y-3">
            {urbanAnalysis.urbanData.planningConstraints.map((constraint, index) => (
              <li key={index} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-foreground">{constraint}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Next Steps */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Étapes suivantes recommandées
          </h4>
          <ul className="space-y-3 mb-4">
            {urbanAnalysis.recommendations.nextSteps.map((step, index) => (
              <li key={index} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-foreground">{step}</span>
              </li>
            ))}
          </ul>

          <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg">
            <h5 className="font-medium text-foreground mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-green-600" />
              Contacts municipaux
            </h5>
            <div className="text-sm text-muted-foreground space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Mairie</p>
                  <p>{urbanAnalysis.recommendations.contacts.cityHall}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Service d'urbanisme</p>
                  <p>{urbanAnalysis.recommendations.contacts.urbanismService}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Département urbanisme</p>
                  <p>{urbanAnalysis.recommendations.contacts.planningDepartment}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <Info className="w-5 h-5 text-primary" />
          Analyse urbaine détaillée
        </h3>
        <div className="prose prose-sm max-w-none text-muted-foreground">
          <p>{urbanAnalysis.analysis}</p>
        </div>
      </div>
    </div>
  );
}