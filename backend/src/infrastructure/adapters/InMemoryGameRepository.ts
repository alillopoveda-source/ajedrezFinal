import { IGameRepository } from '../../domain/ports/IGameRepository';
import { Game } from '../../domain/entities/Game';

export class InMemoryGameRepository implements IGameRepository {
  private games: Map<string, Game> = new Map();

  async save(game: Game): Promise<void> {
    this.games.set(game.id, game);
  }

  async findById(id: string): Promise<Game | null> {
    return this.games.get(id) || null;
  }
}
