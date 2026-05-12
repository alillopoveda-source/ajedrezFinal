import { Board } from './Board';
import { Position } from '../value-objects/Position';

export class Game {
  public id: string;
  public board: Board;
  public currentTurn: 'white' | 'black';
  public isGameOver: boolean;
  public movesHistory: string[];

  constructor(id: string) {
    this.id = id;
    this.board = new Board();
    this.board.setupInitialPosition();
    this.currentTurn = 'white';
    this.isGameOver = false;
    this.movesHistory = [];
  }

  public makeMove(fromStr: string, toStr: string): boolean {
    if (this.isGameOver) return false;

    const from = Position.fromAlgebraic(fromStr);
    const to = Position.fromAlgebraic(toStr);

    const piece = this.board.getPieceAt(from);
    if (!piece || piece.color !== this.currentTurn) return false;

    const success = this.board.movePiece(from, to);
    if (success) {
      this.movesHistory.push(`${fromStr}-${toStr}`);
      this.currentTurn = this.currentTurn === 'white' ? 'black' : 'white';
      return true;
    }
    return false;
  }
}
