/**
 * Componente BoardComponent - Tablero de Ajedrez
 * Frontend/src/components/Board/BoardComponent.tsx
 */

import React, { useState, useCallback } from 'react';
import { Square } from './Square';
import { GameStatus, PieceType } from '../../types/game';
import { GameService } from '../../services/gameService';
import { useTheme } from '../../hooks/useTheme';

interface BoardComponentProps {
  gameStatus: GameStatus;
  onMove: (from: string, to: string) => Promise<void>;
  playerColor: 'white' | 'black';
}

export const BoardComponent: React.FC<BoardComponentProps> = ({
  gameStatus,
  onMove,
  playerColor
}) => {
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [legalMoves, setLegalMoves] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const { getThemeColors } = useTheme();

  const board = GameService.parseFen(gameStatus.fen);
  const themeColors = getThemeColors();

  const handleSquareSelect = useCallback((row: number, col: number) => {
    const square = GameService.gridToAlgebraic(row, col);
    
    if (selectedSquare === square) {
      setSelectedSquare(null);
      setLegalMoves([]);
      return;
    }

    if (legalMoves.includes(square)) {
      // Es un movimiento legal
      handleMove(selectedSquare!, square);
    } else {
      // Seleccionar nueva pieza
      setSelectedSquare(square);
      // Aquí iría la lógica para calcular movimientos legales
      setLegalMoves([]); // TODO: Obtener del servidor
    }
  }, [selectedSquare, legalMoves]);

  const handleMove = async (from: string, to: string) => {
    if (loading) return;
    
    setLoading(true);
    try {
      await onMove(from, to);
      setSelectedSquare(null);
      setLegalMoves([]);
    } catch (error) {
      console.error('Move failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const isDarkSquare = (row: number, col: number): boolean => {
    return (row + col) % 2 === 1;
  };

  // Invertir tablero si es jugador negro
  const displayBoard = playerColor === 'black' ? board.reverse().map(row => [...row].reverse()) : board;

  return (
    <div className="flex flex-col gap-4">
      {/* Nombre del oponente */}
      <div className="text-center text-sm font-semibold text-gray-600">
        {playerColor === 'white' ? gameStatus.player?.blackName : gameStatus.player?.whiteName}
      </div>

      {/* Tablero */}
      <div className="border-4 border-gray-800 shadow-lg" style={{ width: '512px', height: '512px' }}>
        <div className="grid grid-cols-8 gap-0">
          {displayBoard.map((row, rowIdx) =>
            row.map((piece, colIdx) => (
              <Square
                key={`${rowIdx}-${colIdx}`}
                row={rowIdx}
                col={colIdx}
                piece={piece}
                isSelected={selectedSquare === GameService.gridToAlgebraic(rowIdx, colIdx)}
                isHighlighted={legalMoves.includes(GameService.gridToAlgebraic(rowIdx, colIdx))}
                isDarkSquare={isDarkSquare(rowIdx, colIdx)}
                onSelect={handleSquareSelect}
              />
            ))
          )}
        </div>
      </div>

      {/* Nombre del jugador */}
      <div className="text-center text-sm font-semibold text-gray-600">
        {playerColor === 'white' ? gameStatus.player?.whiteName : gameStatus.player?.blackName}
      </div>

      {/* Estado */}
      <div className="text-center text-xs text-gray-500">
        {gameStatus.currentTurn === playerColor ? '🟢 Tu turno' : '⚪ Espera turno del oponente'}
      </div>
    </div>
  );
};
