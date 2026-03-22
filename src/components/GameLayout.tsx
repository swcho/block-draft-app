import { Box, Button, Divider, Typography } from '@mui/material';
import { useAtomValue } from 'jotai';

import type { GameState, SkillType } from '@/game/definition';
import { player1NameAtom, player2NameAtom } from '@/store/playerStore';

import { BlockQueue } from './BlockQueue';
import { ScoreBoard } from './ScoreBoard';
import { SkillHand } from './SkillCard';
import { TetrisBoard, type CurrentPiece } from './TetrisBoard';
import { TurnTimer } from './TurnTimer';

interface GameLayoutProps {
  G: GameState;
  myIndex: number;
  isMyTurn: boolean;
  currentPiece: CurrentPiece | undefined;
  selectedQueueIndex: number | null;
  onSelectQueue: (index: number) => void;
  onColumnClick: (col: number) => void;
  onUseSkill: (index: number) => void;
  onPass: () => void;
  onDiscard: () => void;
  onTimeout: () => void;
}

export function GameLayout({
  G,
  myIndex,
  isMyTurn,
  currentPiece,
  selectedQueueIndex,
  onSelectQueue,
  onColumnClick,
  onUseSkill,
  onPass,
  onDiscard,
  onTimeout,
}: GameLayoutProps) {
  const player1Name = useAtomValue(player1NameAtom);
  const player2Name = useAtomValue(player2NameAtom);
  const playerNames = [player1Name, player2Name];

  const opponentIndex = 1 - myIndex;

  return (
    <Box
      sx={{
        p: { xs: 1, sm: 2 },
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Opponent info bar */}
      <Box sx={{ mb: 1 }}>
        <ScoreBoard
          playerName={playerNames[opponentIndex]}
          score={G.scores[opponentIndex]}
          comboCount={G.comboCount[opponentIndex]}
          hasShield={G.shield[opponentIndex]}
          skillCount={G.skills[opponentIndex].length}
          isCurrentPlayer={!isMyTurn}
          playerIndex={opponentIndex}
        />
      </Box>

      {/* Main game area */}
      <Box sx={{ flex: 1, display: 'flex', gap: 2, alignItems: 'flex-start', overflow: 'hidden' }}>
        {/* Opponent board (left, smaller) */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
          <Typography variant="caption" color="text.secondary">
            OPPONENT
          </Typography>
          <TetrisBoard
            board={G.boards[opponentIndex]}
            isMyBoard={false}
            isMyTurn={false}
            scale={0.6}
          />
        </Box>

        {/* Center: Queue + Timer + Controls */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 1.5,
            minWidth: 120,
          }}
        >
          <TurnTimer isMyTurn={isMyTurn} totalSeconds={30} onTimeout={onTimeout} />

          <Divider flexItem />

          <BlockQueue
            queue={G.sharedQueue}
            selectedIndex={selectedQueueIndex}
            isMyTurn={isMyTurn}
            onSelect={onSelectQueue}
          />

          <Divider flexItem />

          {/* Skill cards */}
          <SkillHand
            skills={G.skills[myIndex] as SkillType[]}
            isMyTurn={isMyTurn}
            onUseSkill={onUseSkill}
          />

          {/* Action buttons */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, width: '100%' }}>
            <Button
              variant="outlined"
              size="small"
              disabled={!isMyTurn || G.passUsed[myIndex]}
              onClick={onPass}
              sx={{ fontSize: '0.65rem' }}
            >
              PASS [P]
            </Button>
            <Button
              variant="outlined"
              size="small"
              disabled={!isMyTurn || selectedQueueIndex === null}
              onClick={onDiscard}
              color="warning"
              sx={{ fontSize: '0.65rem' }}
            >
              DISCARD [D]
            </Button>
          </Box>

          <Typography
            variant="caption"
            color="text.disabled"
            sx={{ textAlign: 'center', fontSize: '0.55rem' }}
          >
            ←→ move · ↑ rotate · Space place
          </Typography>
        </Box>

        {/* My board (right, full size) */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
          <Typography variant="caption" color={isMyTurn ? 'primary.light' : 'text.secondary'}>
            YOUR BOARD
          </Typography>
          <TetrisBoard
            board={G.boards[myIndex]}
            currentPiece={currentPiece}
            isMyBoard={true}
            isMyTurn={isMyTurn}
            onColumnClick={onColumnClick}
            showGhost={true}
            scale={1}
          />
        </Box>
      </Box>

      {/* My info bar */}
      <Box sx={{ mt: 1 }}>
        <ScoreBoard
          playerName={playerNames[myIndex]}
          score={G.scores[myIndex]}
          comboCount={G.comboCount[myIndex]}
          hasShield={G.shield[myIndex]}
          skillCount={G.skills[myIndex].length}
          isCurrentPlayer={isMyTurn}
          playerIndex={myIndex}
        />
      </Box>
    </Box>
  );
}
