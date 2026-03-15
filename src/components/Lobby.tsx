import GroupIcon from '@mui/icons-material/Group';
import WifiIcon from '@mui/icons-material/Wifi';
import {
  Alert,
  Box,
  Button,
  Divider,
  Paper,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { useAtom } from 'jotai';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { PlayerAvatar } from '@/components/PlayerAvatar';
import { playerNameAtom } from '@/store/atoms';

function generateRoomCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export interface RoomRouteState {
  isHost: boolean;
  numPlayers: number;
  playerSlot?: number;
}

export function Lobby() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [playerName, setPlayerName] = useAtom(playerNameAtom);
  const [mode, setMode] = useState<'home' | 'host' | 'join'>('home');
  const [numPlayers, setNumPlayers] = useState(2);
  const [roomCode, setRoomCode] = useState('');
  const [playerSlot, setPlayerSlot] = useState(1);
  const [joinNumPlayers, setJoinNumPlayers] = useState(2);

  const handleHost = () => {
    const code = generateRoomCode();
    navigate(`/rooms/${code}`, {
      state: { isHost: true, numPlayers } satisfies RoomRouteState,
    });
  };

  const handleJoin = () => {
    const code = roomCode.trim().toUpperCase();
    if (code.length < 4) return;
    navigate(`/rooms/${code}`, {
      state: { isHost: false, numPlayers: joinNumPlayers, playerSlot } satisfies RoomRouteState,
    });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Paper elevation={8} sx={{ p: 4, maxWidth: 440, width: '100%', borderRadius: 3 }}>
        <Typography variant="h4" align="center" fontWeight="bold" sx={{ mb: 0.5 }}>
          {t('lobby.title')}
        </Typography>
        <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 3 }}>
          {t('lobby.subtitle')}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <PlayerAvatar name={playerName} size={56} />
          <TextField
            label={t('lobby.yourName')}
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            slotProps={{ htmlInput: { maxLength: 20 } }}
            fullWidth
          />
        </Box>

        {mode === 'home' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<GroupIcon />}
              onClick={() => setMode('host')}
              disabled={!playerName.trim()}
              sx={{ py: 1.5 }}
            >
              {t('lobby.createGame')}
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<WifiIcon />}
              onClick={() => setMode('join')}
              disabled={!playerName.trim()}
              sx={{ py: 1.5 }}
            >
              {t('lobby.joinGame')}
            </Button>
          </Box>
        )}

        {mode === 'host' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Button
              variant="text"
              size="small"
              onClick={() => setMode('home')}
              sx={{ alignSelf: 'flex-start' }}
            >
              {t('common.back')}
            </Button>
            <Typography variant="subtitle1" fontWeight="bold">
              {t('lobby.createGame')}
            </Typography>
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {t('lobby.numPlayers')}
              </Typography>
              <ToggleButtonGroup
                value={numPlayers}
                exclusive
                onChange={(_, v) => v && setNumPlayers(v)}
                size="small"
                fullWidth
              >
                {[2, 3, 4].map((n) => (
                  <ToggleButton key={n} value={n}>
                    {t('lobby.nPlayers', { n })}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </Box>
            <Alert severity="info" sx={{ fontSize: '0.8rem' }}>
              <span dangerouslySetInnerHTML={{ __html: t('lobby.hostAlert') }} />
            </Alert>
            <Button variant="contained" size="large" onClick={handleHost} sx={{ py: 1.5 }}>
              {t('lobby.createRoom')}
            </Button>
          </Box>
        )}

        {mode === 'join' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Button
              variant="text"
              size="small"
              onClick={() => setMode('home')}
              sx={{ alignSelf: 'flex-start' }}
            >
              {t('common.back')}
            </Button>
            <Typography variant="subtitle1" fontWeight="bold">
              {t('lobby.joinGame')}
            </Typography>
            <TextField
              label={t('lobby.roomCode')}
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              slotProps={{
                htmlInput: {
                  maxLength: 8,
                  style: { letterSpacing: 4, fontFamily: 'monospace', fontSize: '1.2rem' },
                },
              }}
              placeholder="ABCDEF"
              fullWidth
            />
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {t('lobby.numPlayersMustMatch')}
              </Typography>
              <ToggleButtonGroup
                value={joinNumPlayers}
                exclusive
                onChange={(_, v) => v && setJoinNumPlayers(v)}
                size="small"
                fullWidth
              >
                {[2, 3, 4].map((n) => (
                  <ToggleButton key={n} value={n}>
                    {t('lobby.nPlayers', { n })}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {t('lobby.yourPlayerSlot')}
              </Typography>
              <ToggleButtonGroup
                value={playerSlot}
                exclusive
                onChange={(_, v) => v !== null && setPlayerSlot(v)}
                size="small"
                fullWidth
              >
                {Array.from({ length: joinNumPlayers - 1 }, (_, i) => i + 1).map((n) => (
                  <ToggleButton key={n} value={n}>
                    {t('lobby.playerN', { n: n + 1 })}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </Box>
            <Divider />
            <Button
              variant="contained"
              size="large"
              onClick={handleJoin}
              disabled={roomCode.trim().length < 4}
              sx={{ py: 1.5 }}
            >
              {t('lobby.joinRoom')}
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
