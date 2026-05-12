import { IAIAnalyzer } from '../../domain/ports/IAIAnalyzer';

export class OllamaAIAdapter implements IAIAnalyzer {
  private readonly baseUrl = 'http://localhost:11434/api/generate';
  private readonly model = 'llama3';

  async analyzePosition(fen: string): Promise<string> {
    try {
      const prompt = `Actúa como un Gran Maestro de Ajedrez. Analiza la siguiente posición en formato FEN: ${fen}. ¿Quién tiene la ventaja y por qué?`;
      
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: this.model,
          prompt,
          stream: false
        })
      });

      if (!response.ok) throw new Error('Ollama connection failed');
      
      const data = await response.json();
      return data.response;
    } catch (error) {
      console.error('Error in OllamaAdapter:', error);
      return 'El Analista de IA no está disponible en este momento.';
    }
  }

  async suggestMove(fen: string): Promise<string> {
    // Implementar lógica de sugerencia similar...
    return "Sugerencia: e4";
  }
}
