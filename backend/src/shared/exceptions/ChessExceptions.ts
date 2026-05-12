/**
 * Excepciones personalizadas para la lógica de ajedrez
 * CAPA: Shared - Exceptions
 * PATRÓN: Custom Exceptions
 */

export class ChessException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ChessException';
    Object.setPrototypeOf(this, ChessException.prototype);
  }
}

export class InvalidMoveException extends ChessException {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidMoveException';
    Object.setPrototypeOf(this, InvalidMoveException.prototype);
  }
}

export class InvalidPositionException extends ChessException {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidPositionException';
    Object.setPrototypeOf(this, InvalidPositionException.prototype);
  }
}

export class GameNotFoundException extends ChessException {
  constructor(gameId: string) {
    super(`Game with id ${gameId} not found`);
    this.name = 'GameNotFoundException';
    Object.setPrototypeOf(this, GameNotFoundException.prototype);
  }
}

export class GameAlreadyFinishedException extends ChessException {
  constructor(gameId: string) {
    super(`Game with id ${gameId} is already finished`);
    this.name = 'GameAlreadyFinishedException';
    Object.setPrototypeOf(this, GameAlreadyFinishedException.prototype);
  }
}

export class CheckmateException extends ChessException {
  constructor(message: string) {
    super(message);
    this.name = 'CheckmateException';
    Object.setPrototypeOf(this, CheckmateException.prototype);
  }
}

export class StalemateException extends ChessException {
  constructor(message: string) {
    super(message);
    this.name = 'StalemateException';
    Object.setPrototypeOf(this, StalemateException.prototype);
  }
}
