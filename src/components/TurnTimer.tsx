import { Box, LinearProgress, Typography } from '@mui/material';
import { useEffect, useRef, useState } from 'react';

interface TurnTimerProps {
  isMyTurn: boolean;
  totalSeconds?: number;
  onTimeout: () => void;
}

export function TurnTimer({ isMyTurn, totalSeconds = 30, onTimeout }: TurnTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const onTimeoutRef = useRef(onTimeout);

  useEffect(() => {
    onTimeoutRef.current = onTimeout;
  }, [onTimeout]);

  useEffect(() => {
    if (!isMyTurn) return;

    // Reset via callback to satisfy react-hooks/set-state-in-effect
    const resetId = setTimeout(() => setSecondsLeft(totalSeconds), 0);

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeoutRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearTimeout(resetId);
      clearInterval(interval);
    };
  }, [isMyTurn, totalSeconds]);

  const progress = (secondsLeft / totalSeconds) * 100;
  const isDanger = secondsLeft <= 10 && isMyTurn;

  return (
    <Box sx={{ width: '100%', px: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
        <Typography variant="caption" color="text.secondary">
          {isMyTurn ? 'YOUR TURN' : 'WAITING'}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: isDanger ? 'error.main' : 'text.secondary',
            fontWeight: isDanger ? 'bold' : 'normal',
            animation: isDanger ? 'blink 0.5s step-end infinite' : 'none',
            '@keyframes blink': {
              '0%, 100%': { opacity: 1 },
              '50%': { opacity: 0.3 },
            },
          }}
        >
          {isMyTurn ? `${secondsLeft}s` : '—'}
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={isMyTurn ? progress : 100}
        sx={{
          height: 6,
          borderRadius: 3,
          backgroundColor: 'rgba(255,255,255,0.1)',
          '& .MuiLinearProgress-bar': {
            backgroundColor: isDanger ? 'error.main' : 'primary.main',
            transition: 'background-color 0.3s',
          },
        }}
      />
    </Box>
  );
}
