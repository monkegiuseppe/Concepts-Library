// src/components/MainMenu.tsx

import { Atom, Layers } from 'lucide-react';

interface Props {
  onSelectLibrary: (library: 'quantum' | 'standard-model') => void;
}

const MainMenu = ({ onSelectLibrary }: Props) => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">
            Physics Library
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Explore the fundamental concepts of quantum mechanics and particle physics
            through interactive visualizations
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <button
            onClick={() => onSelectLibrary('quantum')}
            className="group relative bg-gray-800 border border-gray-700 rounded-2xl p-8 text-left transition-all duration-300 hover:border-blue-500 hover:bg-gray-800/80 hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
                <Atom size={32} className="text-white" />
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-3">
                Quantum Concepts
              </h2>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                Interactive visualizations of quantum mechanics fundamentals including
                the Bloch sphere, quantum gates, operators, and mathematical operations.
              </p>
              
              <div className="flex flex-wrap gap-2">
                {['Bloch Sphere', 'Measurement', 'Bell States', 'Operators'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </button>

          <button
            onClick={() => onSelectLibrary('standard-model')}
            className="group relative bg-gray-800 border border-gray-700 rounded-2xl p-8 text-left transition-all duration-300 hover:border-fuchsia-500 hover:bg-gray-800/80 hover:scale-[1.02] hover:shadow-xl hover:shadow-fuchsia-500/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 to-amber-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-fuchsia-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-fuchsia-500/30 group-hover:scale-110 transition-transform">
                <Layers size={32} className="text-white" />
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-3">
                Standard Model
              </h2>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                Explore the fundamental particles of the universe - quarks, leptons,
                gauge bosons, and composite hadrons like baryons and mesons.
              </p>
              
              <div className="flex flex-wrap gap-2">
                {['Quarks', 'Leptons', 'Bosons', 'Hadrons'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-fuchsia-500/20 text-fuchsia-300 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </button>
        </div>

        <div className="mt-16 text-center text-gray-500 text-sm">
          <p>Built for physics enthusiasts and students</p>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;
