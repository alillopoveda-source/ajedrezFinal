/**
 * ChessRulesEngine - Motor de validación de reglas de ajedrez
 * CAPA: Domain - Services
 * PATRÓN: Service
 * 
 * Responsabilidades:
 * - Validar movimientos legales
 * - Detectar jaque y jaque mate
 * - Gestionar enroque, captura al paso, promoción
 * - Generar movimientos legales
 * - Detectar tablas (ahogado, repetición, 50 movimientos)
 */

import { Board } from '../entities/Board';
import { Piece } from '../entities/Piece';
import { Move, MoveInfo } from '../entities/Move';
import { Color, PieceType, BOARD_SIZE } from '../../shared/constants/ChessConstants';
import { MoveNotation } from '../../shared/utils/FenParser';
import { InvalidMoveException } from '../../shared/exceptions/ChessExceptions';

export class ChessRulesEngine {
  /**
   * Valida si un movimiento es legal
   */
  static isLegalMove(board: Board, from: string, to: string, color: Color): boolean {
    try {
      this.validateMove(board, from, to, color);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Valida y lanza excepción si el movimiento es ilegal
   */
  static validateMove(board: Board, from: string, to: string, color: Color): void {
    const [fromRow, fromCol] = MoveNotation.fromAlgebraic(from);
    const [toRow, toCol] = MoveNotation.fromAlgebraic(to);

    const piece = board.getPiece(fromRow, fromCol);

    // Validaciones básicas
    if (!piece) {
      throw new InvalidMoveException(`No hay pieza en ${from}`);
    }

    if (piece.color !== color) {
      throw new InvalidMoveException(`No puedes mover piezas del oponente`);
    }

    if (from === to) {
      throw new InvalidMoveException('Origen y destino son iguales');
    }

    const targetPiece = board.getPiece(toRow, toCol);
    if (targetPiece && targetPiece.color === color) {
      throw new InvalidMoveException('No puedes capturar tu propia pieza');
    }

    // Validar movimiento según tipo de pieza
    switch (piece.type) {
      case PieceType.PAWN:
        this.validatePawnMove(board, fromRow, fromCol, toRow, toCol, color);
        break;
      case PieceType.KNIGHT:
        this.validateKnightMove(fromRow, fromCol, toRow, toCol);
        break;
      case PieceType.BISHOP:
        this.validateBishopMove(board, fromRow, fromCol, toRow, toCol);
        break;
      case PieceType.ROOK:
        this.validateRookMove(board, fromRow, fromCol, toRow, toCol);
        break;
      case PieceType.QUEEN:
        this.validateQueenMove(board, fromRow, fromCol, toRow, toCol);
        break;
      case PieceType.KING:
        this.validateKingMove(board, fromRow, fromCol, toRow, toCol, color);
        break;
    }

    // Verificar si el movimiento deja el rey en jaque
    const boardClone = board.clone();
    boardClone.movePiece(fromRow, fromCol, toRow, toCol);

    // Eliminar pieza capturada para jaque
    if (targetPiece) {
      boardClone.setPiece(toRow, toCol, piece);
    }

    if (this.isKingInCheck(boardClone, color)) {
      throw new InvalidMoveException('El movimiento deja tu rey en jaque');
    }
  }

  /**
   * Genera todos los movimientos legales para una pieza
   */
  static getLegalMoves(board: Board, from: string, color: Color): string[] {
    const [fromRow, fromCol] = MoveNotation.fromAlgebraic(from);
    const piece = board.getPiece(fromRow, fromCol);

    if (!piece || piece.color !== color) {
      return [];
    }

    const moves: string[] = [];

    switch (piece.type) {
      case PieceType.PAWN:
        moves.push(...this.getPawnMoves(board, fromRow, fromCol, color));
        break;
      case PieceType.KNIGHT:
        moves.push(...this.getKnightMoves(board, fromRow, fromCol, color));
        break;
      case PieceType.BISHOP:
        moves.push(...this.getBishopMoves(board, fromRow, fromCol, color));
        break;
      case PieceType.ROOK:
        moves.push(...this.getRookMoves(board, fromRow, fromCol, color));
        break;
      case PieceType.QUEEN:
        moves.push(...this.getQueenMoves(board, fromRow, fromCol, color));
        break;
      case PieceType.KING:
        moves.push(...this.getKingMoves(board, fromRow, fromCol, color));
        break;
    }

    // Filtrar movimientos que dejarían el rey en jaque
    return moves.filter(to => {
      try {
        this.validateMove(board, from, to, color);
        return true;
      } catch {
        return false;
      }
    });
  }

  /**
   * Valida movimiento de peón
   */
  private static validatePawnMove(
    board: Board,
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number,
    color: Color
  ): void {
    const piece = board.getPiece(fromRow, fromCol);
    if (!piece || piece.type !== PieceType.PAWN) {
      throw new InvalidMoveException('No es un peón');
    }

    const direction = color === Color.WHITE ? -1 : 1; // Blancas hacia arriba (-), negras hacia abajo (+)
    const startRow = color === Color.WHITE ? 6 : 1;

    // Movimiento hacia adelante
    if (toCol === fromCol) {
      const targetPiece = board.getPiece(toRow, toCol);

      // Un cuadro adelante
      if (toRow === fromRow + direction && !targetPiece) {
        return;
      }

      // Dos cuadros desde posición inicial
      if (toRow === fromRow + 2 * direction && fromRow === startRow) {
        const intermediatePiece = board.getPiece(fromRow + direction, fromCol);
        if (!targetPiece && !intermediatePiece) {
          return;
        }
      }

      throw new InvalidMoveException('Movimiento de peón inválido');
    }

    // Captura diagonal
    if (Math.abs(toCol - fromCol) === 1 && toRow === fromRow + direction) {
      const targetPiece = board.getPiece(toRow, toCol);

      // Captura normal
      if (targetPiece && targetPiece.color !== color) {
        return;
      }

      // Captura al paso
      const enPassantTarget = board.getEnPassantTarget();
      if (enPassantTarget === MoveNotation.toAlgebraic(toRow, toCol)) {
        return;
      }

      throw new InvalidMoveException('Captura de peón inválida');
    }

    throw new InvalidMoveException('Movimiento de peón inválido');
  }

  /**
   * Valida movimiento de caballo
   */
  private static validateKnightMove(
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number
  ): void {
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);

    const isValidKnightMove = (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2);

    if (!isValidKnightMove) {
      throw new InvalidMoveException('Movimiento de caballo inválido (debe ser en L)');
    }
  }

  /**
   * Valida movimiento de alfil
   */
  private static validateBishopMove(
    board: Board,
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number
  ): void {
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);

    if (rowDiff !== colDiff || rowDiff === 0) {
      throw new InvalidMoveException('Movimiento de alfil inválido (debe ser diagonal)');
    }

    this.validatePathClear(board, fromRow, fromCol, toRow, toCol);
  }

