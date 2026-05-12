/**
 * Adaptador de Ollama para Análisis de Posiciones
 * CAPA: Infrastructure - Adapters
 * PATRÓN: Adapter Pattern
 * 
 * Conecta con Ollama local para análisis de ajedrez
 */

import axios, { AxiosInstance } from 'axios';
import { GameAnalysisAdapter, AnalysisResult } from '../../domain/ports/Ports';

export class OllamaAnalysisAdapter implements GameAnalysisAdapter {
  private client: AxiosInstance;
  private model: string;
  private timeout: number;

  constructor(
    ollamaUrl: string = 'http://localhost:11434',
    model: string = 'llama2',
    timeout: number = 30000
  ) {
    this.client = axios.create({
      baseURL: ollamaUrl,
      timeout
    });
    this.model = model;
    this.timeout = timeout;
  }

  async isAvailable(): Promise<boolean> {
    try {
      const response = await this.client.get('/api/tags', {
        timeout: 5000
      });
      const models = response.data.models || [];
      return models.some((m: any) => m.name.includes(this.model));
    } catch {
      return false;
    }
  }

  async getBestMove(fen: string, depth: number = 6): Promise<string> {
    const prompt = this.buildAnalysisPrompt(fen, depth);
    const response = await this.analyzeWithOllama(prompt);
    return this.extractMoveFromResponse(response);
  }

  async analyzePosition(fen: string): Promise<AnalysisResult> {
    const prompt = this.buildAnalysisPrompt(fen, 8);
    const explanation = await this.analyzeWithOllama(prompt);

    const bestMove = this.extractMoveFromResponse(explanation);
    const evaluation = this.extractEvaluationFromResponse(explanation);

    return {
      bestMove,
      evaluation,
      depth: 8,
      explanation: this.extractExplanationFromResponse(explanation)
    };
  }

  async getTacticalExplanation(fen: string, move: string): Promise<string> {
    const prompt = `
Eres un experto en ajedrez. Analiza la siguiente posición FEN y explica la táctica del movimiento ${move}.

FEN: ${fen}

Proporciona:
1. Qué pieza se mueve y por qué
2. Qué amenazas crea
3. Cómo responder si eres el oponente

Respuesta breve y clara:
    `;

    return await this.analyzeWithOllama(prompt);
  }

  private buildAnalysisPrompt(fen: string, depth: number): string {
    return `
Eres un motor de ajedrez experto. Analiza la siguiente posición FEN y sugiere el mejor movimiento.

FEN: ${fen}

Análisis requerido:
1. Mejor movimiento (en notación algebraica, ej: e2-e4)
2. Evaluación en centipawns (ej: +200 significa ventaja blanca)
3. Explicación de por qué es el mejor movimiento
4. Amenazas principales
5. Defensa recomendada

Proporciona la respuesta estructurada.
    `;
  }

  private async analyzeWithOllama(prompt: string): Promise<string> {
    try {
      const response = await this.client.post('/api/generate', {
        model: this.model,
        prompt,
        stream: false
      });

      return response.data.response || '';
    } catch (error) {
      throw new Error('Error al contactar con Ollama');
    }
  }

  private extractMoveFromResponse(response: string): string {
    // Intenta extraer movimiento en formato algebraico
    const moveRegex = /([a-h][1-8][-x]?[a-h][1-8]|[NBRQK]?[a-h]?[1-8]?x?[a-h][1-8])/g;
    const moves = response.match(moveRegex);

    if (moves && moves.length > 0) {
      return moves[0];
    }

    // Fallback: devolver movimiento por defecto
    return 'e2-e4';
  }

  private extractEvaluationFromResponse(response: string): number {
    const evalRegex = /([+-]?\d+)/;
    const match = response.match(evalRegex);

    if (match) {
      return parseInt(match[1], 10);
    }

    return 0;
  }

  private extractExplanationFromResponse(response: string): string {
    // Limitar a primeras 500 caracteres de explicación
    return response.substring(0, 500);
  }
}
