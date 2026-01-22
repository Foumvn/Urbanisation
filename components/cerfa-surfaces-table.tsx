'use client';

import React, { useState, useEffect } from 'react';
import { Calculator, Grid3X3 } from 'lucide-react';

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

    setSurfaceData(prev => prev.map(row => ({ ...row })));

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

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Calculator className="w-6 h-6 text-primary" />
        <div>
          <h3 className="text-xl font-bold text-foreground">
            4.4 Destination, sous-destination des constructions et tableau des surfaces
          </h3>
          <p className="text-sm text-muted-foreground">
            Surface de plancher en m² (article R.111-22 du code de l'urbanisme)
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-primary/10 to-primary/5 border-b border-primary/20">
              <tr>
                <th className="text-left p-4 px-6 font-semibold text-foreground text-sm border-r border-border">
                  Destinations<br />
                  <span className="text-xs font-normal text-muted-foreground">
                    (article R.151-27 du code de l'urbanisme)
                  </span>
                </th>
                <th className="text-left p-4 px-6 font-semibold text-foreground text-sm border-r border-border">
                  Sous-destinations<br />
                  <span className="text-xs font-normal text-muted-foreground">
                    (article R.151-28 du code de l'urbanisme)
                  </span>
                </th>
                <th className="text-center p-4 px-6 font-semibold text-foreground text-sm border-r border-border">
                  Surface existante avant travaux<br />
                  <span className="text-xs font-normal text-muted-foreground">(A)</span>
                </th>
                <th className="text-center p-4 px-6 font-semibold text-foreground text-sm border-r border-border">
                  Surface créée<br />
                  <span className="text-xs font-normal text-muted-foreground">(B)</span>
                </th>
                <th className="text-center p-4 px-6 font-semibold text-foreground text-sm border-r border-border">
                  Surface créée par changement de destination<br />
                  <span className="text-xs font-normal text-muted-foreground">(C)</span>
                </th>
                <th className="text-center p-4 px-6 font-semibold text-foreground text-sm border-r border-border">
                  Surface supprimée<br />
                  <span className="text-xs font-normal text-muted-foreground">(D)</span>
                </th>
                <th className="text-center p-4 px-6 font-semibold text-foreground text-sm border-r border-border">
                  Surface supprimée par changement de destination<br />
                  <span className="text-xs font-normal text-muted-foreground">(E)</span>
                </th>
                <th className="text-center p-4 px-6 font-semibold text-foreground text-sm">
                  Surface totale =<br />
                  <span className="text-xs font-normal text-muted-foreground">(A)+(B)+(C)-(D)-(E)</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {destinations.map(({ destination, items }, destIndex) => (
                <React.Fragment key={destination}>
                  {items.map((item, subIndex) => (
                    <tr
                      key={item.id}
                      className={`hover:bg-muted/50 transition-colors ${
                        subIndex === 0 ? 'bg-muted/30' : ''
                      }`}
                    >
                      <td className="p-4 px-6 text-sm font-medium text-foreground border-r border-border">
                        {subIndex === 0 && (
                          <div className="flex items-center gap-2">
                            <Grid3X3 className="w-4 h-4 text-primary" />
                            {destination}
                          </div>
                        )}
                      </td>
                      <td className="p-4 px-6 text-sm text-foreground border-r border-border">
                        {item.subDestination}
                      </td>
                      <td className="p-4 px-6 text-center border-r border-border">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={item.surfaceBefore}
                          onChange={(e) => updateSurfaceData(item.id, 'surfaceBefore', e.target.value)}
                          className="w-full p-2 text-center border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="0"
                        />
                      </td>
                      <td className="p-4 px-6 text-center border-r border-border">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={item.surfaceCreated}
                          onChange={(e) => updateSurfaceData(item.id, 'surfaceCreated', e.target.value)}
                          className="w-full p-2 text-center border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="0"
                        />
                      </td>
                      <td className="p-4 px-6 text-center border-r border-border">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={item.surfaceCreatedByChange}
                          onChange={(e) => updateSurfaceData(item.id, 'surfaceCreatedByChange', e.target.value)}
                          className="w-full p-2 text-center border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="0"
                        />
                      </td>
                      <td className="p-4 px-6 text-center border-r border-border">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={item.surfaceRemoved}
                          onChange={(e) => updateSurfaceData(item.id, 'surfaceRemoved', e.target.value)}
                          className="w-full p-2 text-center border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="0"
                        />
                      </td>
                      <td className="p-4 px-6 text-center border-r border-border">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={item.surfaceRemovedByChange}
                          onChange={(e) => updateSurfaceData(item.id, 'surfaceRemovedByChange', e.target.value)}
                          className="w-full p-2 text-center border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="0"
                        />
                      </td>
                      <td className="p-4 px-6 text-center">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          readOnly
                          value={item.total}
                          className="w-full p-2 text-center bg-muted/50 font-semibold text-primary border rounded-lg"
                        />
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
              <tr className="bg-gradient-to-r from-primary/10 to-primary/5 border-t-2 border-primary">
                <td
                  colSpan={2}
                  className="p-4 px-6 text-sm font-bold text-foreground text-center border-r border-primary/20"
                >
                  Surfaces totales (en m²)
                </td>
                <td className="p-4 px-6 text-center border-r border-primary/20">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    readOnly
                    value={columnTotals.A.toFixed(2)}
                    className="w-full p-2 text-center bg-primary/20 font-bold text-primary border rounded-lg"
                  />
                </td>
                <td className="p-4 px-6 text-center border-r border-primary/20">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    readOnly
                    value={columnTotals.B.toFixed(2)}
                    className="w-full p-2 text-center bg-primary/20 font-bold text-primary border rounded-lg"
                  />
                </td>
                <td className="p-4 px-6 text-center border-r border-primary/20">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    readOnly
                    value={columnTotals.C.toFixed(2)}
                    className="w-full p-2 text-center bg-primary/20 font-bold text-primary border rounded-lg"
                  />
                </td>
                <td className="p-4 px-6 text-center border-r border-primary/20">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    readOnly
                    value={columnTotals.D.toFixed(2)}
                    className="w-full p-2 text-center bg-primary/20 font-bold text-primary border rounded-lg"
                  />
                </td>
                <td className="p-4 px-6 text-center border-r border-primary/20">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    readOnly
                    value={columnTotals.E.toFixed(2)}
                    className="w-full p-2 text-center bg-primary/20 font-bold text-primary border rounded-lg"
                  />
                </td>
                <td className="p-4 px-6 text-center">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    readOnly
                    value={columnTotals.GrandTotal.toFixed(2)}
                    className="w-full p-2 text-center bg-primary/30 font-bold text-primary border rounded-lg"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}