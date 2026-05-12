import { IGameRepository } from '../../domain/ports/IGameRepository';

export class MakeMoveUseCase {
  constructor(private gameRepository: IGameRepository) {}

  async execute(gameId: string, from: string, to: string): Promise<{ success: boolean; error?: string }> {
    const game = await this.gameRepository.findById(gameId);
    if (!game) {
      return { success: false, error: 'Game not found' };
    }

    const success = game.makeMove(from, to);
    if (!success) {
      return { success: false, error: 'Invalid move' };
    }

    await this.gameRepository.save(game);
    return { success: true };
  }
}
