export type PieceColor = 'white' | 'black';
export type PieceType = 'pawn' | 'knight' | 'bishop' | 'rook' | 'queen' | 'king';
import { Position } from '../value-objects/Position';


export abstract class Piece {
  constructor(
    public readonly color: PieceColor,
    public readonly type: PieceType
  ) {}

  // The domain rule for how a piece moves in isolation
  abstract getPossibleMoves(currentPos: import('../value-objects/Position').Position, board: import('./Board').Board): import('../value-objects/Position').Position[];
}

// Simple example implementation for a Pawn
export class Pawn extends Piece {
  constructor(color: PieceColor) {
    super(color, 'pawn');
  }

  getPossibleMoves(currentPos: import('../value-objects/Position').Position, board: import('./Board').Board): import('../value-objects/Position').Position[] {
    const moves: import('../value-objects/Position').Position[] = [];
    const direction = this.color === 'white' ? -1 : 1; // Assuming y=0 is white's opposite end (rank 8)

    // Forward move
    const forwardPos = new Position(currentPos.x, currentPos.y + direction);
    if (board.isWithinBounds(forwardPos) && !board.getPieceAt(forwardPos)) {
      moves.push(forwardPos);
    }
    
    // Todo: double move, captures, en passant
    return moves;
  }
}
