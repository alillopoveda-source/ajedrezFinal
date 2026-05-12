/**
 * Tests Unitarios - Tablero
 * PATRÓN: Unit Tests con Jest
 */

import { Board } from '../../src/domain/entities/Board';
import { Piece } from '../../src/domain/entities/Piece';
import { Color, PieceType } from '../../src/shared/constants/ChessConstants';

describe('Board', () => {
  let board: Board;

  beforeEach(() => {
    board = new Board();
  });

  describe('Inicialización', () => {
    it('debe inicializar con posición estándar', () => {
      const piece = board.getPieceByAlgebraic('e2');
      expect(piece).not.toBeNull();
      expect(piece?.type).toBe(PieceType.PAWN);
      expect(piece?.color).toBe(Color.WHITE);
    });

    it('debe tener reyes en e1 y e8', () => {
      const whiteKing = board.getPieceByAlgebraic('e1');
      const blackKing = board.getPieceByAlgebraic('e8');

      expect(whiteKing?.type).toBe(PieceType.KING);
      expect(whiteKing?.color).toBe(Color.WHITE);
      expect(blackKing?.type).toBe(PieceType.KING);
      expect(blackKing?.color).toBe(Color.BLACK);
    });
  });

  describe('Movimiento de piezas', () => {
    it('debe mover una pieza correctamente', () => {
      const [fromRow, fromCol] = [6, 4]; // e2
      const [toRow, toCol] = [4, 4];     // e4

      board.movePiece(fromRow, fromCol, toRow, toCol);

      expect(board.getPiece(toRow, toCol)?.type).toBe(PieceType.PAWN);
      expect(board.getPiece(fromRow, fromCol)).toBeNull();
    });
  });

  describe('Conversión FEN', () => {
    it('debe cargar desde FEN', () => {
      board.loadFromFen('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1');

      const piece = board.getPieceByAlgebraic('e4');
      expect(piece?.type).toBe(PieceType.PAWN);
      expect(piece?.color).toBe(Color.WHITE);
    });

    it('debe exportar a FEN correctamente', () => {
      const fen = board.toFen();
      
      expect(fen).toContain('rnbqkbnr');
      expect(fen).toContain('pppppppp');
    });
  });

  describe('Derechos de enroque', () => {
    it('debe tener derechos de enroque inicial para ambos lados', () => {
      const whiteRights = board.getCastlingRights(Color.WHITE);
      
      expect(whiteRights.kingside).toBe(true);
      expect(whiteRights.queenside).toBe(true);
    });

    it('debe revocar derechos de enroque', () => {
      board.revokeCastlingRight(Color.WHITE, 'kingside');
      
      const whiteRights = board.getCastlingRights(Color.WHITE);
      expect(whiteRights.kingside).toBe(false);
      expect(whiteRights.queenside).toBe(true);
    });
  });

  describe('Captura de piezas', () => {
    it('debe permitir captura de pieza contraria', () => {
      board.loadFromFen('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1');
      
      board.movePiece(1, 4, 4, 4); // e7-e4 captura
      
      expect(board.getPiece(4, 4)?.color).toBe(Color.BLACK);
      expect(board.getPiece(4, 4)?.type).toBe(PieceType.PAWN);
    });
  });

  describe('Clonado de tablero', () => {
    it('debe clonar el tablero sin afectar el original', () => {
      const cloned = board.clone();
      
      cloned.movePiece(6, 4, 4, 4); // e2-e4
      
      const originalPiece = board.getPiece(4, 4);
      const clonedPiece = cloned.getPiece(4, 4);
      
      expect(originalPiece).toBeNull();
      expect(clonedPiece?.type).toBe(PieceType.PAWN);
    });
  });
});
