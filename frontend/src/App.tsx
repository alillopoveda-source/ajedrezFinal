import React from 'react';
import { useGameStore } from '../store/GameStore';
import { BoardComponent } from './components/BoardComponent';
import { PanelDerecho } from './components/PanelDerecho';
import { Settings } from 'lucide-react';

function App() {
  const { theme, setTheme } = useGameStore();

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 transition-colors duration-500
      ${theme === 'neon' ? 'bg-gray-900 text-neon-blue' : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'}
    `}>
      <header className="w-full max-w-5xl flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold tracking-tight">♟️ Ajedrez Master</h1>
        <div className="flex gap-2 items-center">
          <Settings className="w-5 h-5 text-gray-500" />
          <select 
            value={theme}
            onChange={(e) => setTheme(e.target.value as 'classic' | 'wood' | 'neon')}
            className="p-2 border rounded shadow-sm bg-white dark:bg-gray-700 dark:border-gray-600"
          >
            <option value="classic">Clásico</option>
            <option value="wood">Madera</option>
            <option value="neon">Neón Oscuro</option>
          </select>
        </div>
      </header>

      <main className="w-full max-w-5xl flex flex-col md:flex-row gap-8 items-start justify-center">
        <div className="flex-shrink-0 shadow-2xl rounded-lg overflow-hidden border-4 border-gray-300 dark:border-gray-700">
          <BoardComponent />
        </div>
        
        <div className="flex-1 w-full flex flex-col gap-4">
          <PanelDerecho />
        </div>
      </main>
    </div>
  );
}

export default App;
