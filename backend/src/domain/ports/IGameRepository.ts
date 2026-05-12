import { Game } from '../entities/Game';

export interface IGameRepository {
  save(game: Game): Promise<void>;
  findById(id: string): Promise<Game | null>;
}
