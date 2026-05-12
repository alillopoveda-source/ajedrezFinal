/**
 * Caso de Uso: Hacer Movimiento
 * CAPA: Application - UseCases
 * PATRÓN: Use Case
 */

import { Game } from '../../domain/entities/Game';
import { Move } from '../../domain/entities/Move';
import { GameRepository } from '../../domain/ports/Ports';
import { ChessRulesEngine } from '../../domain/services/ChessRulesEngine';
import { MakeMoveDTO, MoveResponseDTO, GameStatusDTO } from '../dto/GameDTOs';
import { Color, PieceType } from '../../shared/constants/ChessConstants';
import { InvalidMoveException, GameNotFoundException } from '../../shared/exceptions/ChessExceptions';

export class MakeMoveUseCase {
  constructor(private gameRepository: GameRepository) {}

  async execute(dto: MakeMoveDTO): Promise<MoveResponseDTO> {
    // Obtener partida
    const game = await this.gameRepository.getById(dto.gameId);
    if (!game) {
      throw new GameNotFoundException(dto.gameId);
    }

    const playerColor = dto.playerColor === 'white' ? Color.WHITE : Color.BLACK;

    // Validar turno
    if (game.getCurrentTurn() !== playerColor) {
      return {
        success: false,
        message: `No es turno de ${playerColor}`,
        error: 'NOT_YOUR_TURN'
      };
    }

    try {
      // Validar el movimiento
      ChessRulesEngine.validateMove(game.board, dto.from, dto.to, playerColor);

      // Obtener pieza
      const [fromRow, fromCol] = this.algebraicToCoordinates(dto.from);
      const [toRow, toCol] = this.algebraicToCoordinates(dto.to);
      const piece = game.board.getPiece(fromRow, fromCol);

      if (!piece) {
        throw new InvalidMoveException('Pieza no encontrada');
      }

      // Registrar captura
      const capturedPiece = game.board.getPiece(toRow, toCol);
      if (capturedPiece) {
        game.recordCapturedPiece(playerColor, capturedPiece.toFenCharacter());
      }

      // Ejecutar movimiento
      game.board.movePiece(fromRow, fromCol, toRow, toCol);

      // Detectar jaque mate
      const opponentColor = playerColor === Color.WHITE ? Color.BLACK : Color.WHITE;
      const isCheckmate = ChessRulesEngine.isCheckmate(game.board, opponentColor);
      const isCheck = !isCheckmate && ChessRulesEngine.isKingInCheck(game.board, opponentColor);

      // Crear movimiento
      const move = new Move({
        from: dto.from,
        to: dto.to,
        promotion: dto.promotion,
        isCapture: !!capturedPiece,
        isCastling: this.isCastling(piece, fromRow, toRow, toCol),
        isEnPassant: this.isEnPassant(piece, fromCol, toCol, capturedPiece),
        isCheck,
        isCheckmate
      });

      game.recordMove(move);

      // Persistir cambios
      await this.gameRepository.update(game);

      return {
        success: true,
        message: 'Movimiento exitoso',
        move: {
          from: move.from,
          to: move.to,
          notation: move.toAlgebraic(piece.toFenCharacter()),
          isCapture: move.isCapture,
          isCheck: move.isCheck,
          isCheckmate: move.isCheckmate,
          isCastling: move.isCastling,
          timestamp: move.timestamp
        },
        gameStatus: this.mapGameToDTO(game)
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Movimiento inválido',
        error: 'INVALID_MOVE'
      };
    }
  }

  private algebraicToCoordinates(notation: string): [number, number] {
    const file = notation.charCodeAt(0) - 97;
    const rank = parseInt(notation[1], 10);
    return [8 - rank, file];
  }

  private isCastling(piece: any, fromRow: number, toRow: number, toCol: number): boolean {
    return piece.type === PieceType.KING && Math.abs(toCol - 4) === 2;
  }

  private isEnPassant(piece: any, fromCol: number, toCol: number, captured: any): boolean {
    return piece.type === PieceType.PAWN && fromCol !== toCol && !captured;
  }

  private mapGameToDTO(game: Game): GameStatusDTO {
    return {
      id: game.id,
      status: game.getStatus(),
      currentTurn: game.getCurrentTurn(),
      totalMoves: game.getMoves().length,
      winner: null,
      fen: game.board.toFen(),
      moves: game.getMoves().map(m => ({
        from: m.from,
        to: m.to,
        notation: m.toAlgebraic(),
        isCapture: m.isCapture,
        isCheck: m.isCheck,
        isCheckmate: m.isCheckmate,
        isCastling: m.isCastling,
        timestamp: m.timestamp
      })),
      capturedPieces: {
        white: game.getCapturedPieces(Color.WHITE),
        black: game.getCapturedPieces(Color.BLACK)
      }
    };
  }
}
