import { Box } from '@mui/material';

import { getPieceShape, PIECE_COLORS, type TetrominoType } from '@/game/pieces';

interface BlockPieceProps {
  type: TetrominoType;
  rotation?: number;
  cellSize?: number;
}

export function BlockPiece({ type, rotation = 0, cellSize = 20 }: BlockPieceProps) {
  const shape = getPieceShape(type, rotation);
  const color = PIECE_COLORS[type];

  // Find bounding box of actual blocks
  let minRow = shape.length,
    maxRow = 0,
    minCol = shape[0].length,
    maxCol = 0;
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c]) {
        minRow = Math.min(minRow, r);
        maxRow = Math.max(maxRow, r);
        minCol = Math.min(minCol, c);
        maxCol = Math.max(maxCol, c);
      }
    }
  }

  const rows = shape.slice(minRow, maxRow + 1).map((row) => row.slice(minCol, maxCol + 1));

  return (
    <Box
      sx={{
        display: 'inline-flex',
        flexDirection: 'column',
        gap: '1px',
      }}
    >
      {rows.map((row, ri) => (
        <Box key={ri} sx={{ display: 'flex', gap: '1px' }}>
          {row.map((cell, ci) => (
            <Box
              key={ci}
              sx={{
                width: cellSize,
                height: cellSize,
                backgroundColor: cell ? color : 'transparent',
                borderRadius: cell ? '2px' : 0,
                border: cell ? `1px solid rgba(255,255,255,0.3)` : 'none',
                boxShadow: cell ? `inset 2px 2px 4px rgba(255,255,255,0.2)` : 'none',
              }}
            />
          ))}
        </Box>
      ))}
    </Box>
  );
}
