import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';
import type { BoardProps } from 'boardgame.io/react';
import { useAtom } from 'jotai';
import { useCallback, useEffect } from 'react';

import { GameLayout } from '@/components/GameLayout';
import { BOARD_WIDTH, isValidPlacement } from '@/game/board';
import { getPieceShape } from '@/game/pieces';
import { currentRotationAtom, cursorXAtom, selectedQueueIndexAtom } from '@/store/gameStore';

import type { GameState } from './definition';

export function GameBoard({ G, ctx, moves, playerID }: BoardProps<GameState>) {
  const myIndex = Number(playerID ?? '0');
  const isMyTurn = ctx.currentPlayer === (playerID ?? '0');

  const [selectedQueueIndex, setSelectedQueueIndex] = useAtom(selectedQueueIndexAtom);
  const [cursorX, setCursorX] = useAtom(cursorXAtom);
  const [currentRotation, setCurrentRotation] = useAtom(currentRotationAtom);

  // Reset cursor when turn changes
  useEffect(() => {
    if (isMyTurn) {
      setCursorX(3);
      setCurrentRotation(0);
      setSelectedQueueIndex(null);
    }
  }, [isMyTurn, setCursorX, setCurrentRotation, setSelectedQueueIndex]);

  const currentPiece =
    selectedQueueIndex !== null && G.sharedQueue[selectedQueueIndex]
      ? {
          type: G.sharedQueue[selectedQueueIndex],
          x: cursorX,
          rotation: currentRotation,
        }
      : undefined;

  const handlePlace = useCallback(() => {
    if (!isMyTurn || selectedQueueIndex === null) return;
    const pieceType = G.sharedQueue[selectedQueueIndex];
    if (!pieceType) return;

    const shape = getPieceShape(pieceType, currentRotation);
    // Clamp x to valid range
    let x = cursorX;
    for (let dx = 0; dx <= BOARD_WIDTH; dx++) {
      if (
        isValidPlacement(G.boards[myIndex], shape, x, 0) ||
        isValidPlacement(G.boards[myIndex], shape, x, -1)
      )
        break;
      // Try adjacent columns
      if (
        cursorX - dx >= 0 &&
        (isValidPlacement(G.boards[myIndex], shape, cursorX - dx, 0) ||
          isValidPlacement(G.boards[myIndex], shape, cursorX - dx, -1))
      ) {
        x = cursorX - dx;
        break;
      }
      if (
        cursorX + dx < BOARD_WIDTH &&
        (isValidPlacement(G.boards[myIndex], shape, cursorX + dx, 0) ||
          isValidPlacement(G.boards[myIndex], shape, cursorX + dx, -1))
      ) {
        x = cursorX + dx;
        break;
      }
    }

    moves.selectAndPlacePiece({ queueIndex: selectedQueueIndex, x, rotation: currentRotation });
    setSelectedQueueIndex(null);
    setCurrentRotation(0);
  }, [
    isMyTurn,
    selectedQueueIndex,
    G.sharedQueue,
    G.boards,
    myIndex,
    currentRotation,
    cursorX,
    moves,
    setSelectedQueueIndex,
    setCurrentRotation,
  ]);

  const handleColumnClick = useCallback(
    (col: number) => {
      if (!isMyTurn || selectedQueueIndex === null) return;
      setCursorX(col);
      // Place immediately on click
      const pieceType = G.sharedQueue[selectedQueueIndex];
      if (!pieceType) return;
      const shape = getPieceShape(pieceType, currentRotation);
      if (
        isValidPlacement(G.boards[myIndex], shape, col, 0) ||
        isValidPlacement(G.boards[myIndex], shape, col, -1)
      ) {
        moves.selectAndPlacePiece({
          queueIndex: selectedQueueIndex,
          x: col,
          rotation: currentRotation,
        });
        setSelectedQueueIndex(null);
        setCurrentRotation(0);
      }
    },
    [
      isMyTurn,
      selectedQueueIndex,
      G.sharedQueue,
      G.boards,
      myIndex,
      currentRotation,
      moves,
      setCursorX,
      setSelectedQueueIndex,
      setCurrentRotation,
    ]
  );

  const handleTimeout = useCallback(() => {
    if (!isMyTurn) return;
    moves.autoPlace();
    setSelectedQueueIndex(null);
    setCurrentRotation(0);
  }, [isMyTurn, moves, setSelectedQueueIndex, setCurrentRotation]);

  const handleUseSkill = useCallback(
    (index: number) => {
      if (!isMyTurn) return;
      moves.useSkill({ skillIndex: index });
    },
    [isMyTurn, moves]
  );

  const handlePass = useCallback(() => {
    if (!isMyTurn) return;
    moves.passMove();
  }, [isMyTurn, moves]);

  const handleDiscard = useCallback(() => {
    if (!isMyTurn || selectedQueueIndex === null) return;
    moves.discardPiece({ queueIndex: selectedQueueIndex });
    setSelectedQueueIndex(null);
  }, [isMyTurn, selectedQueueIndex, moves, setSelectedQueueIndex]);

  // Keyboard controls
  useEffect(() => {
    if (!isMyTurn) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case '1':
          setSelectedQueueIndex(0);
          break;
        case '2':
          setSelectedQueueIndex(1);
          break;
        case '3':
          setSelectedQueueIndex(2);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          setCursorX((x) => Math.max(0, x - 1));
          break;
        case 'ArrowRight':
          e.preventDefault();
          setCursorX((x) => Math.min(BOARD_WIDTH - 1, x + 1));
          break;
        case 'ArrowUp':
        case 'z':
          e.preventDefault();
          setCurrentRotation((r) => (r + 3) % 4);
          break;
        case 'x':
          e.preventDefault();
          setCurrentRotation((r) => (r + 1) % 4);
          break;
        case ' ':
        case 'ArrowDown':
          e.preventDefault();
          handlePlace();
          break;
        case 'p':
        case 'P':
          handlePass();
          break;
        case 'd':
        case 'D':
          handleDiscard();
          break;
        case 'q':
        case 'Q':
          handleUseSkill(0);
          break;
        case 'w':
        case 'W':
          handleUseSkill(1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isMyTurn,
    setCursorX,
    setCurrentRotation,
    setSelectedQueueIndex,
    handlePlace,
    handlePass,
    handleDiscard,
    handleUseSkill,
  ]);

  const isGameOver = !!ctx.gameover;
  const winner = ctx.gameover?.winner;
  const iWon = winner === (playerID ?? '0');

  return (
    <>
      <GameLayout
        G={G}
        myIndex={myIndex}
        isMyTurn={isMyTurn}
        currentPiece={currentPiece}
        selectedQueueIndex={selectedQueueIndex}
        onSelectQueue={setSelectedQueueIndex}
        onColumnClick={handleColumnClick}
        onUseSkill={handleUseSkill}
        onPass={handlePass}
        onDiscard={handleDiscard}
        onTimeout={handleTimeout}
      />

      <Dialog open={isGameOver}>
        <DialogTitle>{iWon ? 'YOU WIN!' : 'GAME OVER'}</DialogTitle>
        <DialogContent>
          <Typography>
            {iWon
              ? `Congratulations! Final score: ${G.scores[myIndex].toLocaleString()}`
              : `Better luck next time. Final score: ${G.scores[myIndex].toLocaleString()}`}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => window.location.reload()} variant="contained">
            Play Again
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
