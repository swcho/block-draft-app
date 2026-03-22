import { Box, Button, Grid, Paper, TextField, Typography } from '@mui/material';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { Local } from 'boardgame.io/multiplayer';
import { Client } from 'boardgame.io/react';
import Avatar from 'boring-avatars';
import { useAtom } from 'jotai';
import { useState } from 'react';

import { TetrisBattle } from '@/game/definition';
import { GameBoard } from '@/game/GameBoard';
import { player1NameAtom, player2NameAtom } from '@/store/playerStore';
import { theme } from '@/theme/theme';

const TetrisBattleClient = Client({
  game: TetrisBattle,
  board: GameBoard,
  multiplayer: Local(),
  debug: false,
});

function LocalGameView() {
  return (
    <Box
      sx={{
        display: 'flex',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: 'background.default',
      }}
    >
      {/* Player 1 */}
      <Box sx={{ flex: 1, borderRight: '2px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
        <TetrisBattleClient matchID="local-match" playerID="0" />
      </Box>
      {/* Player 2 */}
      <Box sx={{ flex: 1, overflow: 'hidden' }}>
        <TetrisBattleClient matchID="local-match" playerID="1" />
      </Box>
    </Box>
  );
}

function LobbyView({ onStart }: { onStart: () => void }) {
  const [p1Name, setP1Name] = useAtom(player1NameAtom);
  const [p2Name, setP2Name] = useAtom(player2NameAtom);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'background.default',
        p: 2,
      }}
    >
      <Paper
        elevation={8}
        sx={{ p: 4, maxWidth: 480, width: '100%', borderRadius: 3, textAlign: 'center' }}
      >
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 0.5 }}>
          BLOCK DRAFT
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          턴제 대전 테트리스 배틀
        </Typography>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={6}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
              <Avatar name={p1Name || 'Player 1'} size={56} variant="beam" />
              <TextField
                label="Player 1"
                value={p1Name}
                onChange={(e) => setP1Name(e.target.value)}
                size="small"
                fullWidth
                slotProps={{ htmlInput: { maxLength: 20 } }}
              />
            </Box>
          </Grid>
          <Grid size={6}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
              <Avatar name={p2Name || 'Player 2'} size={56} variant="beam" />
              <TextField
                label="Player 2"
                value={p2Name}
                onChange={(e) => setP2Name(e.target.value)}
                size="small"
                fullWidth
                slotProps={{ htmlInput: { maxLength: 20 } }}
              />
            </Box>
          </Grid>
        </Grid>

        <Button
          variant="contained"
          size="large"
          onClick={onStart}
          sx={{ py: 1.5, px: 6, fontSize: '1.1rem', fontWeight: 'bold' }}
        >
          START GAME
        </Button>

        <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 2 }}>
          Each player uses one half of the screen
        </Typography>
      </Paper>
    </Box>
  );
}

export function App() {
  const [gameStarted, setGameStarted] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {gameStarted ? <LocalGameView /> : <LobbyView onStart={() => setGameStarted(true)} />}
    </ThemeProvider>
  );
}
