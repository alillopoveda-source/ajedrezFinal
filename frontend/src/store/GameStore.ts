import { create } from 'zustand'

interface GameState {
  theme: 'classic' | 'wood' | 'neon';
  setTheme: (theme: 'classic' | 'wood' | 'neon') => void;
  fen: string;
  setFen: (fen: string) => void;
  history: string[];
  addMoveToHistory: (move: string) => void;
  whiteTime: number; // in seconds
  blackTime: number; // in seconds
  decrementTime: (color: 'white' | 'black') => void;
}

export const useGameStore = create<GameState>((set) => ({
  theme: 'wood',
  setTheme: (theme) => set({ theme }),
  fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', // Start pos
  setFen: (fen) => set({ fen }),
  history: [],
  addMoveToHistory: (move) => set((state) => ({ history: [...state.history, move] })),
  whiteTime: 600, // 10 minutes
  blackTime: 600,
  decrementTime: (color) => set((state) => ({
    whiteTime: color === 'white' ? state.whiteTime - 1 : state.whiteTime,
    blackTime: color === 'black' ? state.blackTime - 1 : state.blackTime,
  })),
}))
