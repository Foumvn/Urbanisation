'use client';

import { useState } from 'react';
import { Search, MapPin, WifiOff, Database, RefreshCw } from 'lucide-react';
import { searchParcelByAddress } from '@/lib/mockData';

export default function ParcelSearch() {
  const [address, setAddress] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [useMockData, setUseMockData] = useState(true); // Utiliser les données mockées par défaut

  const handleSearch = async () => {
    if (!address.trim()) {
      setError('Veuillez entrer une adresse');
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('Recherche pour:', { address });
      console.log('Mode de données:', useMockData ? 'Mockées locales' : 'Backend');

      let data;

      if (useMockData) {
        // Utiliser les données mockées locales
        data = searchParcelByAddress(address);
        console.log('Données mockées générées:', data);
      } else {
        // Utiliser le backend
        console.log('Envoi de la requête au backend:', { address });

        const response = await fetch('/api/parcels/search/address', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ address }),
        });

        console.log('Réponse HTTP:', response.status);

        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        data = await response.json();
        console.log('Données reçues du backend:', data);
      }

      setResult(data);
    } catch (err) {
      console.error('Erreur détaillée:', err);
      setError(`Erreur: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSearch = (testAddress: string) => {
    setAddress(testAddress);
    setTimeout(() => {
      handleSearch();
    }, 100);
  };

  const clearResults = () => {
    setResult(null);
    setError('');
    setAddress('');
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        {/* En-tête avec toggle de mode */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Recherche de parcelle</h1>
              <p className="text-sm text-gray-600">Simulation avec données mockées locales</p>
            </div>
          </div>

          {/* Toggle pour choisir le mode de données */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setUseMockData(true)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  useMockData
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Database className="w-4 h-4 inline mr-1" />
                Mock Local
              </button>
              <button
                onClick={() => setUseMockData(false)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  !useMockData
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <WifiOff className="w-4 h-4 inline mr-1" />
                Backend
              </button>
            </div>
          </div>
        </div>

        {/* Zone de recherche */}
        <div className="mb-6">
          <div className="flex gap-3">
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Entrez une adresse (ex: 25 avenue des Champs-Élysées, Paris)"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <div className="flex gap-2">
              <button
                onClick={handleSearch}
                disabled={loading}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                {loading ? 'Recherche...' : 'Rechercher'}
              </button>
              <button
                onClick={clearResults}
                className="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {error && (
            <div className="mt-2 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}
        </div>

        {/* Résultats */}
        {result && (
          <div className="space-y-4">
            {/* En-tête de résultat */}
            <div className={`p-4 rounded-lg border-2 ${
              result.success
                ? 'border-green-200 bg-green-50'
                : 'border-red-200 bg-red-50'
            }`}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold flex items-center gap-2">
                  {result.success ? (
                    <>
                      <span className="text-green-600">✅</span>
                      Parcelle trouvée !
                    </>
                  ) : (
                    <>
                      <span className="text-red-600">❌</span>
                      Erreur
                    </>
                  )}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                    {result.search?.openRouterGenerated
                      ? 'API OpenRouter'
                      : 'Données locales'
                    }
                  </span>
                  {useMockData && (
                    <span className="text-xs bg-blue-200 text-blue-700 px-2 py-1 rounded">
                      Mock Local
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                {result.message}
              </p>
              {result.search?.query && (
                <p className="text-xs text-gray-500 mt-1">
                  Adresse recherchée: {result.search.query}
                </p>
              )}
            </div>

            {result.success && result.parcel && (
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Informations de la parcelle
                </h4>

                {/* Informations principales */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                        Référence cadastrale
                      </label>
                      <p className="font-mono text-lg font-semibold text-blue-600">
                        {result.parcel.reference}
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                        Adresse
                      </label>
                      <p className="text-sm font-medium">{result.parcel.address}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                        Surface
                      </label>
                      <p className="text-lg font-semibold text-green-600">
                        {result.parcel.surface}
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                        Zone PLU
                      </label>
                      <p className="text-lg font-semibold text-purple-600">
                        {result.parcel.zone}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Coordonnées et localisation */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                      Ville
                    </label>
                    <p className="text-sm">{result.parcel.city}</p>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                      Département
                    </label>
                    <p className="text-sm">{result.parcel.department}</p>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                      Section / Numéro
                    </label>
                    <p className="text-sm font-mono">
                      {result.parcel.section} / {result.parcel.numero}
                    </p>
                  </div>
                </div>

                {result.parcel.coordinates && (
                  <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Coordonnées GPS
                    </label>
                    <p className="text-sm font-mono text-blue-700">
                      Latitude: {result.parcel.coordinates[1].toFixed(6)},
                      Longitude: {result.parcel.coordinates[0].toFixed(6)}
                    </p>
                  </div>
                )}

                {result.parcel.description && (
                  <div className="mb-6 p-4 bg-gray-100 rounded-lg">
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Description
                    </label>
                    <p className="text-sm text-gray-700">{result.parcel.description}</p>
                  </div>
                )}

                {result.parcel.mockData && (
                  <div className="mt-6 p-4 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Database className="w-4 h-4" />
                      <span className="font-semibold">Données mockées</span>
                    </div>
                    <p className="text-xs">
                      Ces données sont générées automatiquement pour le développement.
                      En production, des données réelles seront utilisées.
                    </p>
                    {result.parcel.notes && (
                      <p className="text-xs mt-1 opacity-75">{result.parcel.notes}</p>
                    )}
                  </div>
                )}

                {result.analysisPreview && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <h5 className="font-semibold mb-2 text-blue-800">Prévisualisation de l'analyse</h5>
                    <p className="text-sm text-blue-700">{result.analysisPreview}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Suggestions d'adresses et instructions */}
        {!result && (
          <div className="mt-6 space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Search className="w-4 h-4" />
                Adresses de test recommandées
              </h4>
              <p className="text-sm text-gray-600 mb-3">
                Essayez ces adresses pour tester la simulation avec données mockées :
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  onClick={() => handleQuickSearch("25 avenue des Champs-Élysées, Paris")}
                  className="text-left p-2 bg-white rounded border border-gray-200 hover:bg-blue-50 transition-colors text-sm"
                >
                  📍 25 avenue des Champs-Élysées, Paris
                </button>
                <button
                  onClick={() => handleQuickSearch("1 place de la Bourse, Bordeaux")}
                  className="text-left p-2 bg-white rounded border border-gray-200 hover:bg-blue-50 transition-colors text-sm"
                >
                  📍 1 place de la Bourse, Bordeaux
                </button>
                <button
                  onClick={() => handleQuickSearch("2 place Bellecour, Lyon")}
                  className="text-left p-2 bg-white rounded border border-gray-200 hover:bg-blue-50 transition-colors text-sm"
                >
                  📍 2 place Bellecour, Lyon
                </button>
                <button
                  onClick={() => handleQuickSearch("Vieux Port, Marseille")}
                  className="text-left p-2 bg-white rounded border border-gray-200 hover:bg-blue-50 transition-colors text-sm"
                >
                  📍 Vieux Port, Marseille
                </button>
                <button
                  onClick={() => handleQuickSearch("1 Capitole, Toulouse")}
                  className="text-left p-2 bg-white rounded border border-gray-200 hover:bg-blue-50 transition-colors text-sm"
                >
                  📍 1 Capitole, Toulouse
                </button>
                <button
                  onClick={() => handleQuickSearch("15 rue de la République, Ville")}
                  className="text-left p-2 bg-white rounded border border-gray-200 hover:bg-blue-50 transition-colors text-sm"
                >
                  📍 Adresse générique
                </button>
              </div>
            </div>

            {/* Instructions d'utilisation */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold mb-2">Comment utiliser cette simulation :</h4>
              <ol className="text-sm text-gray-700 space-y-1 list-decimal list-inside">
                <li>Sélectionnez "Mock Local" pour utiliser les données simulées (recommandé pour le développement)</li>
                <li>Entrez une adresse ou cliquez sur une adresse de test</li>
                <li>Les données sont générées instantanément sans appel API</li>
                <li>Comparez avec "Backend" pour tester la connexion au serveur réel</li>
                <li>Les données mockées sont identiques à celles du backend</li>
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}