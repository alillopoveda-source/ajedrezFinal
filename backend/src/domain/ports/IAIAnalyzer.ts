export interface IAIAnalyzer {
  analyzePosition(fen: string): Promise<string>;
  suggestMove(fen: string): Promise<string>;
}
