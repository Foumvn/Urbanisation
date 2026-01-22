'use client';

import { useState, useEffect } from 'react';
import {
  AlertCircle,
  CheckCircle,
  AlertTriangle,
  MapPin,
  Ruler,
  Building,
  RefreshCw,
  Download,
  Info,
  TrendingUp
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
  section?: string;
  numero?: string;
}

interface AnalysisData {
  summary: string;
  detailedAnalysis: string;
  zoning: string;
  constructibility: {
    cos: string;
    maxHeight: string;
    minSetback: string;
  };
  constraints: string[];
  recommendations: string[];
  mockData?: boolean;
}

interface UrbanData {
  city: string;
  urbanData: any;
  analysis: string;
  recommendations: any;
  mockData?: boolean;
}

interface CadastralViewerProps {
  parcel: Parcel;
}

export default function CadastralViewer({ parcel }: CadastralViewerProps) {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [urbanAnalysis, setUrbanAnalysis] = useState<UrbanData | null>(null);
  const [activeTab, setActiveTab] = useState<'parcel' | 'urban'>('parcel');
  const [error, setError] = useState('');

  // Load parcel analysis
  const loadParcelAnalysis = async () => {
    setLoading(true);
    setError('');

    try {
      const analysisResult = MockDataService.analyzeParcel({
        id: parcel.id,
        reference: parcel.reference || '',
        address: parcel.address,
        surface: parcel.surface,
        zone: parcel.zone,
        coordinates: parcel.coordinates,
        city: parcel.city,
        department: parcel.department || '',
        section: parcel.section || '',
        numero: parcel.numero || '',
        description: parcel.description || '',
        mockData: true
      });

      setAnalysis({
        summary: analysisResult.summary,
        detailedAnalysis: analysisResult.detailedAnalysis,
        zoning: analysisResult.zoning,
        constructibility: {
          cos: analysisResult.constructibility.cos,
          maxHeight: analysisResult.constructibility.maxHeight,
          minSetback: analysisResult.constructibility.minSetback
        },
        constraints: analysisResult.constraints,
        recommendations: analysisResult.recommendations,
        mockData: true
      });
    } catch (err) {
      setError(`Erreur: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Load urban analysis
  const loadUrbanAnalysis = async () => {
    setLoading(true);
    setError('');

    try {
      const urbanResult = MockDataService.analyzeUrbanCity(parcel.city);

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

  // Load both analyses when component mounts
  useEffect(() => {
    loadParcelAnalysis();
    loadUrbanAnalysis();
  }, [parcel.id, parcel.city]);

  const handleRefresh = () => {
    loadParcelAnalysis();
    loadUrbanAnalysis();
  };

  const getZoneColor = (zone: string) => {
    switch (zone) {
      case 'UA': return 'bg-green-50 border-green-200 text-green-700';
      case 'UB': return 'bg-blue-50 border-blue-200 text-blue-700';
      case 'AU': return 'bg-amber-50 border-amber-200 text-amber-700';
      case 'N': return 'bg-purple-50 border-purple-200 text-purple-700';
      default: return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  const getConstraintIcon = (constraint: string) => {
    if (constraint.toLowerCase().includes('aucune')) {
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    }
    return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <MapPin className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Analyse cadastrale et urbaine
            </h2>
            <p className="text-muted-foreground text-sm">
              Parcelle: {parcel.reference || parcel.id} • {parcel.address}
            </p>
          </div>
        </div>

        <button
          onClick={handleRefresh}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-accent rounded-lg transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Actualiser
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Tab Navigation */}
      <div className="flex gap-1 bg-muted p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('parcel')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2 ${
            activeTab === 'parcel'
              ? 'bg-background shadow-sm text-primary'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <MapPin className="w-4 h-4" />
          Analyse Parcelle
        </button>
        <button
          onClick={() => setActiveTab('urban')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2 ${
            activeTab === 'urban'
              ? 'bg-background shadow-sm text-primary'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Building className="w-4 h-4" />
          Analyse Urbaine ({parcel.city})
        </button>
      </div>

      {/* Tab Content */}
      <div className="animate-in fade-in duration-300">
        {activeTab === 'parcel' && (
          <div className="space-y-6">
            {/* Parcel Info */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Adresse</p>
                    <p className="font-semibold text-foreground">{parcel.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Ruler className="w-6 h-6 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Surface</p>
                    <p className="font-semibold text-foreground">{parcel.surface}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded border-2 ${getZoneColor(parcel.zone)}`} />
                  <div>
                    <p className="text-sm text-muted-foreground">Zone PLU</p>
                    <p className="font-semibold text-foreground">{parcel.zone}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Analysis Results */}
            {analysis && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Constructibility Rules */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Règles de constructibilité
                  </h3>

                  <div className="space-y-4">
                    <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                      <p className="text-sm text-muted-foreground mb-2">Coefficient d'occupation des sols (COS)</p>
                      <p className="font-bold text-blue-700">{analysis.constructibility.cos}</p>
                    </div>
                    <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
                      <p className="text-sm text-muted-foreground mb-2">Hauteur maximale</p>
                      <p className="font-bold text-amber-700">{analysis.constructibility.maxHeight}</p>
                    </div>
                    <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg">
                      <p className="text-sm text-muted-foreground mb-2">Recul minimaux</p>
                      <p className="font-bold text-purple-700">{analysis.constructibility.minSetback}</p>
                    </div>
                  </div>
                </div>

                {/* Constraints */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-primary" />
                    Contraintes et recommandations
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Contraintes détectées</h4>
                      <div className="space-y-2">
                        {analysis.constraints.map((constraint, index) => (
                          <div key={index} className="flex items-start gap-2">
                            {getConstraintIcon(constraint)}
                            <span className="text-sm text-foreground">{constraint}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-foreground mb-2">Recommandations</h4>
                      <div className="space-y-2">
                        {analysis.recommendations.map((recommendation, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-foreground">{recommendation}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Detailed Analysis */}
            {analysis && (
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Analyse détaillée</h3>
                <div className="prose prose-sm max-w-none text-muted-foreground">
                  <p>{analysis.detailedAnalysis}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'urban' && urbanAnalysis && (
          <div className="space-y-6">
            {/* Urban Data Header */}
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                  <Building className="w-5 h-5 text-primary" />
                  Analyse urbaine de {urbanAnalysis.city}
                </h3>
                <div className="text-sm text-muted-foreground">
                  Population: {urbanAnalysis.urbanData.population.toLocaleString()} habitants
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Maire</p>
                  <p className="font-semibold text-foreground">{urbanAnalysis.urbanData.mayor}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Surface</p>
                  <p className="font-semibold text-foreground">{urbanAnalysis.urbanData.area}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tendance</p>
                  <p className="font-semibold text-primary">{urbanAnalysis.urbanData.developmentTrend}</p>
                </div>
              </div>
            </div>

            {/* Urban Planning Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Zoning */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h4 className="font-bold text-foreground mb-3">Zonage urbain principal</h4>
                <div className="space-y-2">
                  {urbanAnalysis.urbanData.mainZones.map((zone: string, index: number) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        zone.includes('UA') ? 'bg-green-500' :
                        zone.includes('UB') ? 'bg-blue-500' :
                        zone.includes('AU') ? 'bg-amber-500' : 'bg-purple-500'
                      }`} />
                      <span className="text-sm text-foreground">{zone}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h4 className="font-bold text-foreground mb-3">Projets urbains en cours</h4>
                <ul className="space-y-2">
                  {urbanAnalysis.urbanData.urbanProjects.map((project: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <TrendingUp className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{project}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Constraints and Next Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Urban Constraints */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h4 className="font-bold text-foreground mb-3">Contraintes d'urbanisme</h4>
                <ul className="space-y-2">
                  {urbanAnalysis.urbanData.planningConstraints.map((constraint: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{constraint}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommendations */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h4 className="font-bold text-foreground mb-3">Étapes suivantes recommandées</h4>
                <ul className="space-y-2">
                  {urbanAnalysis.recommendations.nextSteps.map((step: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{step}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 p-3 bg-muted rounded-lg">
                  <h5 className="font-medium text-foreground mb-2">Contacts municipaux</h5>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>{urbanAnalysis.recommendations.contacts.cityHall}</p>
                    <p>{urbanAnalysis.recommendations.contacts.urbanismService}</p>
                    <p>{urbanAnalysis.recommendations.contacts.planningDepartment}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Urban Analysis Content */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Analyse urbaine détaillée</h3>
              <div className="prose prose-sm max-w-none text-muted-foreground">
                <p>{urbanAnalysis.analysis}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-8">
          <RefreshCw className="w-6 h-6 animate-spin text-primary" />
          <span className="ml-2 text-muted-foreground">Chargement de l'analyse...</span>
        </div>
      )}
    </div>
  );
}
