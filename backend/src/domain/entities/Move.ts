/**
 * Entidad Move - Representa un movimiento en ajedrez
 * CAPA: Domain - Entities
 * PATRÓN: Value Object
 */

import { MoveNotation } from '../../shared/utils/FenParser';

export interface MoveInfo {
  from: string; // Notación algebraica, ej: "e2"
  to: string;   // Notación algebraica, ej: "e4"
  promotion?: string; // Pieza para promoción (si aplica)
  isCapture: boolean;
  isCastling: boolean;
  isEnPassant: boolean;
  isCheck: boolean;
  isCheckmate: boolean;
}

export class Move {
  readonly from: string;
  readonly to: string;
  readonly promotion?: string;
  readonly isCapture: boolean;
  readonly isCastling: boolean;
  readonly isEnPassant: boolean;
  readonly isCheck: boolean;
  readonly isCheckmate: boolean;
  readonly timestamp: Date;

  constructor(info: MoveInfo) {
    this.from = info.from;
    this.to = info.to;
    this.promotion = info.promotion;
    this.isCapture = info.isCapture;
    this.isCastling = info.isCastling;
    this.isEnPassant = info.isEnPassant;
    this.isCheck = info.isCheck;
    this.isCheckmate = info.isCheckmate;
    this.timestamp = new Date();
  }

  /**
   * Obtiene las coordenadas como números [row, col]
   */
  getFromCoordinates(): [number, number] {
    return MoveNotation.fromAlgebraic(this.from);
  }

  /**
   * Obtiene las coordenadas como números [row, col]
   */
  getToCoordinates(): [number, number] {
    return MoveNotation.fromAlgebraic(this.to);
  }

  /**
   * Formatea el movimiento en notación algebraica estándar
   */
  toAlgebraic(pieceLetter?: string): string {
    return MoveNotation.format(
      this.from,
      this.to,
      pieceLetter,
      this.isCapture
    );
  }

  /**
   * Clona el movimiento
   */
  clone(): Move {
    return new Move({
      from: this.from,
      to: this.to,
      promotion: this.promotion,
      isCapture: this.isCapture,
      isCastling: this.isCastling,
      isEnPassant: this.isEnPassant,
      isCheck: this.isCheck,
      isCheckmate: this.isCheckmate
    });
  }
}
