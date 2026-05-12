/**
 * Utilidades para parsear y generar notación FEN
 * CAPA: Shared - Utils
 * FEN (Forsyth-Edwards Notation) es el estándar para representar posiciones de ajedrez
 */

import { Color, BOARD_SIZE, PieceType } from '../constants/ChessConstants';
import { InvalidPositionException } from '../exceptions/ChessExceptions';

export interface FenParts {
  position: string;
  activeColor: Color;
  castlingRights: string;
  enPassantTarget: string | null;
  halfmoveClock: number;
  fullmoveNumber: number;
}

export class FenParser {
  /**
   * Parsea una cadena FEN en sus componentes
   */
  static parse(fen: string): FenParts {
    const parts = fen.trim().split(/\s+/);
    
    if (parts.length !== 6) {
      throw new InvalidPositionException('FEN inválido: debe tener 6 componentes separados por espacios');
    }

    const [position, activeColor, castlingRights, enPassantTarget, halfmoveClock, fullmoveNumber] = parts;

    return {
      position,
      activeColor: activeColor === 'w' ? Color.WHITE : Color.BLACK,
      castlingRights,
      enPassantTarget: enPassantTarget === '-' ? null : enPassantTarget,
      halfmoveClock: parseInt(halfmoveClock, 10),
      fullmoveNumber: parseInt(fullmoveNumber, 10)
    };
  }

  /**
   * Valida que el FEN sea válido
   */
  static isValid(fen: string): boolean {
    try {
      FenParser.parse(fen);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Convierte posición FEN a matriz de piezas
   * Ejemplo: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR" -> matriz 8x8
   */
  static positionToBoard(position: string): (string | null)[][] {
    const board: (string | null)[][] = [];
    const ranks = position.split('/');

    if (ranks.length !== BOARD_SIZE) {
      throw new InvalidPositionException('Posición FEN inválida: debe tener 8 rangos');
    }

    for (const rank of ranks) {
      const row: (string | null)[] = [];
      let fileCount = 0;

      for (const char of rank) {
        if (/\d/.test(char)) {
          const emptySquares = parseInt(char, 10);
          for (let i = 0; i < emptySquares; i++) {
            row.push(null);
            fileCount++;
          }
        } else {
          row.push(char);
          fileCount++;
        }
      }

      if (fileCount !== BOARD_SIZE) {
        throw new InvalidPositionException(`Rango inválido: ${rank}`);
      }

      board.push(row);
    }

    return board;
  }

  /**
   * Convierte matriz de piezas a posición FEN
   */
  static boardToPosition(board: (string | null)[][]): string {
    const ranks: string[] = [];

    for (const rank of board) {
      let rankStr = '';
      let emptyCount = 0;

      for (const piece of rank) {
        if (piece === null) {
          emptyCount++;
        } else {
          if (emptyCount > 0) {
            rankStr += emptyCount;
            emptyCount = 0;
          }
          rankStr += piece;
        }
      }

      if (emptyCount > 0) {
        rankStr += emptyCount;
      }

      ranks.push(rankStr);
    }

    return ranks.join('/');
  }
}

export class MoveNotation {
  /**
   * Convierte coordenadas de tablero (fila, columna) a notación algebraica
   * Ejemplo: (6, 4) -> "e2"
   */
  static toAlgebraic(row: number, col: number): string {
    if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) {
      throw new InvalidPositionException('Coordenadas fuera del tablero');
    }

    const file = String.fromCharCode(97 + col); // 'a' = 97
    const rank = (BOARD_SIZE - row).toString();
    return `${file}${rank}`;
  }

  /**
   * Convierte notación algebraica a coordenadas de tablero
   * Ejemplo: "e2" -> (6, 4)
   */
  static fromAlgebraic(notation: string): [number, number] {
    if (notation.length !== 2) {
      throw new InvalidPositionException('Notación inválida');
    }

    const file = notation.charCodeAt(0) - 97; // 'a' = 97
    const rank = parseInt(notation[1], 10);

    if (file < 0 || file >= BOARD_SIZE || rank < 1 || rank > BOARD_SIZE) {
      throw new InvalidPositionException(`Notación fuera del tablero: ${notation}`);
    }

    const row = BOARD_SIZE - rank;
    return [row, file];
  }

  /**
   * Formatea un movimiento en notación algebraica extendida
   * Ejemplo: {from: "e2", to: "e4", piece: "P"} -> "Pe2-e4"
   */
  static format(from: string, to: string, piece?: string, capture: boolean = false): string {
    const prefix = piece ? piece : '';
    const operator = capture ? 'x' : '-';
    return `${prefix}${from}${operator}${to}`;
  }
}
