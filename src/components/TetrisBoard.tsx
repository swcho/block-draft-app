import { Box } from '@mui/material';

import { BOARD_HEIGHT, BOARD_WIDTH, getDropPosition, type BoardState } from '@/game/board';
import { getPieceShape, PIECE_COLORS, type TetrominoType } from '@/game/pieces';

export interface CurrentPiece {
  type: TetrominoType;
  x: number;
  rotation: number;
}

interface TetrisBoardProps {
  board: BoardState;
  currentPiece?: CurrentPiece;
  isMyBoard: boolean;
  isMyTurn: boolean;
  onColumnClick?: (x: number) => void;
  showGhost?: boolean;
  scale?: number;
}

const CELL_SIZE = 30;

export function TetrisBoard({
  board,
  currentPiece,
  isMyBoard,
  isMyTurn,
  onColumnClick,
  showGhost = true,
  scale = 1,
}: TetrisBoardProps) {
  const cellSize = CELL_SIZE * scale;

  const ghostY =
    currentPiece && isMyBoard
      ? getDropPosition(
          board,
          getPieceShape(currentPiece.type, currentPiece.rotation),
          currentPiece.x
        )
      : null;

  const getPieceAt = (row: number, col: number): { color: string; isGhost: boolean } | null => {
    if (!currentPiece || !isMyBoard) return null;
    const shape = getPieceShape(currentPiece.type, currentPiece.rotation);

    // Check ghost
    if (showGhost && ghostY !== null) {
      const ghostRow = row - ghostY;
      const ghostCol = col - currentPiece.x;
      if (
        ghostRow >= 0 &&
        ghostRow < shape.length &&
        ghostCol >= 0 &&
        ghostCol < shape[ghostRow].length &&
        shape[ghostRow][ghostCol]
      ) {
        return { color: PIECE_COLORS[currentPiece.type], isGhost: true };
      }
    }

    return null;
  };

  const getCellColor = (row: number, col: number): string | null => {
    const cell = board[row][col];
    if (!cell) return null;
    if (cell === 'garbage') return PIECE_COLORS.garbage;
    return PIECE_COLORS[cell];
  };

  const interactive = isMyBoard && isMyTurn && onColumnClick;

  return (
    <Box
      sx={{
        display: 'inline-block',
        border: '2px solid',
        borderColor: isMyTurn && isMyBoard ? 'primary.main' : 'rgba(255,255,255,0.2)',
        borderRadius: 1,
        overflow: 'hidden',
        transition: 'border-color 0.3s',
      }}
    >
      {Array.from({ length: BOARD_HEIGHT }, (_, row) => (
        <Box key={row} sx={{ display: 'flex' }}>
          {Array.from({ length: BOARD_WIDTH }, (_, col) => {
            const cellColor = getCellColor(row, col);
            const pieceInfo = getPieceAt(row, col);
            const bgColor = cellColor ?? (pieceInfo ? pieceInfo.color : null);
            const isGhost = !cellColor && pieceInfo?.isGhost;

            return (
              <Box
                key={col}
                onClick={interactive ? () => onColumnClick(col) : undefined}
                sx={{
                  width: cellSize,
                  height: cellSize,
                  backgroundColor: bgColor
                    ? isGhost
                      ? `${bgColor}44`
                      : bgColor
                    : 'rgba(0,0,0,0.3)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  cursor: interactive ? 'pointer' : 'default',
                  transition: 'background-color 0.05s',
                  '&:hover': interactive
                    ? { backgroundColor: bgColor ? bgColor : 'rgba(255,255,255,0.1)' }
                    : {},
                  boxShadow:
                    bgColor && !isGhost
                      ? 'inset 2px 2px 4px rgba(255,255,255,0.15), inset -1px -1px 2px rgba(0,0,0,0.3)'
                      : 'none',
                }}
              />
            );
          })}
        </Box>
      ))}
    </Box>
  );
}
