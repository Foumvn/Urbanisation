'use client';

import { useState, useEffect } from 'react';
import { Check, Clock, FileText, Send, CheckCircle, ChevronRight, Download } from 'lucide-react';
import { MockDataService } from '@/lib/mockService';

interface Step {
  step: number;
  name: string;
  description: string;
  status: 'current' | 'completed' | 'pending' | 'in-progress';
  duration: string;
  actions: string[];
}

interface ProcessData {
  parcelId: string;
  steps: Step[];
  totalDuration: string;
  estimatedCost: string;
}

export default function ProcessSteps({ parcelId }: { parcelId?: string }) {
  const [processData, setProcessData] = useState<ProcessData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (parcelId) {
      loadProcessData();
    }
  }, [parcelId]);

  const loadProcessData = async () => {
    if (!parcelId) return;

    setLoading(true);
    setError('');

    try {
      const processResult = MockDataService.generateProcess(parcelId, 'construction');
      const steps = processResult.steps.map((step, index) => ({
        step: step.step,
        title: step.name,
        description: step.description,
        status: step.status === 'current' ? 'in-progress' : step.status === 'pending' ? 'pending' : 'completed',
        duration: step.duration,
        actions: step.actions
      }));

      setProcessData({
        parcelId: parcelId,
        steps: steps,
        totalDuration: processResult.totalDuration,
        estimatedCost: processResult.estimatedCost
      });
    } catch (err) {
      setError(`Erreur: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  
  if (!parcelId) {
    return (
      <div className="text-center py-16">
        <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-muted-foreground mb-4">Processus de finalisation</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Sélectionnez une parcelle pour accéder au processus de finalisation.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Clock className="w-8 h-8 animate-spin text-primary" />
        <span className="ml-3 text-muted-foreground">Chargement du processus...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <CheckCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-muted-foreground mb-4">Erreur de chargement</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          {error}
        </p>
        <button
          onClick={loadProcessData}
          className="btn-primary"
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (!processData) {
    return (
      <div className="text-center py-16">
        <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-muted-foreground mb-4">Processus non disponible</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Le processus pour la parcelle {parcelId} n'est pas disponible pour le moment.
        </p>
        <button
          onClick={loadProcessData}
          className="btn-primary"
        >
          Actualiser
        </button>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100/20 text-green-600 dark:text-green-400 border-green-300/30';
      case 'in-progress':
        return 'bg-blue-100/20 text-blue-600 dark:text-blue-400 border-blue-300/30';
      case 'pending':
        return 'bg-slate-100/20 text-slate-600 dark:text-slate-400 border-slate-300/30';
      default:
        return '';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 animate-spin" />;
      case 'pending':
        return <ChevronRight className="w-5 h-5" />;
      default:
        return null;
    }
  };

  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold gradient-text">Processus de Finalisation DP</h2>
          <p className="text-muted-foreground mt-1">Suivi des étapes de votre dossier de permis - Parcelle {parcelId}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={loadProcessData}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-accent rounded-lg transition-all disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            Exporter DP
          </button>
        </div>
      </div>

      {/* Process Info */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Nombre d'étapes</p>
            <p className="font-bold text-primary">{processData.steps.length}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Durée estimée</p>
            <p className="font-semibold text-foreground">{processData.totalDuration}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Coût estimé</p>
            <p className="font-semibold text-primary">{processData.estimatedCost}</p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">Progression globale</p>
          <p className="text-sm font-bold gradient-text">
            {Math.round((processData.steps.filter(s => s.status === 'completed').length / processData.steps.length) * 100)}%
          </p>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
            style={{
              width: `${(processData.steps.filter(s => s.status === 'completed').length / processData.steps.length) * 100}%`
            }}
          ></div>
        </div>
      </div>

      {/* Steps Timeline */}
      <div className="space-y-4">
        {processData.steps.map((step, index) => (
          <div key={step.id} className="relative">
            {/* Connector Line */}
            {index < processData.steps.length - 1 && (
              <div
                className={`absolute left-5 lg:left-7 top-20 h-8 w-0.5 transition-all duration-300 ${
                  step.status === 'completed' ? 'bg-gradient-to-b from-green-500 to-primary' : 'bg-muted'
                }`}
              ></div>
            )}

            {/* Step Card */}
            <div className={`w-full text-left p-4 sm:p-6 rounded-xl border-2 transition-all duration-300 ${
                getStatusColor(step.status)
              }`}>
              <div className="flex gap-4">
                {/* Step Icon */}
                <div
                  className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${
                    step.status === 'completed'
                      ? 'bg-green-500/20'
                      : step.status === 'in-progress'
                        ? 'bg-blue-500/20'
                        : 'bg-slate-500/20'
                  }`}
                >
                  {getStatusIcon(step.status)}
                </div>

                {/* Step Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold">{step.title}</h3>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">{step.duration}</span>
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(step.status)}`}
                      >
                        {getStatusIcon(step.status)}
                        <span>
                          {step.status === 'completed'
                            ? 'Complété'
                            : step.status === 'in-progress'
                              ? 'En cours'
                              : 'À faire'}
                        </span>
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{step.description}</p>

                  {/* Step Actions */}
                  {step.actions && step.actions.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {step.actions.map((action, actionIndex) => (
                        <div key={actionIndex} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-current opacity-60"></div>
                          <span>{action}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button
          onClick={loadProcessData}
          disabled={loading}
          className="flex-1 px-4 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition-all duration-300 font-semibold disabled:opacity-50"
        >
          {loading ? 'Chargement...' : 'Mettre à jour le statut'}
        </button>
        <button className="flex-1 px-4 py-3 border-2 border-primary/30 text-primary rounded-lg hover:bg-primary/5 transition-all duration-300 font-semibold">
          Contacter support
        </button>
      </div>
    </div>
  );
}
