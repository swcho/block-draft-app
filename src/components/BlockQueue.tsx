import { Box, Paper, Typography } from '@mui/material';

import type { TetrominoType } from '@/game/pieces';

import { BlockPiece } from './BlockPiece';

interface BlockQueueProps {
  queue: TetrominoType[];
  selectedIndex: number | null;
  isMyTurn: boolean;
  onSelect: (index: number) => void;
}

export function BlockQueue({ queue, selectedIndex, isMyTurn, onSelect }: BlockQueueProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ fontWeight: 'bold', letterSpacing: 1 }}
      >
        QUEUE
      </Typography>
      {queue.map((type, index) => (
        <Paper
          key={index}
          elevation={selectedIndex === index ? 8 : 2}
          onClick={isMyTurn ? () => onSelect(index) : undefined}
          sx={{
            p: 1.5,
            width: 80,
            height: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: isMyTurn ? 'pointer' : 'default',
            border: '2px solid',
            borderColor: selectedIndex === index ? 'primary.main' : 'rgba(255,255,255,0.1)',
            backgroundColor:
              selectedIndex === index ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.04)',
            opacity: isMyTurn ? 1 : 0.5,
            transition: 'all 0.15s',
            '&:hover': isMyTurn
              ? {
                  borderColor: 'primary.light',
                  backgroundColor: 'rgba(99,102,241,0.1)',
                  transform: 'scale(1.04)',
                }
              : {},
            position: 'relative',
          }}
        >
          <Typography
            variant="caption"
            sx={{
              position: 'absolute',
              top: 2,
              left: 6,
              color: 'text.disabled',
              fontSize: '0.65rem',
            }}
          >
            {index + 1}
          </Typography>
          <BlockPiece type={type} cellSize={18} />
        </Paper>
      ))}
    </Box>
  );
}
