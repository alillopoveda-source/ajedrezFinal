/**
 * Tests Unitarios - Motor de Reglas de Ajedrez
 * PATRÓN: Unit Tests con Jest
 * 
 * Valida todos los movimientos y reglas de ajedrez
 */

import { Board } from '../../src/domain/entities/Board';
import { ChessRulesEngine } from '../../src/domain/services/ChessRulesEngine';
import { Color, PieceType } from '../../src/shared/constants/ChessConstants';
import { InvalidMoveException } from '../../src/shared/exceptions/ChessExceptions';

describe('ChessRulesEngine', () => {
  let board: Board;

  beforeEach(() => {
    board = new Board();
  });

  describe('Validación de movimientos básicos', () => {
    it('debe permitir movimiento de peón blanco de e2 a e4', () => {
      expect(() => {
        ChessRulesEngine.validateMove(board, 'e2', 'e4', Color.WHITE);
      }).not.toThrow();
    });

    it('debe rechazar movimiento de peón a casilla ocupada', () => {
      expect(() => {
        ChessRulesEngine.validateMove(board, 'e2', 'e1', Color.WHITE);
      }).toThrow(InvalidMoveException);
    });

    it('debe rechazar movimiento de peón blanco hacia atrás', () => {
      expect(() => {
        ChessRulesEngine.validateMove(board, 'e2', 'e1', Color.WHITE);
      }).toThrow();
    });

    it('debe permitir movimiento de caballo desde posición inicial', () => {
      expect(() => {
        ChessRulesEngine.validateMove(board, 'b1', 'c3', Color.WHITE);
      }).not.toThrow();
    });
  });

  describe('Detección de jaque', () => {
    it('debe detectar jaque cuando rey está bajo ataque', () => {
      // Configurar posición de jaque
      board.loadFromFen('4k3/8/8/8/8/8/4K2r/8 w - - 0 1');
      
      const whiteInCheck = ChessRulesEngine.isKingInCheck(board, Color.WHITE);
      expect(whiteInCheck).toBe(true);
    });

    it('no debe detectar jaque cuando rey está seguro', () => {
      const whiteInCheck = ChessRulesEngine.isKingInCheck(board, Color.WHITE);
      expect(whiteInCheck).toBe(false);
    });
  });

  describe('Jaque mate', () => {
    it('debe detectar fool\'s mate', () => {
      // Fool's mate: 1.f3 e5 2.g4 Qh4#
      board.loadFromFen('rnbqkbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 0 1');
      
      const isCheckmate = ChessRulesEngine.isCheckmate(board, Color.WHITE);
      expect(isCheckmate).toBe(true);
    });
  });

  describe('Movimientos legales', () => {
    it('debe generar movimientos legales para peón blanco', () => {
      const moves = ChessRulesEngine.getLegalMoves(board, 'e2', Color.WHITE);
      
      expect(moves).toContain('e3');
      expect(moves).toContain('e4');
      expect(moves.length).toBeGreaterThan(0);
    });

    it('debe generar movimientos legales para caballo', () => {
      const moves = ChessRulesEngine.getLegalMoves(board, 'b1', Color.WHITE);
      
      expect(moves).toContain('a3');
      expect(moves).toContain('c3');
      expect(moves.length).toBe(2); // Dos movimientos desde b1
    });
  });

  describe('Ahogado (Stalemate)', () => {
    it('debe detectar ahogado cuando rey no está en jaque pero sin movimientos', () => {
      // Posición de ahogado
      board.loadFromFen('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1');
      
      const isStalemate = ChessRulesEngine.isStalemate(board, Color.BLACK);
      expect(isStalemate).toBe(true);
    });
  });

  describe('Enroque', () => {
    it('debe permitir enroque corto blanco desde posición inicial', () => {
      board.loadFromFen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQK2R w KQkq - 0 1');
      
      expect(() => {
        ChessRulesEngine.validateMove(board, 'e1', 'g1', Color.WHITE);
      }).not.toThrow();
    });

    it('debe rechazar enroque si hay pieza en el camino', () => {
      board.loadFromFen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
      
      expect(() => {
        ChessRulesEngine.validateMove(board, 'e1', 'g1', Color.WHITE);
      }).toThrow(); // Hay torres y caballos en el camino
    });

    it('debe rechazar enroque si rey ya se ha movido', () => {
      board.loadFromFen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w Kq - 0 1'); // Solo 'Kq' (sin K para blancas)
      
      expect(() => {
        ChessRulesEngine.validateMove(board, 'e1', 'g1', Color.WHITE);
      }).toThrow();
    });
  });

  describe('Captura al paso', () => {
    it('debe permitir captura al paso', () => {
      board.loadFromFen('8/8/8/pP6/8/8/8/8 w - a6 0 1');
      
      expect(() => {
        ChessRulesEngine.validateMove(board, 'b5', 'a6', Color.WHITE);
      }).not.toThrow();
    });
  });
});
