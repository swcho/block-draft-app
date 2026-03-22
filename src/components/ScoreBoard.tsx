import { Box, Chip, Typography } from '@mui/material';
import Avatar from 'boring-avatars';

interface ScoreBoardProps {
  playerName: string;
  score: number;
  comboCount: number;
  hasShield: boolean;
  skillCount: number;
  isCurrentPlayer: boolean;
  playerIndex: number;
}

export function ScoreBoard({
  playerName,
  score,
  comboCount,
  hasShield,
  skillCount,
  isCurrentPlayer,
  playerIndex,
}: ScoreBoardProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        p: 1,
        borderRadius: 2,
        border: '1px solid',
        borderColor: isCurrentPlayer ? 'primary.main' : 'rgba(255,255,255,0.1)',
        backgroundColor: isCurrentPlayer ? 'rgba(99,102,241,0.1)' : 'transparent',
        transition: 'all 0.3s',
        minWidth: 200,
      }}
    >
      <Avatar name={playerName || `Player ${playerIndex + 1}`} size={32} variant="beam" />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          variant="body2"
          fontWeight="bold"
          noWrap
          sx={{ color: isCurrentPlayer ? 'primary.light' : 'text.primary' }}
        >
          {playerName || `Player ${playerIndex + 1}`}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {score.toLocaleString()} pts
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5 }}>
        {comboCount > 1 && (
          <Chip
            label={`x${comboCount} COMBO`}
            size="small"
            color="warning"
            sx={{ height: 18, fontSize: '0.6rem' }}
          />
        )}
        {hasShield && (
          <Chip
            label="SHIELD"
            size="small"
            color="secondary"
            sx={{ height: 18, fontSize: '0.6rem' }}
          />
        )}
        {skillCount > 0 && (
          <Chip
            label={`${skillCount} SKILL`}
            size="small"
            color="info"
            sx={{ height: 18, fontSize: '0.6rem' }}
          />
        )}
      </Box>
    </Box>
  );
}
