/**
 * Componente MoveHistoryPanel - Historial de Movimientos
 * Frontend/src/components/MoveHistory/MoveHistoryPanel.tsx
 */

import React from 'react';
import { MoveSummary } from '../../types/game';

interface MoveHistoryPanelProps {
  moves: MoveSummary[];
  totalMoves: number;
}

export const MoveHistoryPanel: React.FC<MoveHistoryPanelProps> = ({ moves, totalMoves }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-bold mb-3 text-gray-800">Historial de Movimientos</h3>
      
      <div className="bg-gray-50 rounded p-3 max-h-64 overflow-y-auto">
        {moves.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-4">No hay movimientos aún</p>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {moves.map((move, idx) => (
              <div
                key={idx}
                className={`
                  p-2 rounded text-xs font-mono text-center
                  ${idx % 2 === 0 ? 'bg-blue-100 text-blue-900' : 'bg-gray-100 text-gray-900'}
                  ${move.isCapture ? 'border-2 border-red-400' : ''}
                  ${move.isCheck ? 'font-bold' : ''}
                `}
                title={`${move.from} → ${move.to}`}
              >
                <div className="font-bold text-xs mb-1">
                  {Math.floor(idx / 2) + 1}.{idx % 2 === 0 ? '' : '..'}
                </div>
                <div>
                  {move.notation}
                  {move.isCheckmate && '#'}
                  {move.isCheck && !move.isCheckmate && '+'}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="text-xs text-gray-600 mt-3">
        Total de movimientos: <span className="font-bold">{totalMoves}</span>
      </div>
    </div>
  );
};
