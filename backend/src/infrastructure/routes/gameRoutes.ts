/**
 * Rutas de API para gestión de partidas
 * CAPA: Infrastructure - Routes
 * PATRÓN: Route Configuration
 */

import { Router } from 'express';
import { GameController } from '../controllers/GameController';
import { GameRepository, GameAnalysisAdapter } from '../../domain/ports/Ports';

export function createGameRoutes(
  gameRepository: GameRepository,
  analysisAdapter: GameAnalysisAdapter
): Router {
  const router = Router();
  const controller = new GameController(gameRepository, analysisAdapter);

  // Rutas de partidas
  router.post('/', (req, res) => controller.createGame(req, res));
  router.get('/', (req, res) => controller.listGames(req, res));
  router.get('/:id', (req, res) => controller.getGameStatus(req, res));

  // Rutas de movimientos
  router.post('/:id/moves', (req, res) => controller.makeMove(req, res));

  // Rutas de análisis
  router.post('/:id/analyze', (req, res) => controller.analyzePosition(req, res));

  return router;
}
