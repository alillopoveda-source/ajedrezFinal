/**
 * Caso de Uso: Crear Nueva Partida
 * CAPA: Application - UseCases
 * PATRÓN: Use Case
 */

import { Game } from '../../domain/entities/Game';
import { GameRepository } from '../../domain/ports/Ports';
import { CreateGameDTO, GameStatusDTO } from '../dto/GameDTOs';
import { Color } from '../../shared/constants/ChessConstants';

export class CreateGameUseCase {
  constructor(private gameRepository: GameRepository) {}

  async execute(dto: CreateGameDTO): Promise<GameStatusDTO> {
    // Crear nueva partida
    const game = new Game({
      whiteName: dto.whiteName,
      blackName: dto.blackName,
      timeControl: dto.timeControl
    });

    // Persistir
    await this.gameRepository.save(game);

    // Retornar DTO
    return this.mapToDTO(game);
  }

  private mapToDTO(game: Game): GameStatusDTO {
    const lastMove = game.getLastMove();

    return {
      id: game.id,
      status: game.getStatus(),
      currentTurn: game.getCurrentTurn(),
      totalMoves: game.getMoves().length,
      winner: game.getStatus().includes('mate') ? (game.getMoves().length % 2 === 0 ? Color.WHITE : Color.BLACK) : null,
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