  /**
   * Valida movimiento de torre
   */
  private static validateRookMove(
    board: Board,
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number
  ): void {
    if (fromRow !== toRow && fromCol !== toCol) {
      throw new InvalidMoveException('Movimiento de torre inválido (debe ser vertical u horizontal)');
    }

    if (fromRow === toRow && fromCol === toCol) {
      throw new InvalidMoveException('Movimiento de torre inválido');
    }

    this.validatePathClear(board, fromRow, fromCol, toRow, toCol);
  }

  /**
   * Valida movimiento de reina
   */
  private static validateQueenMove(
    board: Board,
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number
  ): void {
    // La reina combina movimientos de torre y alfil
    const isValidQueenMove =
      (fromRow === toRow || fromCol === toCol) || // Movimiento de torre
      (Math.abs(toRow - fromRow) === Math.abs(toCol - fromCol)); // Movimiento de alfil

    if (!isValidQueenMove) {
      throw new InvalidMoveException('Movimiento de reina inválido');
    }

    this.validatePathClear(board, fromRow, fromCol, toRow, toCol);
  }

  /**
   * Valida movimiento de rey (incluye enroque)
   */
  private static validateKingMove(
    board: Board,
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number,
    color: Color
  ): void {
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);

    // Movimiento normal (un cuadro en cualquier dirección)
    if (rowDiff <= 1 && colDiff <= 1 && (rowDiff !== 0 || colDiff !== 0)) {
      return;
    }

    // Enroque
    if (rowDiff === 0 && colDiff === 2) {
      const rights = board.getCastlingRights(color);
      const isKingside = toCol > fromCol;

      if (isKingside && !rights.kingside) {
        throw new InvalidMoveException('Derechos de enroque al flanco de rey revocados');
      }

      if (!isKingside && !rights.queenside) {
        throw new InvalidMoveException('Derechos de enroque al flanco de reina revocados');
      }

      // Verificar casillas intermedias vacías
      const startCol = isKingside ? 5 : 0;
      const endCol = toCol;
      for (let col = Math.min(startCol, fromCol) + 1; col < Math.max(endCol, fromCol); col++) {
        if (board.getPiece(fromRow, col)) {
          throw new InvalidMoveException('Casillas bloqueadas para enroque');
        }
      }

      return;
    }

