'use client';

import { useState } from 'react';
import { Menu, X, LogOut, Plus, ChevronDown, Building2 } from 'lucide-react';
import SearchBar from '@/components/search-bar';
import CadastralViewer from '@/components/cadastral-viewer';
import FilesSidebar from '@/components/files-sidebar';
import CerfaForm from '@/components/cerfa-form';
import ProcessSteps from '@/components/process-steps';
import UrbanAnalysis from '@/components/urban-analysis';

interface DashboardLayoutProps {
  user: { id: string; email: string };
  onLogout: () => void;
}

type TabType = 'search' | 'analysis' | 'cerfa' | 'process' | 'urban';

export default function DashboardLayout({ user, onLogout }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('search');
  const [selectedParcel, setSelectedParcel] = useState<any>(null);
  const [files, setFiles] = useState([
    { id: 1, name: 'Parcelle 123 - Rue de Paris', status: 'completed', date: '2025-01-15', surface: '2538 m²' },
    { id: 2, name: 'Parcelle 456 - Avenue des Champs', status: 'in-progress', date: '2025-01-16', surface: '1850 m²' },
    { id: 3, name: 'Parcelle 789 - Boulevard Haussmann', status: 'completed', date: '2025-01-10', surface: '3200 m²' },
  ]);

  return (
    <div className="flex h-screen bg-background flex-col lg:flex-row">
      <div className={`${
        sidebarOpen ? 'w-full lg:w-80' : 'hidden'
      } transition-all duration-300 overflow-hidden bg-card border-b lg:border-b-0 lg:border-r border-border flex-shrink-0 max-h-[55vh] lg:max-h-screen`}>
        <FilesSidebar files={files} selectedFile={selectedParcel} />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="border-b border-border bg-card backdrop-blur-sm px-4 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-accent rounded-lg transition-all lg:hidden text-foreground flex-shrink-0"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-foreground truncate">PlUrban</h1>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 dark:text-red-400 rounded-lg transition-all text-sm font-medium flex-shrink-0 ml-2"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Déco.</span>
          </button>
        </header>

        <div className="border-b border-border bg-card px-4 lg:px-8 flex gap-8 overflow-x-auto flex-shrink-0">
          {(['search', 'analysis', 'urban', 'cerfa', 'process'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-1 font-medium text-sm transition-all duration-300 border-b-2 whitespace-nowrap ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab === 'search' && 'Recherche'}
              {tab === 'analysis' && 'Analyse'}
              {tab === 'urban' && (
                <div className="flex items-center gap-1">
                  <Building2 className="w-4 h-4" />
                  <span>Urbaine</span>
                </div>
              )}
              {tab === 'cerfa' && 'Formulaire'}
              {tab === 'process' && 'Processus'}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {activeTab === 'search' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <SearchBar
                onParcelSelected={(parcel) => {
                  setSelectedParcel(parcel);
                  setActiveTab('analysis');
                }}
              />
            </div>
          )}
          {activeTab === 'analysis' && selectedParcel && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <CadastralViewer parcel={selectedParcel} />
            </div>
          )}
          {activeTab === 'urban' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <UrbanAnalysis selectedParcel={selectedParcel} />
            </div>
          )}
          {activeTab === 'cerfa' && selectedParcel && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <CerfaForm parcel={selectedParcel} />
            </div>
          )}
          {activeTab === 'process' && selectedParcel && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <ProcessSteps parcelId={selectedParcel.id} />
            </div>
          )}
          {activeTab === 'analysis' && !selectedParcel && (
            <div className="text-center py-16">
              <h2 className="text-muted-foreground mb-4">Sélectionnez une parcelle</h2>
              <button
                onClick={() => setActiveTab('search')}
                className="btn-primary"
              >
                Nouvelle recherche
              </button>
            </div>
          )}
          {activeTab === 'urban' && !selectedParcel && (
            <div className="text-center py-16">
              <Building2 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-muted-foreground mb-4">Analyse Urbaine</h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Effectuez d'abord une recherche de parcelle pour accéder à l'analyse urbaine complète de la ville.
              </p>
              <button
                onClick={() => setActiveTab('search')}
                className="btn-primary"
              >
                Commencer une recherche
              </button>
            </div>
          )}
          {activeTab === 'cerfa' && !selectedParcel && (
            <div className="text-center py-16">
              <h2 className="text-muted-foreground mb-4">Sélectionnez une parcelle</h2>
              <button
                onClick={() => setActiveTab('search')}
                className="btn-primary"
              >
                Nouvelle recherche
              </button>
            </div>
          )}
          {activeTab === 'process' && !selectedParcel && (
            <div className="text-center py-16">
              <h2 className="text-muted-foreground mb-4">Sélectionnez une parcelle</h2>
              <button
                onClick={() => setActiveTab('search')}
                className="btn-primary"
              >
                Nouvelle recherche
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
