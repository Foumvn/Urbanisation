'use client';

import { useState } from 'react';
import { FileText, CheckCircle, Clock, Trash2, Plus } from 'lucide-react';

interface File {
  id: number;
  name: string;
  status: 'completed' | 'in-progress';
  date: string;
  surface: string;
}

interface FilesSidebarProps {
  files: File[];
  selectedFile: any;
}

export default function FilesSidebar({ files, selectedFile }: FilesSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(['completed', 'in-progress']);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const completedFiles = files.filter((f) => f.status === 'completed');
  const inProgressFiles = files.filter((f) => f.status === 'in-progress');

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-card to-background overflow-hidden">
      {/* Header */}
      <div className="p-4 sm:p-6 border-b border-border">
        <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold rounded-lg hover:shadow-lg transition">
          <Plus className="w-5 h-5" />
          Nouveau dossier
        </button>
      </div>

      {/* Files List */}
      <div className="flex-1 overflow-auto">
        {/* En cours */}
        <div className="border-b border-border">
          <button
            onClick={() => toggleSection('in-progress')}
            className="w-full px-4 sm:px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition"
          >
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-600" />
              <span className="font-semibold text-foreground">En cours ({inProgressFiles.length})</span>
            </div>
            <span className="text-muted-foreground">{expandedSections.includes('in-progress') ? '−' : '+'}</span>
          </button>

          {expandedSections.includes('in-progress') && (
            <div className="px-2 sm:px-4 pb-2 space-y-2">
              {inProgressFiles.map((file) => (
                <div
                  key={file.id}
                  className="p-3 rounded-lg bg-amber-50 border border-amber-100 hover:bg-amber-100 transition cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <FileText className="w-4 h-4 text-amber-700 mt-0.5" />
                    <button className="opacity-0 group-hover:opacity-100 transition">
                      <Trash2 className="w-4 h-4 text-red-500 hover:text-red-700" />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-foreground line-clamp-2">{file.name}</p>
                  <p className="text-xs text-muted-foreground mt-2">{file.date}</p>
                  <p className="text-xs font-semibold text-amber-700 mt-1">{file.surface}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Terminés */}
        <div>
          <button
            onClick={() => toggleSection('completed')}
            className="w-full px-4 sm:px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="font-semibold text-foreground">Terminés ({completedFiles.length})</span>
            </div>
            <span className="text-muted-foreground">{expandedSections.includes('completed') ? '−' : '+'}</span>
          </button>

          {expandedSections.includes('completed') && (
            <div className="px-2 sm:px-4 pb-2 space-y-2">
              {completedFiles.map((file) => (
                <div
                  key={file.id}
                  className="p-3 rounded-lg bg-green-50 border border-green-100 hover:bg-green-100 transition cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <FileText className="w-4 h-4 text-green-700 mt-0.5" />
                    <button className="opacity-0 group-hover:opacity-100 transition">
                      <Trash2 className="w-4 h-4 text-red-500 hover:text-red-700" />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-foreground line-clamp-2">{file.name}</p>
                  <p className="text-xs text-muted-foreground mt-2">{file.date}</p>
                  <p className="text-xs font-semibold text-green-700 mt-1">{file.surface}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
