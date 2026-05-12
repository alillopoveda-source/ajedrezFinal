/**
 * Tipos TypeScript para el frontend
 * Frontend/src/types/game.ts
 */

export interface GameStatus {
  id: string;
  status: 'in_progress' | 'checkmate' | 'stalemate' | 'draw' | 'resignation' | 'timeout';
  currentTurn: 'white' | 'black';
  totalMoves: number;
  winner: 'white' | 'black' | null;
  fen: string;
  moves: MoveSummary[];
  capturedPieces: {
    white: string[];
    black: string[];
  };
}

export interface MoveSummary {
  from: string;
  to: string;
  notation: string;
  isCapture: boolean;
  isCheck: boolean;
  isCheckmate: boolean;
  isCastling: boolean;
  timestamp: Date;
}

export interface AnalysisResult {
  bestMove: string;
  evaluation: number;
  depth: number;
  explanation: string;
  recommendation: string;
}

export interface MoveRequest {
  from: string;
  to: string;
  playerColor: 'white' | 'black';
  promotion?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface MoveResponse extends ApiResponse<any> {
  move?: MoveSummary;
  gameStatus?: GameStatus;
}

export type PieceType = 'P' | 'N' | 'B' | 'R' | 'Q' | 'K' | 'p' | 'n' | 'b' | 'r' | 'q' | 'k' | null;
export type Square = string; // e.g., "e2", "d4"

export interface GameTimer {
  white: number; // segundos
  black: number; // segundos
}

export type ThemeType = 'classic' | 'neon' | 'minimalist' | 'contrast';
