import React from 'react';
import { MoveHistory } from './MoveHistory';
import { Clock } from './Clock';
import { Brain } from 'lucide-react';

export const PanelDerecho = () => {
  const analyzeWithOllama = async () => {
    alert("Enviando petición a Ollama...");
    // Fetch a nuestro backend que conecta con Ollama
  };

  return (
    <div className="flex flex-col gap-4 w-full bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center bg-gray-100 dark:bg-gray-900 p-4 rounded-lg">
        <Clock player="Negras" time={600} isActive={false} />
      </div>

      <div className="flex-1 min-h-[200px]">
        <h3 className="text-lg font-semibold mb-2 border-b pb-2">Historial de Movimientos</h3>
        <MoveHistory />
      </div>

      <div className="flex justify-between items-center bg-gray-100 dark:bg-gray-900 p-4 rounded-lg">
        <Clock player="Blancas" time={595} isActive={true} />
      </div>

      <button 
        onClick={analyzeWithOllama}
        className="mt-4 flex items-center justify-center gap-2 w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors shadow-md"
      >
        <Brain className="w-5 h-5" />
        Analizar Posición (IA)
      </button>
    </div>
  );
};
