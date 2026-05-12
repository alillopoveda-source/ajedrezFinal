import express from 'express';
import { MakeMoveUseCase } from '../../application/use-cases/MakeMoveUseCase';
import { InMemoryGameRepository } from '../adapters/InMemoryGameRepository';
import { OllamaAIAdapter } from '../adapters/OllamaAIAdapter';
import { Game } from '../../domain/entities/Game';

export const router = express.Router();
const gameRepo = new InMemoryGameRepository();
const makeMoveUseCase = new MakeMoveUseCase(gameRepo);
const aiAdapter = new OllamaAIAdapter();

// Create a default game for testing
const defaultGame = new Game('1');
gameRepo.save(defaultGame);

router.post('/games/:id/move', async (req, res) => {
  const { id } = req.params;
  const { from, to } = req.body;

  const result = await makeMoveUseCase.execute(id, from, to);
  if (result.success) {
    res.status(200).json({ message: 'Move executed successfully' });
  } else {
    res.status(400).json({ error: result.error });
  }
});

router.get('/games/:id', async (req, res) => {
  const { id } = req.params;
  const game = await gameRepo.findById(id);
  if (game) {
    res.status(200).json(game);
  } else {
    res.status(404).json({ error: 'Game not found' });
  }
});

router.post('/analyze', async (req, res) => {
  const { fen } = req.body;
  const analysis = await aiAdapter.analyzePosition(fen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  res.status(200).json({ analysis });
});
