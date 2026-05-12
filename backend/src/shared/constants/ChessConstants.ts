/**
 * Constantes del dominio de ajedrez
 * CAPA: Shared - Constants
 */

export const BOARD_SIZE = 8;
export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
export const RANKS = ['1', '2', '3', '4', '5', '6', '7', '8'] as const;

export enum PieceType {
  PAWN = 'P',
  KNIGHT = 'N',
  BISHOP = 'B',
  ROOK = 'R',
  QUEEN = 'Q',
  KING = 'K'
}

export enum Color {
  WHITE = 'white',
  BLACK = 'black'
}

export const INITIAL_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export const PIECE_VALUES: Record<PieceType, number> = {
  [PieceType.PAWN]: 1,
  [PieceType.KNIGHT]: 3,
  [PieceType.BISHOP]: 3,
  [PieceType.ROOK]: 5,
  [PieceType.QUEEN]: 9,
  [PieceType.KING]: 0 // El rey no tiene valor material
};

export const PAWN_START_RANKS = {
  [Color.WHITE]: 2,
  [Color.BLACK]: 7
};

export const INITIAL_PIECES = {
  white: 'RNBQKBNR',
  black: 'rnbqkbnr'
};
