'use client';

import React, { useState, useEffect } from 'react';

interface SurfaceData {
  id: string;
  destination: string;
  subDestination: string;
  surfaceBefore: string;
  surfaceCreated: string;
  surfaceCreatedByChange: string;
  surfaceRemoved: string;
  surfaceRemovedByChange: string;
  total: string;
}

export default function CerfaSurfacesTable() {
  const [surfaceData, setSurfaceData] = useState<SurfaceData[]>([]);

  useEffect(() => {
    setSurfaceData([
      {
        id: 'agricultural-farming',
        destination: 'Exploitation agricole et forestière',
        subDestination: 'Exploitation agricole',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'agricultural-forest',
        destination: 'Exploitation agricole et forestière',
        subDestination: 'Exploitation forestière',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'housing-housing',
        destination: 'Habitation',
        subDestination: 'Logement',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'housing-hosting',
        destination: 'Habitation',
        subDestination: 'Hébergement',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'commerce-crafts',
        destination: 'Commerce et activités de service',
        subDestination: 'Artisanat et commerce de détail',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'commerce-catering',
        destination: 'Commerce et activités de service',
        subDestination: 'Restauration',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'commerce-wholesale',
        destination: 'Commerce et activités de service',
        subDestination: 'Commerce de gros',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'commerce-client',
        destination: 'Commerce et activités de service',
        subDestination: 'Activités de services où s\'effectue l\'accueil d\'une clientèle',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'cinema',
        destination: 'Commerce et activités de service',
        subDestination: 'Cinéma',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'hotels',
        destination: 'Commerce et activités de service',
        subDestination: 'Hôtels / Autres hébergements touristiques',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'admin-offices',
        destination: 'Équipement d\'intérêt collectif et services publics',
        subDestination: 'Locaux et bureaux accueillant du public des administrations',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'admin-technical',
        destination: 'Équipement d\'intérêt collectif et services publics',
        subDestination: 'Locaux techniques et industriels des administrations',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'admin-education',
        destination: 'Équipement d\'intérêt collectif et services publics',
        subDestination: 'Établissements d\'enseignement, de santé et d\'action sociale',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'admin-culture',
        destination: 'Équipement d\'intérêt collectif et services publics',
        subDestination: 'Salles d\'art et de spectacles',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'admin-sports',
        destination: 'Équipement d\'intérêt collectif et services publics',
        subDestination: 'Équipements sportifs',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'admin-cults',
        destination: 'Équipement d\'intérêt collectif et services publics',
        subDestination: 'Lieux de culte / Autres équipements',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'industry',
        destination: 'Autres activités des secteurs primaires, secondaire ou tertiaire',
        subDestination: 'Industrie',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'warehouse',
        destination: 'Autres activités des secteurs primaires, secondaire ou tertiaire',
        subDestination: 'Entrepôt',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'office',
        destination: 'Autres activités des secteurs primaires, secondaire ou tertiaire',
        subDestination: 'Bureau',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'convention',
        destination: 'Autres activités des secteurs primaires, secondaire ou tertiaire',
        subDestination: 'Centre de congrès et d\'exposition',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      },
      {
        id: 'online-food',
        destination: 'Autres activités des secteurs primaires, secondaire ou tertiaire',
        subDestination: 'Cuisine dédiée à la vente en ligne',
        surfaceBefore: '',
        surfaceCreated: '',
        surfaceCreatedByChange: '',
        surfaceRemoved: '',
        surfaceRemovedByChange: '',
        total: ''
      }
    ]);
  }, []);

  const updateSurfaceData = (id: string, field: keyof SurfaceData, value: string) => {
    setSurfaceData(prev => prev.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ));
    calculateRowTotal(id);
    calculateColumnTotals();
  };

  const calculateRowTotal = (id: string) => {
    const row = surfaceData.find(item => item.id === id);
    if (row) {
      const A = parseFloat(row.surfaceBefore) || 0;
      const B = parseFloat(row.surfaceCreated) || 0;
      const C = parseFloat(row.surfaceCreatedByChange) || 0;
      const D = parseFloat(row.surfaceRemoved) || 0;
      const E = parseFloat(row.surfaceRemovedByChange) || 0;
      const total = (A + B + C - D - E).toFixed(2);
      updateSurfaceData(id, 'total', total);
    }
  };

  const calculateColumnTotals = () => {
    const totals = {
      A: 0, B: 0, C: 0, D: 0, E: 0, GrandTotal: 0
    };

    surfaceData.forEach(row => {
      totals.A += parseFloat(row.surfaceBefore) || 0;
      totals.B += parseFloat(row.surfaceCreated) || 0;
      totals.C += parseFloat(row.surfaceCreatedByChange) || 0;
      totals.D += parseFloat(row.surfaceRemoved) || 0;
      totals.E += parseFloat(row.surfaceRemovedByChange) || 0;
      totals.GrandTotal += parseFloat(row.total) || 0;
    });

    return totals;
  };

  const getDestinations = () => {
    const destinations = new Map();
    surfaceData.forEach(item => {
      if (!destinations.has(item.destination)) {
        destinations.set(item.destination, []);
      }
      destinations.get(item.destination).push(item);
    });
    return Array.from(destinations.entries()).map(([destination, items]) => ({
      destination,
      items
    }));
  };

  const destinations = surfaceData.length > 0 ? getDestinations() : [];
  const columnTotals = surfaceData.length > 0 ? calculateColumnTotals() : { A: 0, B: 0, C: 0, D: 0, E: 0, GrandTotal: 0 };

  if (surfaceData.length === 0) {
    return (
      <div className="text-center py-8">
        <p>Chargement du tableau...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
        <div className="text-center max-w-full">
          <h3 className="text-xl font-bold mb-2">
            4.4 Destination, sous-destination des constructions et tableau des surfaces
          </h3>
          <p className="text-sm text-gray-600">
            Surface de plancher en m² (article R.111-22 du code de l'urbanisme)
          </p>
        </div>

        {/* Documentation détaillée */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
          <h4 className="text-lg font-bold text-blue-900 mb-4">📋 Documentation détaillée du tableau</h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <h5 className="font-bold text-blue-800 mb-2">🏗️ Destinations</h5>
                <p className="text-sm text-blue-700">
                  Classification principale des bâtiments selon l'<strong>article R.151-27</strong> du code de l'urbanisme
                </p>
                <div className="mt-2 text-xs text-blue-600">
                  Ex: Exploitation agricole et forestière, Habitation, Commerce, etc.
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <h5 className="font-bold text-blue-800 mb-2">📂 Sous-destinations</h5>
                <p className="text-sm text-blue-700">
                  Classification détaillée selon l'<strong>article R.151-28</strong> du code de l'urbanisme
                </p>
                <div className="mt-2 text-xs text-blue-600">
                  Ex: Exploitation agricole, Logement, Restauration, Équipements sportifs, etc.
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <h5 className="font-bold text-blue-800 mb-2">📊 Calcul des surfaces</h5>
                <div className="text-sm text-blue-700 space-y-1">
                  <p><strong>(A)</strong> Surface existante avant travaux</p>
                  <p><strong>(B)</strong> Surface créée par les travaux</p>
                  <p><strong>(C)</strong> Surface créée par changement de destination</p>
                  <p><strong>(D)</strong> Surface supprimée par les travaux</p>
                  <p><strong>(E)</strong> Surface supprimée par changement de destination</p>
                </div>
                <div className="mt-3 p-2 bg-blue-100 rounded text-sm text-blue-800 font-medium">
                  Surface totale = (A) + (B) + (C) - (D) - (E)
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h5 className="font-bold text-yellow-800 mb-2">⚠️ Définitions légales</h5>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• <strong>Surface de plancher :</strong> Définie à l'article R.111-22 du code de l'urbanisme</li>
              <li>• <strong>Changement de destination :</strong> Modification de l'affectation principale d'un local</li>
              <li>• <strong>Surface créée :</strong> Augmentation de surface due à des travaux neufs</li>
              <li>• <strong>Surface supprimée :</strong> Diminution de surface due à des travaux de démolition</li>
            </ul>
          </div>
        </div>

        {/* Notice explicative importante */}
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-6">
          <h5 className="font-bold text-amber-900 mb-4 text-lg">📝 Notice explicative importante</h5>
          <div className="text-sm text-amber-800 space-y-3">
            <div>
              <strong className="text-amber-900">[7]</strong> Vous pouvez vous aider de la fiche d'aide pour le calcul des surfaces disponible sur www.service-public.fr.
            </div>
            <div>
              <strong className="text-amber-900">[8]</strong> Il peut s'agir soit d'une surface nouvelle construite à l'occasion des travaux, soit d'une surface résultant de la transformation d'un local non constitutif de surface de plancher (ex : transformation du garage d'une habitation en chambre).
            </div>
            <div>
              <strong className="text-amber-900">[9]</strong> Le changement de destination consiste à transformer une surface existante de l'une des cinq destinations mentionnées dans le tableau vers une autre de ces destinations. Par exemple : la transformation de surfaces de commerces et activités de service en habitation.
            </div>
            <div>
              <strong className="text-amber-900">[10]</strong> Le changement de sous-destination consiste à transformer une surface existante de l'une des vingt sous-destinations mentionnées dans le tableau vers une autre de ces sous-destinations. Par exemple : la transformation de surfaces d'entrepôt en bureau ou en salle d'art et de spectacles.
            </div>
            <div>
              <strong className="text-amber-900">[11]</strong> Il peut s'agir soit d'une surface démolie à l'occasion des travaux, soit d'une surface résultant de la transformation d'un local constitutif de surface de plancher (ex : transformation d'un commerce en local technique dans un immeuble commercial).
            </div>
          </div>
        </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1500px] border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-50">
              <th className="border border-gray-300 p-4 text-left font-medium min-w-[160px]">
                Destinations<br />
                <span className="text-xs font-normal text-gray-600">Article R.151-27 du code de l'urbanisme</span>
              </th>
              <th className="border border-gray-300 p-4 text-left font-medium min-w-[220px]">
                Sous-destinations<br />
                <span className="text-xs font-normal text-gray-600">Article R.151-28 du code de l'urbanisme</span>
              </th>
              <th className="border border-gray-300 p-3 text-center font-medium min-w-[140px]">
                Surface existante avant travaux<br />
                <span className="text-xs font-normal text-gray-600">(A)</span>
              </th>
              <th className="border border-gray-300 p-3 text-center font-medium min-w-[140px]">
                Surface créée<br />
                <span className="text-xs font-normal text-gray-600">(B)</span>
              </th>
              <th className="border border-gray-300 p-3 text-center font-medium min-w-[180px]">
                Surface créée par changement de destination ou de sous-destination<br />
                <span className="text-xs font-normal text-gray-600">(C)</span>
              </th>
              <th className="border border-gray-300 p-3 text-center font-medium min-w-[140px]">
                Surface supprimée<br />
                <span className="text-xs font-normal text-gray-600">(D)</span>
              </th>
              <th className="border border-gray-300 p-3 text-center font-medium min-w-[200px]">
                Surface supprimée par changement de destination ou de sous-destination<br />
                <span className="text-xs font-normal text-gray-600">(E)</span>
              </th>
              <th className="border border-gray-300 p-3 text-center font-medium min-w-[140px]">
                Surface totale<br />
                <span className="text-xs font-normal text-gray-600">(A)+(B)+(C)-(D)-(E)</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {destinations.map(({ destination, items }, destIndex) => (
              <React.Fragment key={destination}>
                {items.map((item, subIndex) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className={`border border-gray-300 p-3 text-sm font-medium ${subIndex === 0 ? 'bg-gray-50' : ''}`}>
                      {subIndex === 0 ? destination : ''}
                    </td>
                    <td className={`border border-gray-300 p-3 text-sm ${subIndex === 0 ? 'bg-gray-50' : ''}`}>
                      {item.subDestination}
                    </td>
                    <td className="border border-gray-300 p-2 text-center">
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={item.surfaceBefore}
                        onChange={(e) => updateSurfaceData(item.id, 'surfaceBefore', e.target.value)}
                        className="w-full p-1 text-center border rounded"
                      />
                    </td>
                    <td className="border border-gray-300 p-2 text-center">
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={item.surfaceCreated}
                        onChange={(e) => updateSurfaceData(item.id, 'surfaceCreated', e.target.value)}
                        className="w-full p-1 text-center border rounded"
                      />
                    </td>
                    <td className="border border-gray-300 p-2 text-center">
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={item.surfaceCreatedByChange}
                        onChange={(e) => updateSurfaceData(item.id, 'surfaceCreatedByChange', e.target.value)}
                        className="w-full p-1 text-center border rounded"
                      />
                    </td>
                    <td className="border border-gray-300 p-2 text-center">
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={item.surfaceRemoved}
                        onChange={(e) => updateSurfaceData(item.id, 'surfaceRemoved', e.target.value)}
                        className="w-full p-1 text-center border rounded"
                      />
                    </td>
                    <td className="border border-gray-300 p-2 text-center">
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={item.surfaceRemovedByChange}
                        onChange={(e) => updateSurfaceData(item.id, 'surfaceRemovedByChange', e.target.value)}
                        className="w-full p-1 text-center border rounded"
                      />
                    </td>
                    <td className="border border-gray-300 p-2 text-center">
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        readOnly
                        value={item.total}
                        className="w-full p-1 text-center bg-gray-100 font-bold text-blue-600 border rounded"
                      />
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
            <tr className="bg-gray-100 font-bold">
              <td colSpan={2} className="border border-gray-300 p-3 text-center">
                Totaux
              </td>
              <td className="border border-gray-300 p-2 text-center">
                {columnTotals.A.toFixed(2)}
              </td>
              <td className="border border-gray-300 p-2 text-center">
                {columnTotals.B.toFixed(2)}
              </td>
              <td className="border border-gray-300 p-2 text-center">
                {columnTotals.C.toFixed(2)}
              </td>
              <td className="border border-gray-300 p-2 text-center">
                {columnTotals.D.toFixed(2)}
              </td>
              <td className="border border-gray-300 p-2 text-center">
                {columnTotals.E.toFixed(2)}
              </td>
              <td className="border border-gray-300 p-2 text-center font-bold text-blue-600">
                {columnTotals.GrandTotal.toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}