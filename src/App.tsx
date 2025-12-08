// src/App.tsx

import { useState } from 'react';
import MainMenu from './components/MainMenu.tsx';
import QuantumLibrary from './components/QuantumLibrary.tsx';
import StandardModelLibrary from './components/StandardModelLibrary.tsx';

type LibraryView = 'menu' | 'quantum' | 'standard-model';

function App() {
  const [currentView, setCurrentView] = useState<LibraryView>('menu');

  const handleSelectLibrary = (library: 'quantum' | 'standard-model') => {
    setCurrentView(library);
  };

  const handleBackToMenu = () => {
    setCurrentView('menu');
  };

  if (currentView === 'menu') {
    return <MainMenu onSelectLibrary={handleSelectLibrary} />;
  }

  if (currentView === 'quantum') {
    return <QuantumLibrary onBack={handleBackToMenu} />;
  }

  if (currentView === 'standard-model') {
    return <StandardModelLibrary onBack={handleBackToMenu} />;
  }

  return null;
}

export default App;
