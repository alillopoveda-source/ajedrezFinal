/**
 * Servicio de lógica de juego
 * Frontend/src/services/gameService.ts
 */

import { GameStatus, MoveSummary, PieceType } from '../types/game';

export class GameService {
  /**
   * Valida si una casilla es válida
   */
  static isValidSquare(square: string): boolean {
    const regex = /^[a-h][1-8]$/;
    return regex.test(square);
  }

  /**
   * Convierte coordenadas de grid a notación algebraica
   */
  static gridToAlgebraic(row: number, col: number): string {
    const file = String.fromCharCode(97 + col); // 'a' = 97
    const rank = (8 - row).toString();
    return `${file}${rank}`;
  }

  /**
   * Convierte notación algebraica a coordenadas de grid
   */
  static algebraicToGrid(square: string): [number, number] | null {
    if (!this.isValidSquare(square)) return null;
    
    const file = square.charCodeAt(0) - 97;
    const rank = parseInt(square[1], 10);
    
    return [8 - rank, file];
  }

  /**
   * Obtiene las piezas desde FEN
   */
  static parseFen(fen: string): (PieceType | null)[][] {
    const board: (PieceType | null)[][] = [];
    const ranks = fen.split(' ')[0].split('/');

    for (const rank of ranks) {
      const row: (PieceType | null)[] = [];
      
      for (const char of rank) {
        if (/\d/.test(char)) {
          for (let i = 0; i < parseInt(char); i++) {
            row.push(null);
          }
        } else {
          row.push(char as PieceType);
        }
      }
      
      board.push(row);
    }

    return board;
  }

  /**
   * Obtiene el símbolo de una pieza
   */
  static getPieceSymbol(piece: PieceType): string {
    const symbols: Record<string, string> = {
      'P': '♙', 'N': '♘', 'B': '♗', 'R': '♖', 'Q': '♕', 'K': '♔',
      'p': '♟', 'n': '♞', 'b': '♝', 'r': '♜', 'q': '♛', 'k': '♚'
    };
    return piece ? symbols[piece] || piece : '';
  }

  /**
   * Obtiene el color de la pieza
   */
  static getPieceColor(piece: PieceType): 'white' | 'black' | null {
    if (!piece) return null;
    return /[A-Z]/.test(piece) ? 'white' : 'black';
  }

  /**
   * Calcula material capturado
   */
  static calculateMaterial(capturedPieces: string[]): number {
    const values: Record<string, number> = {
      'P': 1, 'N': 3, 'B': 3, 'R': 5, 'Q': 9, 'K': 0,
      'p': 1, 'n': 3, 'b': 3, 'r': 5, 'q': 9, 'k': 0
    };

    return capturedPieces.reduce((total, piece) => {
      return total + (values[piece] || 0);
    }, 0);
  }

  /**
   * Genera PGN desde historial de movimientos
   */
  static generatePgn(moves: MoveSummary[], whiteName: string = 'White', blackName: string = 'Black'): string {
    const lines: string[] = [
      `[Event "Chess Game"]`,
      `[White "${whiteName}"]`,
      `[Black "${blackName}"]`,
      `[Date "${new Date().toISOString().split('T')[0]}"]`,
      '',
    ];

    const pgnMoves = moves.map((move, idx) => {
      const moveNum = Math.floor(idx / 2) + 1;
      const prefix = idx % 2 === 0 ? `${moveNum}. ` : '';
      return prefix + move.notation;
    }).join(' ');

    lines.push(pgnMoves);

    return lines.join('\n');
  }
}
