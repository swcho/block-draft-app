import { Box, Button, Grid, Paper, Typography } from '@mui/material';
import type { BoardProps } from 'boardgame.io/react';

import type { TicTacToeState } from './Game';

export function Board({ G, ctx, moves }: BoardProps<TicTacToeState>) {
  const handleClick = (id: number) => {
    moves.clickCell(id);
  };

  const getStatusMessage = () => {
    if (ctx.gameover) {
      if (ctx.gameover.winner !== undefined) {
        return `Player ${ctx.gameover.winner === '0' ? 'X' : 'O'} wins!`;
      }
      return "It's a draw!";
    }
    return `Player ${ctx.currentPlayer === '0' ? 'X' : 'O'}'s turn`;
  };

  const getCellLabel = (cell: string | null) => {
    if (cell === '0') return 'X';
    if (cell === '1') return 'O';
    return '';
  };

  return (
    <Box sx={{ p: 2, textAlign: 'center' }}>
      <Typography variant="h5" gutterBottom>
        Tic-Tac-Toe
      </Typography>
      <Typography variant="h6" color="primary" gutterBottom>
        {getStatusMessage()}
      </Typography>
      <Paper elevation={3} sx={{ display: 'inline-block', p: 2 }}>
        <Grid container spacing={1} sx={{ width: 240 }}>
          {G.cells.map((cell, id) => (
            <Grid size={4} key={id}>
              <Button
                variant="outlined"
                sx={{ width: 72, height: 72, fontSize: '1.5rem', fontWeight: 'bold' }}
                onClick={() => handleClick(id)}
                disabled={cell !== null || ctx.gameover !== undefined}
              >
                {getCellLabel(cell)}
              </Button>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Box>
  );
}
