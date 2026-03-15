import { P2P } from '@boardgame.io/p2p';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  Paper,
  Tooltip,
  Typography,
} from '@mui/material';
import { Client } from 'boardgame.io/client';
import type { BoardProps } from 'boardgame.io/react';
import { useAtomValue } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { Board } from '@/game/Board';
import { TicTacToe, type TicTacToeState } from '@/game/Game';
import { playerNameAtom } from '@/store/atoms';

import type { RoomRouteState } from './Lobby';

type GameClient = ReturnType<typeof Client<TicTacToeState>>;
type ClientState = Parameters<Parameters<GameClient['subscribe']>[0]>[0];

export function GameRoom() {
  const { matchID } = useParams<{ matchID: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const routeState = location.state as RoomRouteState | null;
  const playerName = useAtomValue(playerNameAtom);

  const isHost = routeState?.isHost ?? false;
  const numPlayers = routeState?.numPlayers ?? 2;
  const playerID = isHost ? '0' : String(routeState?.playerSlot ?? 1);

  const [gameState, setGameState] = useState<ClientState>(null);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'error'>(
    'connecting'
  );
  const [errorMsg, setErrorMsg] = useState('');
  const clientRef = useRef<GameClient | null>(null);

  useEffect(() => {
    if (!matchID) return;

    const client = Client<TicTacToeState>({
      game: TicTacToe,
      matchID,
      playerID,
      numPlayers,
      multiplayer: P2P({
        isHost,
        onError: (err) => {
          console.error('P2P error:', err);
          setConnectionStatus('error');
          setErrorMsg(err.message ?? String(err));
        },
      }),
      debug: false,
    });

    clientRef.current = client;

    const unsub = client.subscribe((s) => {
      setGameState(s);
      if (s?.isConnected) setConnectionStatus('connected');
    });

    client.start();

    return () => {
      unsub();
      client.stop();
    };
  }, [matchID, playerID, isHost, numPlayers]);

  if (connectionStatus === 'error') {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="error">
          {t('room.connectionError')}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {errorMsg}
        </Typography>
        <Button variant="outlined" onClick={() => navigate('/')} sx={{ mt: 2 }}>
          {t('room.backToLobby')}
        </Button>
      </Box>
    );
  }

  if (!gameState?.isConnected) {
    return (
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
        }}
      >
        <CircularProgress />
        <Typography color="text.secondary">
          {isHost ? t('room.waitingForPlayers') : t('room.connectingToHost')}
        </Typography>
        <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
          {isHost && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              {t('room.shareRoomCode')}
            </Typography>
          )}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
            <Typography
              variant="h5"
              sx={{ fontFamily: 'monospace', letterSpacing: 4, fontWeight: 'bold' }}
            >
              {matchID}
            </Typography>
            {isHost && (
              <Tooltip title={t('room.copyInviteLink')}>
                <IconButton
                  size="small"
                  onClick={() => navigator.clipboard.writeText(window.location.href)}
                >
                  <ContentCopyIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        </Paper>
        <Button variant="outlined" onClick={() => navigate('/')} sx={{ mt: 1 }}>
          {t('room.leaveRoom')}
        </Button>
      </Box>
    );
  }

  const boardProps: BoardProps<TicTacToeState> = {
    G: gameState.G,
    ctx: gameState.ctx,
    moves: {
      clickCell: (id: number) => clientRef.current?.moves.clickCell(id),
    },
    events: {} as BoardProps<TicTacToeState>['events'],
    reset: () => {},
    undo: () => {},
    redo: () => {},
    log: [],
    matchID: matchID!,
    playerID,
    isActive: gameState.isActive,
    isMultiplayer: true,
    isConnected: true,
    credentials: undefined,
    plugins: {} as BoardProps<TicTacToeState>['plugins'],
    _undo: [],
    _redo: [],
    _stateID: gameState._stateID,
    matchData: undefined,
    sendChatMessage: () => {},
    chatMessages: [],
    deltalog: [],
  };

  return (
    <Box sx={{ p: 2, textAlign: 'center' }}>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 1 }}
        dangerouslySetInnerHTML={{
          __html: t('room.roomInfo', {
            matchID,
            playerName: playerName || t('room.playerN', { n: Number(playerID) + 1 }),
          }),
        }}
      />
      <Board {...boardProps} />
      <Button variant="outlined" onClick={() => navigate('/')} sx={{ mt: 2 }}>
        {t('room.leaveRoom')}
      </Button>
    </Box>
  );
}
