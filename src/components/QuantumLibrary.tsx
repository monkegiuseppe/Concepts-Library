// src/components/QuantumLibrary.tsx

import { useState, useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import NavigationPanel from './NavigationPanel.tsx';
import VisualizationArea from './VisualizationArea.tsx';
import ExplanationPanel from './ExplanationPanel.tsx';
import { library } from '../data/quantumConcepts.ts';
import type { QuantumConcept } from '../types/index.ts';

interface Props {
  onBack: () => void;
}

const QuantumLibrary = ({ onBack }: Props) => {
  const [activeConceptId, setActiveConceptId] = useState<string | null>(null);

  const activeConcept = useMemo((): QuantumConcept | null => {
    if (!activeConceptId) return null;
    return library.find((c: QuantumConcept) => c.id === activeConceptId) || null;
  }, [activeConceptId]);

  return (
    <div className="bg-gray-900 text-gray-200 flex h-screen antialiased font-sans">
      <div className="w-64 bg-gray-800 p-4 flex flex-col shadow-lg">
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={onBack}
            className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
          >
            <ArrowLeft size={18} className="text-white" />
          </button>
          <h1 className="text-xl font-bold text-white">Concept Library</h1>
        </div>
        <NavigationPanel
          concepts={library}
          activeConceptId={activeConceptId}
          onSelectConcept={setActiveConceptId}
        />
      </div>
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <VisualizationArea concept={activeConcept} />
        <ExplanationPanel concept={activeConcept} />
      </main>
    </div>
  );
};

export default QuantumLibrary;
