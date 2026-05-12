/**
 * Puertos del Dominio - Interfaces que definen contratos
 * CAPA: Domain - Ports
 * PATRÓN: Hexagonal Architecture (Outbound Ports)
 * 
 * Estos puertos definen qué necesita el dominio de la infraestructura
 * sin depender de implementaciones específicas
 */

import { Game } from '../entities/Game';

/**
 * Puerto para acceso a persistencia de partidas
 * PATRÓN: Repository Pattern
 */
export interface GameRepository {
  /**
   * Guarda una partida nueva
   */
  save(game: Game): Promise<void>;

  /**
   * Obtiene una partida por ID
   */
  getById(gameId: string): Promise<Game | null>;

  /**
   * Actualiza una partida existente
   */
  update(game: Game): Promise<void>;

  /**
   * Obtiene todas las partidas de un jugador
   */
  getByPlayer(playerName: string): Promise<Game[]>;

  /**
   * Elimina una partida
   */
  delete(gameId: string): Promise<void>;

  /**
   * Obtiene partidas en progreso
   */
  getInProgressGames(): Promise<Game[]>;
}

/**
 * Puerto para análisis de posiciones usando IA
 * PATRÓN: Adapter Pattern
 */
export interface GameAnalysisAdapter {
  /**
   * Obtiene el mejor movimiento para una posición
   */
  getBestMove(fen: string, depth?: number): Promise<string>;

  /**
   * Obtiene análisis de una posición
   */
  analyzePosition(fen: string): Promise<AnalysisResult>;

  /**
   * Obtiene explicación táctica
   */
  getTacticalExplanation(fen: string, move: string): Promise<string>;

  /**
   * Verifica si el servicio está disponible
   */
  isAvailable(): Promise<boolean>;
}

/**
 * Resultado del análisis de posición
 */
export interface AnalysisResult {
  bestMove: string;
  evaluation: number; // Evaluación en centipawns
  depth: number;
  explanation: string;
}

/**
 * Puerto para almacenamiento de caché
 */
export interface CacheAdapter {
  /**
   * Obtiene un valor del caché
   */
  get<T>(key: string): Promise<T | null>;

  /**
   * Guarda un valor en caché
   */
  set<T>(key: string, value: T, ttl?: number): Promise<void>;

  /**
   * Elimina un valor del caché
   */
  delete(key: string): Promise<void>;

  /**
   * Limpia todo el caché
   */
  clear(): Promise<void>;
}

/**
 * Puerto para logging
 */
export interface Logger {
  debug(message: string, meta?: any): void;
  info(message: string, meta?: any): void;
  warn(message: string, meta?: any): void;
  error(message: string, error?: Error, meta?: any): void;
}

/**
 * Puerto para notificaciones en tiempo real
 */
export interface NotificationAdapter {
  /**
   * Notifica a los jugadores sobre un movimiento
   */
  notifyMove(gameId: string, move: string, playerColor: string): Promise<void>;

  /**
   * Notifica sobre cambio de estado de partida
   */
  notifyGameStatusChange(gameId: string, status: string): Promise<void>;

  /**
   * Suscribe a notificaciones de una partida
   */
  subscribe(gameId: string, callback: (data: any) => void): void;

  /**
   * Desuscribe de notificaciones
   */
  unsubscribe(gameId: string): void;
}
