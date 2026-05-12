/**
 * Página de Inicio
 * Frontend/src/pages/HomePage.tsx
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../services/api';
import { Loader } from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [whiteName, setWhiteName] = useState('Jugador Blancas');
  const [blackName, setBlackName] = useState('Jugador Negras');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreateGame = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const game = await apiClient.createGame(whiteName, blackName);
      navigate(`/game/${game.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error creando partida');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl mb-2">♟️</h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Chess Board</h2>
          <p className="text-gray-600">Arquitectura Hexagonal Full-Stack</p>
        </div>

        <form onSubmit={handleCreateGame} className="space-y-4">
          {/* Nombre Blancas */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              ⚪ Nombre - Jugador Blancas
            </label>
            <input
              type="text"
              value={whiteName}
              onChange={(e) => setWhiteName(e.target.value)}
              className="
                w-full px-4 py-2 border border-gray-300 rounded-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              placeholder="Nombre del jugador"
              disabled={loading}
            />
          </div>

          {/* Nombre Negras */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              ⚫ Nombre - Jugador Negras
            </label>
            <input
              type="text"
              value={blackName}
              onChange={(e) => setBlackName(e.target.value)}
              className="
                w-full px-4 py-2 border border-gray-300 rounded-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              placeholder="Nombre del oponente"
              disabled={loading}
            />
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {/* Botón */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300
              text-white font-bold py-3 px-4 rounded-lg transition
              flex items-center justify-center gap-2
            "
          >
            {loading && <Loader size={18} className="animate-spin" />}
            {loading ? 'Creando Partida...' : 'Crear Nueva Partida'}
          </button>
        </form>

        {/* Info */}
        <div className="mt-8 pt-8 border-t border-gray-200 text-xs text-gray-600">
          <h4 className="font-semibold mb-2 text-gray-900">Características:</h4>
          <ul className="space-y-1">
            <li>✓ Todas las reglas de ajedrez implementadas</li>
            <li>✓ Análisis con IA (Ollama)</li>
            <li>✓ Historial de movimientos</li>
            <li>✓ Múltiples temas visuales</li>
            <li>✓ Cronómetro de partida</li>
            <li>✓ Arquitectura escalable</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
