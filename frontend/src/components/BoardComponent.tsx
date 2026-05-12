import React, { useState } from 'react';
import { useGameStore } from '../../store/GameStore';
import { Square } from './Square';

export const BoardComponent = () => {
  const { theme } = useGameStore();
  const themeClass = `chess-board-${theme}`;
  
  // Tablero dummy 8x8 (simulando estado inicial simplificado)
  const [board] = useState(() => {
    const b = Array(8).fill(null).map(() => Array(8).fill(null));
    // Peones negros
    for(let i=0; i<8; i++) b[1][i] = { type: 'p', color: 'b' };
    // Peones blancos
    for(let i=0; i<8; i++) b[6][i] = { type: 'P', color: 'w' };
    return b;
  });

  return (
    <div className={`grid grid-cols-8 grid-rows-8 w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] md:w-[600px] md:h-[600px] ${themeClass}`}>
      {board.map((row, y) => 
        row.map((piece, x) => (
          <Square 
            key={`${x}-${y}`} 
            x={x} 
            y={y} 
            piece={piece} 
          />
        ))
      )}
    </div>
  );
};
