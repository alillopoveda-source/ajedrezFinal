/**
 * Página Principal - Game Page
 * Frontend/src/pages/GamePage.tsx
 */

import React, { useEffect, useState } from 'react';
import { BoardComponent } from '../components/Board/BoardComponent';
import { MoveHistoryPanel } from '../components/MoveHistory/MoveHistoryPanel';
import { CapturedPieces } from '../components/GameInfo/CapturedPieces';
import { GameTimer } from '../components/GameInfo/GameTimer';
import { useGame } from '../hooks/useGame';
import { useParams } from 'react-router-dom';
import { AlertCircle, Loader, TrendingUp } from 'lucide-react';

export const GamePage: React.FC = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const { gameStatus, loading, error, makeMove, analyzePosition } = useGame(gameId!);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  if (!gameId) {
    return <div className="text-red-600">Game ID not provided</div>;
  }

  if (loading && !gameStatus) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="animate-spin mr-2" />
        <span>Cargando partida...</span>
      </div>
    );
  }

  if (error && !gameStatus) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        <AlertCircle className="inline mr-2" />
        Error: {error}
      </div>
    );
  }

  if (!gameStatus) {
    return <div>No game data</div>;
  }

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      const result = await analyzePosition();
      setAnalysis(result);
    } catch (err) {
      console.error('Analysis error:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Tablero */}
      <div className="lg:col-span-2">
        <BoardComponent
          gameStatus={gameStatus}
          onMove={makeMove}
          playerColor="white"
        />

        {/* Botones de Acción */}
        <div className="mt-6 flex gap-2">
          <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="
              flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded
              hover:bg-blue-600 disabled:opacity-50
            "
          >
            <TrendingUp size={16} />
            {analyzing ? 'Analizando...' : 'Analizar Posición'}
          </button>
        </div>

        {/* Resultado del Análisis */}
        {analysis && (
          <div className="mt-4 bg-blue-50 border border-blue-200 rounded p-4">
            <h4 className="font-bold text-blue-900 mb-2">Análisis de IA</h4>
            <p className="text-sm"><strong>Mejor movimiento:</strong> {analysis.bestMove}</p>
            <p className="text-sm"><strong>Evaluación:</strong> {analysis.evaluation > 0 ? '+' : ''}{analysis.evaluation}</p>
            <p className="text-sm"><strong>Recomendación:</strong> {analysis.recommendation}</p>
          </div>
        )}

        {error && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded p-3 text-red-700 text-sm">
            {error}
          </div>
        )}
      </div>

      {/* Panel Derecho */}
      <div className="space-y-4">
        <GameTimer
          whiteTime={300}
          blackTime={300}
          currentTurn={gameStatus.currentTurn}
        />

        <CapturedPieces
          capturedWhite={gameStatus.capturedPieces.white}
          capturedBlack={gameStatus.capturedPieces.black}
        />

        <MoveHistoryPanel
          moves={gameStatus.moves}
          totalMoves={gameStatus.totalMoves}
        />
      </div>
    </div>
  );
};
