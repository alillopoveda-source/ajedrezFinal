/**
 * Caso de Uso: Obtener Estado de Partida
 * CAPA: Application - UseCases
 * PATRÓN: Use Case
 */

import { Game } from '../../domain/entities/Game';
import { GameRepository } from '../../domain/ports/Ports';
import { GameStatusDTO } from '../dto/GameDTOs';
import { Color } from '../../shared/constants/ChessConstants';
import { GameNotFoundException } from '../../shared/exceptions/ChessExceptions';

export class GetGameStatusUseCase {
  constructor(private gameRepository: GameRepository) {}

  async execute(gameId: string): Promise<GameStatusDTO> {
    const game = await this.gameRepository.getById(gameId);
    if (!game) {
      throw new GameNotFoundException(gameId);
    }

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
