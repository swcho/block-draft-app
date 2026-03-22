import type { TetrominoShape, TetrominoType } from './pieces';

export const BOARD_WIDTH = 8;
export const BOARD_HEIGHT = 16;

export type CellState = null | TetrominoType | 'garbage';
export type BoardState = CellState[][];

export function createEmptyBoard(): BoardState {
  return Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(null));
}

export function isValidPlacement(
  board: BoardState,
  shape: TetrominoShape,
  x: number,
  y: number
): boolean {
  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (!shape[row][col]) continue;
      const boardY = y + row;
      const boardX = x + col;
      if (boardX < 0 || boardX >= BOARD_WIDTH) return false;
      if (boardY >= BOARD_HEIGHT) return false;
      if (boardY >= 0 && board[boardY][boardX] !== null) return false;
    }
  }
  return true;
}

export function placePiece(
  board: BoardState,
  shape: TetrominoShape,
  x: number,
  y: number,
  type: TetrominoType
): BoardState {
  const newBoard = board.map((row) => [...row]);
  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (!shape[row][col]) continue;
      const boardY = y + row;
      const boardX = x + col;
      if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
        newBoard[boardY][boardX] = type;
      }
    }
  }
  return newBoard;
}

export function clearLines(board: BoardState): { newBoard: BoardState; linesCleared: number } {
  const newRows = board.filter((row) => row.some((cell) => cell === null));
  const linesCleared = BOARD_HEIGHT - newRows.length;
  const emptyRows = Array.from({ length: linesCleared }, () =>
    Array<CellState>(BOARD_WIDTH).fill(null)
  );
  return { newBoard: [...emptyRows, ...newRows], linesCleared };
}

export function addGarbageLines(board: BoardState, count: number): BoardState {
  const garbageRow = (): CellState[] => {
    const holeIndex = Math.floor(Math.random() * BOARD_WIDTH);
    return Array.from({ length: BOARD_WIDTH }, (_, i) => (i === holeIndex ? null : 'garbage'));
  };
  const garbage = Array.from({ length: count }, garbageRow);
  // Remove top rows to make room
  const trimmed = board.slice(count);
  return [...trimmed, ...garbage];
}

export function isGameOver(board: BoardState): boolean {
  // Game over if any cell in the top row is occupied
  return board[0].some((cell) => cell !== null);
}

export function getDropPosition(board: BoardState, shape: TetrominoShape, x: number): number {
  let y = 0;
  while (isValidPlacement(board, shape, x, y + 1)) {
    y++;
  }
  return y;
}

export function getBoardHeight(board: BoardState): number {
  for (let row = 0; row < BOARD_HEIGHT; row++) {
    if (board[row].some((cell) => cell !== null)) {
      return BOARD_HEIGHT - row;
    }
  }
  return 0;
}
