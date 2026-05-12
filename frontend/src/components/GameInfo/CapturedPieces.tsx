/**
 * Componente CapturedPieces - Piezas Capturadas
 * Frontend/src/components/GameInfo/CapturedPieces.tsx
 */

import React from 'react';
import { GameService } from '../../services/gameService';

interface CapturedPiecesProps {
  capturedWhite: string[];
  capturedBlack: string[];
}

export const CapturedPieces: React.FC<CapturedPiecesProps> = ({
  capturedWhite,
  capturedBlack
}) => {
  const whiteMaterial = GameService.calculateMaterial(capturedWhite);
  const blackMaterial = GameService.calculateMaterial(capturedBlack);
  const difference = Math.abs(whiteMaterial - blackMaterial);
  const leader = whiteMaterial > blackMaterial ? '⚪ Blancas' : '⚫ Negras';

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-bold mb-3 text-gray-800">Piezas Capturadas</h3>

      <div className="space-y-3">
        {/* Piezas Negras capturadas */}
        <div>
          <div className="text-xs font-semibold text-gray-600 mb-1">
            ⚫ Negro capturado ({blackMaterial} pts)
          </div>
          <div className="flex flex-wrap gap-1">
            {capturedBlack.map((piece, idx) => (
              <span key={idx} className="text-lg bg-gray-100 p-2 rounded">
                {GameService.getPieceSymbol(piece as any)}
              </span>
            ))}
            {capturedBlack.length === 0 && <span className="text-xs text-gray-400">-</span>}
          </div>
        </div>

        {/* Piezas Blancas capturadas */}
        <div>
          <div className="text-xs font-semibold text-gray-600 mb-1">
            ⚪ Blanco capturado ({whiteMaterial} pts)
          </div>
          <div className="flex flex-wrap gap-1">
            {capturedWhite.map((piece, idx) => (
              <span key={idx} className="text-lg bg-gray-100 p-2 rounded">
                {GameService.getPieceSymbol(piece as any)}
              </span>
            ))}
            {capturedWhite.length === 0 && <span className="text-xs text-gray-400">-</span>}
          </div>
        </div>

        {/* Material neto */}
        {difference > 0 && (
          <div className="bg-blue-100 p-2 rounded text-xs text-center font-semibold text-blue-900">
            {leader} +{difference} puntos de material
          </div>
        )}
      </div>
    </div>
  );
};
