/**
 * Punto de entrada principal - Backend
 * CAPA: Infrastructure - Main Entry Point
 */

import express, { Express } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createGameRoutes } from './infrastructure/routes/gameRoutes';
import { InMemoryGameRepository } from './infrastructure/repositories/GameRepositoryImpl';
import { OllamaAnalysisAdapter } from './infrastructure/adapters/OllamaAnalysisAdapter';

// Cargar variables de entorno
dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Inicializar repositorios y adaptadores
const gameRepository = new InMemoryGameRepository();
const analysisAdapter = new OllamaAnalysisAdapter(
  process.env.OLLAMA_URL || 'http://localhost:11434',
  process.env.OLLAMA_MODEL || 'llama2',
  parseInt(process.env.OLLAMA_TIMEOUT || '30000', 10)
);

// Registrar rutas
app.use('/api/games', createGameRoutes(gameRepository, analysisAdapter));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Manejo de errores global
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({
    success: false,
    error: process.env.NODE_ENV === 'production' 
      ? 'Error interno del servidor'
      : err.message
  });
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`
╔═══════════════════════════════════════╗
║    🎯 Chess Server iniciado           ║
║    Puerto: ${port}                    ║
║    Ambiente: ${process.env.NODE_ENV || 'development'}     ║
║    Ollama: ${process.env.OLLAMA_URL || 'http://localhost:11434'} ║
╚═══════════════════════════════════════╝
  `);
});

export default app;
