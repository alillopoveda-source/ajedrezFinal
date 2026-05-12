import React from 'react';
import { useGameStore } from '../../store/GameStore';

interface SquareProps {
  x: number;
  y: number;
  piece: { type: string, color: string } | null;
}

export const Square: React.FC<SquareProps> = ({ x, y, piece }) => {
  const { theme } = useGameStore();
  const isLight = (x + y) % 2 === 0;

  // Clases dinámicas dependiendo del tema (usando CSS Variables de Tailwind o directos)
  const bgColorClass = isLight 
    ? 'bg-[var(--color-light)]' 
    : 'bg-[var(--color-dark)]';

  const pieceSymbol = piece ? (piece.color === 'w' ? '♙' : '♟') : ''; // Simplificado

  return (
    <div 
      className={`w-full h-full flex items-center justify-center ${bgColorClass} hover:opacity-80 transition-opacity cursor-pointer`}
      onClick={() => console.log(`Square clicked: ${x}, ${y}`)}
    >
      {piece && (
        <span className={`text-4xl sm:text-6xl cursor-grab active:cursor-grabbing select-none drop-shadow-md ${piece.color === 'w' ? 'text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]' : 'text-black drop-shadow-[0_2px_2px_rgba(255,255,255,0.4)]'}`}>
          {pieceSymbol}
        </span>
      )}
    </div>
  );
};
