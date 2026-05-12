export class Position {
  constructor(
    public readonly x: number, // 0-7 (A-H)
    public readonly y: number  // 0-7 (1-8)
  ) {}

  equals(other: Position): boolean {
    return this.x === other.x && this.y === other.y;
  }

  toAlgebraic(): string {
    const file = String.fromCharCode(97 + this.x); // a-h
    const rank = (8 - this.y).toString();          // 1-8 (y=0 is rank 8 in standard board array, but let's say y=7 is rank 1)
    // Actually standard representation: y=0 is rank 8, y=7 is rank 1.
    return `${file}${rank}`;
  }

  static fromAlgebraic(algebraic: string): Position {
    const x = algebraic.charCodeAt(0) - 97;
    const y = 8 - parseInt(algebraic[1], 10);
    return new Position(x, y);
  }
}
