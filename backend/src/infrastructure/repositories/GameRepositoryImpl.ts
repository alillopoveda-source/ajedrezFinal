/**
 * Implementación del Repositorio de Partidas
 * CAPA: Infrastructure - Repositories
 * PATRÓN: Repository Pattern Implementation
 * 
 * Esta implementación usa un almacenamiento en memoria
 * Para producción, usar PostgreSQL u otro DBMS
 */

import { Game } from '../../domain/entities/Game';
import { GameRepository } from '../../domain/ports/Ports';

export class InMemoryGameRepository implements GameRepository {
  private games: Map<string, Game> = new Map();

  async save(game: Game): Promise<void> {
    this.games.set(game.id, game.clone());
  }

  async getById(gameId: string): Promise<Game | null> {
    const game = this.games.get(gameId);
    return game ? game.clone() : null;
  }

  async update(game: Game): Promise<void> {
    this.games.set(game.id, game.clone());
  }

  async getByPlayer(playerName: string): Promise<Game[]> {
    const games: Game[] = [];
    for (const game of this.games.values()) {
      // Aquí habría que comparar con el nombre del jugador
      games.push(game.clone());
    }
    return games;
  }

  async delete(gameId: string): Promise<void> {
    this.games.delete(gameId);
  }

  async getInProgressGames(): Promise<Game[]> {
    const games: Game[] = [];
    for (const game of this.games.values()) {
      if (!game.isFinished()) {
        games.push(game.clone());
      }
    }
    return games;
  }
}

/**
 * Implementación para PostgreSQL
 * Descomentar y usar cuando esté disponible la BD
 */
/*
export class PostgresGameRepository implements GameRepository {
  constructor(private db: Database) {}

  async save(game: Game): Promise<void> {
    await this.db.query(
      'INSERT INTO games (id, fen, moves, status, created_at) VALUES ($1, $2, $3, $4, $5)',
      [
        game.id,
        game.board.toFen(),
        JSON.stringify(game.getMoves()),
        game.getStatus(),
        game.createdAt
      ]
    );
  }

  async getById(gameId: string): Promise<Game | null> {
    const result = await this.db.query('SELECT * FROM games WHERE id = $1', [gameId]);
    if (result.rows.length === 0) return null;

    const row = result.rows[0];
    const game = new Game();
    game.board.loadFromFen(row.fen);
    // Cargar movimientos...
    return game;
  }

  // ... Implementar otros métodos
}
*/
