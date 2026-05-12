/**
 * Componente Square - Una casilla del tablero
 * Frontend/src/components/Board/Square.tsx
 */

import React from 'react';
import { PieceType } from '../../types/game';
import { GameService } from '../../services/gameService';

interface SquareProps {
  row: number;
  col: number;
  piece: PieceType;
  isSelected: boolean;
  isHighlighted: boolean;
  isDarkSquare: boolean;
  onSelect: (row: number, col: number) => void;
  onDragStart?: (e: React.DragEvent) => void;
  onDragOver?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent) => void;
}

export const Square: React.FC<SquareProps> = ({
  row,
  col,
  piece,
  isSelected,
  isHighlighted,
  isDarkSquare,
  onSelect,
  onDragStart,
  onDragOver,
  onDrop
}) => {
  const bgColor = isDarkSquare ? 'bg-chess-dark' : 'bg-chess-light';
  const highlight = isHighlighted ? 'ring-4 ring-yellow-400' : '';
  const selected = isSelected ? 'ring-4 ring-blue-500' : '';

  const handleClick = () => {
    onSelect(row, col);
  };

  const handleDragStart = (e: React.DragEvent) => {
    if (piece) {
      e.dataTransfer.effectAllowed = 'move';
      onDragStart?.(e);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    onDragOver?.(e);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    onDrop?.(e);
  };

  return (
    <div
      className={`
        w-16 h-16 flex items-center justify-center text-4xl cursor-pointer
        transition-all duration-200
        ${bgColor} ${highlight} ${selected}
        hover:opacity-80
      `}
      onClick={handleClick}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      draggable={!!piece}
    >
      {piece && <span>{GameService.getPieceSymbol(piece)}</span>}
    </div>
  );
};
