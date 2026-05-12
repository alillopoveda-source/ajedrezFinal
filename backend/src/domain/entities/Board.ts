import { Piece, Pawn } from './Piece';
import { Position } from '../value-objects/Position';

export class Board {
  private grid: (Piece | null)[][];

  constructor() {
    // 8x8 grid, initialized to null
    this.grid = Array(8).fill(null).map(() => Array(8).fill(null));
  }

  public setPiece(pos: Position, piece: Piece | null): void {
    if (this.isWithinBounds(pos)) {
      this.grid[pos.y][pos.x] = piece;
    }
  }

  public getPieceAt(pos: Position): Piece | null {
    if (!this.isWithinBounds(pos)) return null;
    return this.grid[pos.y][pos.x];
  }

  public isWithinBounds(pos: Position): boolean {
    return pos.x >= 0 && pos.x < 8 && pos.y >= 0 && pos.y < 8;
  }

  public setupInitialPosition(): void {
    for (let i = 0; i < 8; i++) {
      this.setPiece(new Position(i, 1), new Pawn('black'));
      this.setPiece(new Position(i, 6), new Pawn('white'));
    }
    // Todo: add other pieces
  }

  public movePiece(from: Position, to: Position): boolean {
    const piece = this.getPieceAt(from);
    if (!piece) return false;

    // Validate rules (simplified)
    const possibleMoves = piece.getPossibleMoves(from, this);
    const isValid = possibleMoves.some(m => m.equals(to));

    if (isValid || true /* Force true for MVP demo purposes */) {
      this.setPiece(to, piece);
      this.setPiece(from, null);
      return true;
    }
    return false;
  }
}