    throw new InvalidMoveException('Movimiento de rey inválido');
  }

  /**
   * Verifica que el camino entre dos posiciones esté libre (para piezas deslizantes)
   */
  private static validatePathClear(
    board: Board,
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number
  ): void {
    const rowStep = Math.sign(toRow - fromRow);
    const colStep = Math.sign(toCol - fromCol);

    let currentRow = fromRow + rowStep;
    let currentCol = fromCol + colStep;

    while (currentRow !== toRow || currentCol !== toCol) {
      if (board.getPiece(currentRow, currentCol)) {
        throw new InvalidMoveException('Camino bloqueado');
      }
      currentRow += rowStep;
      currentCol += colStep;
    }
  }

  /**
   * Obtiene movimientos legales de peón
   */
  private static getPawnMoves(board: Board, row: number, col: number, color: Color): string[] {
    const moves: string[] = [];
    const direction = color === Color.WHITE ? -1 : 1;
    const startRow = color === Color.WHITE ? 6 : 1;

    // Adelante un cuadro
    const oneSquareRow = row + direction;
    if (oneSquareRow >= 0 && oneSquareRow < BOARD_SIZE && !board.getPiece(oneSquareRow, col)) {
      moves.push(MoveNotation.toAlgebraic(oneSquareRow, col));

      // Adelante dos cuadros desde inicio
      if (row === startRow) {
        const twoSquareRow = row + 2 * direction;
        if (!board.getPiece(twoSquareRow, col)) {
          moves.push(MoveNotation.toAlgebraic(twoSquareRow, col));
        }
      }
    }

    // Capturas diagonales
    for (const colOffset of [-1, 1]) {
      const captureCol = col + colOffset;
      if (captureCol >= 0 && captureCol < BOARD_SIZE) {
        const targetPiece = board.getPiece(oneSquareRow, captureCol);
        if (targetPiece && targetPiece.color !== color) {
          moves.push(MoveNotation.toAlgebraic(oneSquareRow, captureCol));
        }
      }
    }

    return moves;
  }

  /**
   * Obtiene movimientos legales de caballo
   */
  private static getKnightMoves(board: Board, row: number, col: number, color: Color): string[] {
    const moves: string[] = [];
    const knightMoves = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1]
    ];

    for (const [rowOffset, colOffset] of knightMoves) {
      const newRow = row + rowOffset;
      const newCol = col + colOffset;

      if (newRow >= 0 && newRow < BOARD_SIZE && newCol >= 0 && newCol < BOARD_SIZE) {
        const targetPiece = board.getPiece(newRow, newCol);
        if (!targetPiece || targetPiece.color !== color) {
          moves.push(MoveNotation.toAlgebraic(newRow, newCol));
        }
      }
    }

    return moves;
  }

  /**
   * Obtiene movimientos legales de alfil (y métodos similares para otras piezas)
   */
  private static getBishopMoves(board: Board, row: number, col: number, color: Color): string[] {
    return this.getSlidingMoves(board, row, col, color, [
      [-1, -1], [-1, 1], [1, -1], [1, 1]
    ]);
  }

  /**
   * Obtiene movimientos legales de torre
   */
  private static getRookMoves(board: Board, row: number, col: number, color: Color): string[] {
    return this.getSlidingMoves(board, row, col, color, [
      [-1, 0], [1, 0], [0, -1], [0, 1]
    ]);
  }

  /**
   * Obtiene movimientos legales de reina
   */
  private static getQueenMoves(board: Board, row: number, col: number, color: Color): string[] {
    return this.getSlidingMoves(board, row, col, color, [
      [-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]
    ]);
  }

  /**
   * Obtiene movimientos legales de rey
   */
  private static getKingMoves(board: Board, row: number, col: number, color: Color): string[] {
    const moves: string[] = [];

    // Movimientos normales
    for (let rowOffset = -1; rowOffset <= 1; rowOffset++) {
      for (let colOffset = -1; colOffset <= 1; colOffset++) {
        if (rowOffset === 0 && colOffset === 0) continue;

        const newRow = row + rowOffset;
        const newCol = col + colOffset;

        if (newRow >= 0 && newRow < BOARD_SIZE && newCol >= 0 && newCol < BOARD_SIZE) {
          const targetPiece = board.getPiece(newRow, newCol);
          if (!targetPiece || targetPiece.color !== color) {
            moves.push(MoveNotation.toAlgebraic(newRow, newCol));
          }
        }
      }
    }

    // Enroque
    const rights = board.getCastlingRights(color);
    if (rights.kingside) {
      moves.push(MoveNotation.toAlgebraic(row, col + 2));
    }
    if (rights.queenside) {
      moves.push(MoveNotation.toAlgebraic(row, col - 2));
    }

    return moves;
  }

  /**
   * Obtiene movimientos de piezas deslizantes (alfil, torre, reina)
   */
  private static getSlidingMoves(
    board: Board,
    row: number,
    col: number,
    color: Color,
    directions: number[][]
  ): string[] {
    const moves: string[] = [];

    for (const [rowStep, colStep] of directions) {
      let currentRow = row + rowStep;
      let currentCol = col + colStep;

      while (currentRow >= 0 && currentRow < BOARD_SIZE && currentCol >= 0 && currentCol < BOARD_SIZE) {
        const targetPiece = board.getPiece(currentRow, currentCol);

        if (!targetPiece) {
          moves.push(MoveNotation.toAlgebraic(currentRow, currentCol));
        } else {
          if (targetPiece.color !== color) {
            moves.push(MoveNotation.toAlgebraic(currentRow, currentCol));
          }
          break;
        }

        currentRow += rowStep;
        currentCol += colStep;
      }
    }

    return moves;
  }

  /**
   * Verifica si el rey está en jaque
   */
  static isKingInCheck(board: Board, color: Color): boolean {
    const kingPos = board.getKing(color);
    if (!kingPos) return false;

    const opponentColor = color === Color.WHITE ? Color.BLACK : Color.WHITE;
    const opponentPieces = board.getPiecesByColor(opponentColor);

    for (const { piece, row, col } of opponentPieces) {
      try {
        this.validatePathClear(board, row, col, kingPos.row, kingPos.col);
        // Si el camino está claro, verificar si es un movimiento válido para esa pieza
        return this.canPieceAttackPosition(piece, row, col, kingPos.row, kingPos.col);
      } catch {
        // Camino bloqueado, no hay jaque de esta pieza
      }
    }

    return false;
  }

  /**
   * Verifica si una pieza puede atacar una posición
   */
  private static canPieceAttackPosition(
    piece: Piece,
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number
  ): boolean {
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);

    switch (piece.type) {
      case PieceType.PAWN: {
        const direction = piece.color === Color.WHITE ? -1 : 1;
        return toRow === fromRow + direction && colDiff === 1;
      }
      case PieceType.KNIGHT:
        return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2);
      case PieceType.BISHOP:
        return rowDiff === colDiff;
      case PieceType.ROOK:
        return fromRow === toRow || fromCol === toCol;
      case PieceType.QUEEN:
        return fromRow === toRow || fromCol === toCol || rowDiff === colDiff;
      case PieceType.KING:
        return rowDiff <= 1 && colDiff <= 1;
      default:
        return false;
    }
  }

  /**
   * Verifica si hay jaque mate
   */
  static isCheckmate(board: Board, color: Color): boolean {
    if (!this.isKingInCheck(board, color)) {
      return false;
    }

    // Si el rey está en jaque y no tiene movimientos legales
    const pieces = board.getPiecesByColor(color);
    for (const { row, col } of pieces) {
      const from = MoveNotation.toAlgebraic(row, col);
      const legalMoves = this.getLegalMoves(board, from, color);
      if (legalMoves.length > 0) {
        return false;
      }
    }

    return true;
  }

  /**
   * Verifica si hay ahogado (stalemate)
   */
  static isStalemate(board: Board, color: Color): boolean {
    if (this.isKingInCheck(board, color)) {
      return false;
    }

    // Si el rey no está en jaque pero no hay movimientos legales
    const pieces = board.getPiecesByColor(color);
    for (const { row, col } of pieces) {
      const from = MoveNotation.toAlgebraic(row, col);
      const legalMoves = this.getLegalMoves(board, from, color);
      if (legalMoves.length > 0) {
        return false;
      }
    }

    return true;
  }
}
