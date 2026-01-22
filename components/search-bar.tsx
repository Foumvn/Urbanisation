'use client';

import { useState, useEffect } from 'react';
import { Search, MapPin, AlertCircle, Building2, Hash } from 'lucide-react';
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
  description?: string;
}

interface SearchBarProps {
  onParcelSelected: (parcel: Parcel) => void;
}

export default function SearchBar({ onParcelSelected }: SearchBarProps) {
  const [searchType, setSearchType] = useState<'address' | 'reference' | 'city'>('address');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Parcel[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState('');

  const searchParcels = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setShowResults(false);

    try {
      let parcels: Parcel[] = [];

      switch (searchType) {
        case 'address':
          const addressResult = MockDataService.searchParcelByAddress(query);
          parcels = [{
            id: addressResult.id,
            address: addressResult.address,
            surface: addressResult.surface,
            zone: addressResult.zone,
            city: addressResult.city,
            coordinates: addressResult.coordinates,
            reference: addressResult.reference,
            department: addressResult.department,
            section: addressResult.section,
            numero: addressResult.numero,
            description: addressResult.description
          }];
          break;

        case 'reference':
          const refResult = MockDataService.getParcelByReference(query);
          if (refResult) {
            parcels = [{
              id: refResult.id,
              address: refResult.address,
              surface: refResult.surface,
              zone: refResult.zone,
              city: refResult.city,
              coordinates: refResult.coordinates,
              reference: refResult.reference,
              department: refResult.department,
              section: refResult.section,
              numero: refResult.numero,
              description: refResult.description
            }];
          }
          break;

        case 'city':
          const cityParcels = MockDataService.getParcelsByCity(query);
          parcels = cityParcels.map(parcel => ({
            id: parcel.id,
            address: parcel.address,
            surface: parcel.surface,
            zone: parcel.zone,
            city: parcel.city,
            coordinates: parcel.coordinates,
            reference: parcel.reference,
            department: parcel.department,
            section: parcel.section,
            numero: parcel.numero,
            description: parcel.description
          }));
          break;

        default:
          throw new Error('Type de recherche invalide');
      }

      if (parcels.length > 0) {
        setResults(parcels);
        setShowResults(true);
      } else {
        setError('Aucune parcelle trouvée');
        setShowResults(false);
      }
    } catch (err) {
      setError(`Erreur: ${err.message}`);
      setShowResults(false);
    } finally {
      setLoading(false);
    }
  };

  const handleParcelClick = (parcel: Parcel) => {
    onParcelSelected(parcel);
    setShowResults(false);
    setQuery('');
  };

  const getSearchPlaceholder = () => {
    switch (searchType) {
      case 'address':
        return 'Ex: 10 rue de la Paix, Paris';
      case 'reference':
        return 'Ex: 333810000AH0030';
      case 'city':
        return 'Ex: Paris, Lyon, Marseille';
      default:
        return 'Entrez votre recherche';
    }
  };

  const getSearchIcon = () => {
    switch (searchType) {
      case 'address':
        return <MapPin className="w-5 h-5 text-muted-foreground" />;
      case 'reference':
        return <Hash className="w-5 h-5 text-muted-foreground" />;
      case 'city':
        return <Building2 className="w-5 h-5 text-muted-foreground" />;
      default:
        return <Search className="w-5 h-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-start gap-2 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center flex-shrink-0">
            <Search className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Recherche de parcelle cadastrale</h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              Trouvez des parcelles par adresse, référence cadastrale ou ville
            </p>
          </div>
        </div>

        {/* Search Type Selector */}
        <div className="flex gap-2 mb-4 p-1 bg-muted rounded-lg">
          {[
            { type: 'address', label: 'Adresse', icon: <MapPin className="w-4 h-4" /> },
            { type: 'reference', label: 'Référence', icon: <Hash className="w-4 h-4" /> },
            { type: 'city', label: 'Ville', icon: <Building2 className="w-4 h-4" /> },
          ].map(({ type, label, icon }) => (
            <button
              key={type}
              onClick={() => {
                setSearchType(type as any);
                setQuery('');
                setShowResults(false);
                setError('');
              }}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all flex-1 justify-center ${
                searchType === type
                  ? 'bg-background shadow-sm text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {icon}
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={searchParcels} className="space-y-4">
          <div className="relative">
            {getSearchIcon()}
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={getSearchPlaceholder()}
              className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition text-foreground placeholder:text-muted-foreground bg-card"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold py-3 rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Recherche en cours...' : `Rechercher par ${searchType}`}
          </button>
        </form>

        {/* Error Message */}
        {error && (
          <div className="mt-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Search Results */}
        {showResults && results.length > 0 && (
          <div className="mt-6 space-y-3">
            <h3 className="font-semibold text-foreground mb-3">
              {results.length} parcelle(s) trouvée(s)
            </h3>
            {results.map((parcel) => (
              <div
                key={parcel.id}
                onClick={() => handleParcelClick(parcel)}
                className="p-4 border border-border rounded-lg bg-card hover:bg-accent/50 cursor-pointer transition-all hover:shadow-md"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="font-medium text-foreground">{parcel.address}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Référence: {parcel.reference || parcel.id} • Surface: {parcel.surface} • Zone: {parcel.zone}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {parcel.city} {parcel.department && `(${parcel.department})`}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">CLIC POUR ANALYSER</div>
                    <div className="text-sm font-medium text-primary">Voir détails</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {showResults && results.length === 0 && (
          <div className="mt-6 p-6 border border-border rounded-lg bg-card text-center">
            <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-medium text-foreground mb-2">Aucune parcelle trouvée</h3>
            <p className="text-sm text-muted-foreground">
              Essayez une recherche plus large ou un autre type de recherche.
            </p>
          </div>
        )}
      </div>

      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 sm:p-6 flex gap-3">
        <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-foreground mb-1">Notice légale</h3>
          <p className="text-sm text-muted-foreground">
            Ce site fournit une synthèse simplifiée du PLU à titre strictement informatif.
            Les règles d'urbanisme sont complexes. Consultez toujours les services d'urbanisme de votre commune pour les informations officielles.
          </p>
        </div>
      </div>
    </div>
  );
}
