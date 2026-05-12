/**
 * Data Transfer Objects (DTOs) para la capa de aplicación
 * CAPA: Application - DTO
 * PATRÓN: Data Transfer Object
 * 
 * Los DTOs son objetos que se usan para transferir datos entre capas
 * sin exponer las entidades del dominio
 */

export interface CreateGameDTO {
  whiteName?: string;
  blackName?: string;
  timeControl?: number; // minutos
}

export interface MakeMoveDTO {
  gameId: string;
  from: string;
  to: string;
  playerColor: string;
  promotion?: string;
}

export interface GameStatusDTO {
  id: string;
  status: string;
  currentTurn: string;
  totalMoves: number;
  winner: string | null;
  fen: string;
  moves: MoveSummaryDTO[];
  capturedPieces: {
    white: string[];
    black: string[];
  };
}

export interface MoveSummaryDTO {
  from: string;
  to: string;
  notation: string;
  isCapture: boolean;
  isCheck: boolean;
  isCheckmate: boolean;
  isCastling: boolean;
  timestamp: Date;
}

export interface AnalysisResponseDTO {
  bestMove: string;
  evaluation: number;
  depth: number;
  explanation: string;
  recommendation: string;
}

export interface MoveResponseDTO {
  success: boolean;
  message: string;
  move?: MoveSummaryDTO;
  gameStatus?: GameStatusDTO;
  error?: string;
}

export interface GameListDTO {
  id: string;
  whiteName: string;
  blackName: string;
  status: string;
  totalMoves: number;
  createdAt: Date;
  lastMove?: string;
}
