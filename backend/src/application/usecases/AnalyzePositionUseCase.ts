/**
 * Caso de Uso: Analizar Posición con IA (Ollama)
 * CAPA: Application - UseCases
 * PATRÓN: Use Case
 */

import { GameRepository, GameAnalysisAdapter } from '../../domain/ports/Ports';
import { AnalysisResponseDTO } from '../dto/GameDTOs';
import { GameNotFoundException } from '../../shared/exceptions/ChessExceptions';

export class AnalyzePositionUseCase {
  constructor(
    private gameRepository: GameRepository,
    private analysisAdapter: GameAnalysisAdapter
  ) {}

  async execute(gameId: string): Promise<AnalysisResponseDTO> {
    const game = await this.gameRepository.getById(gameId);
    if (!game) {
      throw new GameNotFoundException(gameId);
    }

    const isAvailable = await this.analysisAdapter.isAvailable();
    if (!isAvailable) {
      throw new Error('Servicio de análisis no disponible');
    }

    const fen = game.board.toFen();
    const analysisResult = await this.analysisAdapter.analyzePosition(fen);

    return {
      bestMove: analysisResult.bestMove,
      evaluation: analysisResult.evaluation,
      depth: analysisResult.depth,
      explanation: analysisResult.explanation,
      recommendation: this.generateRecommendation(analysisResult.evaluation)
    };
  }

  private generateRecommendation(evaluation: number): string {
    if (evaluation > 300) return 'Posición ganadora para blancas';
    if (evaluation > 100) return 'Ventaja para blancas';
    if (evaluation > 50) return 'Ligera ventaja para blancas';
    if (evaluation < -300) return 'Posición ganadora para negras';
    if (evaluation < -100) return 'Ventaja para negras';
    if (evaluation < -50) return 'Ligera ventaja para negras';
    return 'Posición equilibrada';
  }
}
