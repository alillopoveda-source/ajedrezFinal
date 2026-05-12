/**
 * Custom Hook - useGame
 * Frontend/src/hooks/useGame.ts
 */

import { useState, useCallback, useEffect } from 'react';
import { GameStatus, MoveSummary } from '../types/game';
import { apiClient } from '../services/api';

export function useGame(gameId: string) {
  const [gameStatus, setGameStatus] = useState<GameStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cargar estado de partida
  const fetchGameStatus = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const status = await apiClient.getGameStatus(gameId);
      setGameStatus(status);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading game');
    } finally {
      setLoading(false);
    }
  }, [gameId]);

  // Hacer movimiento
  const makeMove = useCallback(async (from: string, to: string, playerColor: string, promotion?: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.makeMove(gameId, from, to, playerColor, promotion);
      if (response.success && response.gameStatus) {
        setGameStatus(response.gameStatus);
      } else {
        setError(response.error || 'Move failed');
      }
      return response;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Error making move';
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [gameId]);

  // Analizar posición
  const analyzePosition = useCallback(async () => {
    try {
      const analysis = await apiClient.analyzePosition(gameId);
      return analysis;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
      throw err;
    }
  }, [gameId]);

  // Cargar al montar el componente
  useEffect(() => {
    fetchGameStatus();
    
    // Poll cada 2 segundos
    const interval = setInterval(fetchGameStatus, 2000);
    return () => clearInterval(interval);
  }, [fetchGameStatus]);

  return {
    gameStatus,
    loading,
    error,
    makeMove,
    analyzePosition,
    refreshStatus: fetchGameStatus
  };
}
