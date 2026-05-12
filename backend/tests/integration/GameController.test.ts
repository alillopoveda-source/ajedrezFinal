/**
 * Tests de Integración - Controlador de Partidas
 * PATRÓN: Integration Tests con Jest
 */

import { GameController } from '../../src/infrastructure/controllers/GameController';
import { InMemoryGameRepository } from '../../src/infrastructure/repositories/GameRepositoryImpl';
import { OllamaAnalysisAdapter } from '../../src/infrastructure/adapters/OllamaAnalysisAdapter';
import { Request, Response } from 'express';

describe('GameController Integration Tests', () => {
  let controller: GameController;
  let repository: InMemoryGameRepository;
  let analysisAdapter: OllamaAnalysisAdapter;

  beforeEach(() => {
    repository = new InMemoryGameRepository();
    analysisAdapter = new OllamaAnalysisAdapter();
    controller = new GameController(repository, analysisAdapter);
  });

  describe('Crear partida', () => {
    it('debe crear una partida nueva', async () => {
      const req = {
        body: { whiteName: 'Player 1', blackName: 'Player 2' }
      } as any;

      const response: any = {};
      const res = {
        status: (code: number) => {
          response.status = code;
          return res;
        },
        json: (data: any) => {
          response.data = data;
          return res;
        }
      } as any;

      await controller.createGame(req, res);

      expect(response.status).toBe(201);
      expect(response.data.success).toBe(true);
      expect(response.data.data.id).toBeDefined();
    });
  });

  describe('Obtener estado de partida', () => {
    it('debe obtener estado de partida existente', async () => {
      // Crear partida primero
      const req = { body: {} } as any;
      const createRes: any = {};
      const res1 = {
        status: (code: number) => {
          createRes.status = code;
          return res1;
        },
        json: (data: any) => {
          createRes.data = data;
          return res1;
        }
      } as any;

      await controller.createGame(req, res1);
      const gameId = createRes.data.data.id;

      // Obtener estado
      const getReq = { params: { id: gameId } } as any;
      const getRes: any = {};
      const res2 = {
        status: (code: number) => {
          getRes.status = code;
          return res2;
        },
        json: (data: any) => {
          getRes.data = data;
          return res2;
        }
      } as any;

      await controller.getGameStatus(getReq, res2);

      expect(getRes.status).toBe(200);
      expect(getRes.data.success).toBe(true);
      expect(getRes.data.data.id).toBe(gameId);
    });

    it('debe retornar 404 para partida inexistente', async () => {
      const req = { params: { id: 'non-existent' } } as any;
      const res: any = {};
      const response = {
        status: (code: number) => {
          res.status = code;
          return response;
        },
        json: (data: any) => {
          res.data = data;
          return response;
        }
      } as any;

      await controller.getGameStatus(req, response);

      expect(res.status).toBe(404);
      expect(res.data.success).toBe(false);
    });
  });

  describe('Hacer movimiento', () => {
    it('debe ejecutar movimiento válido', async () => {
      // Crear partida
      const createReq = { body: {} } as any;
      const createRes: any = {};
      const res1 = {
        status: (code: number) => {
          createRes.status = code;
          return res1;
        },
        json: (data: any) => {
          createRes.data = data;
          return res1;
        }
      } as any;

      await controller.createGame(createReq, res1);
      const gameId = createRes.data.data.id;

      // Hacer movimiento
      const moveReq = {
        params: { id: gameId },
        body: {
          from: 'e2',
          to: 'e4',
          playerColor: 'white'
        }
      } as any;

      const moveRes: any = {};
      const res2 = {
        status: (code: number) => {
          moveRes.status = code;
          return res2;
        },
        json: (data: any) => {
          moveRes.data = data;
          return res2;
        }
      } as any;

      await controller.makeMove(moveReq, res2);

      expect(moveRes.status).toBe(200);
      expect(moveRes.data.success).toBe(true);
      expect(moveRes.data.move.from).toBe('e2');
      expect(moveRes.data.move.to).toBe('e4');
    });

    it('debe rechazar movimiento ilegal', async () => {
      // Crear partida
      const createReq = { body: {} } as any;
      const createRes: any = {};
      const res1 = {
        status: (code: number) => {
          createRes.status = code;
          return res1;
        },
        json: (data: any) => {
          createRes.data = data;
          return res1;
        }
      } as any;

      await controller.createGame(createReq, res1);
      const gameId = createRes.data.data.id;

      // Intentar movimiento ilegal
      const moveReq = {
        params: { id: gameId },
        body: {
          from: 'a1',
          to: 'a8',
          playerColor: 'white'
        }
      } as any;

      const moveRes: any = {};
      const res2 = {
        status: (code: number) => {
          moveRes.status = code;
          return res2;
        },
        json: (data: any) => {
          moveRes.data = data;
          return res2;
        }
      } as any;

      await controller.makeMove(moveReq, res2);

      expect(moveRes.data.success).toBe(false);
    });
  });
});
