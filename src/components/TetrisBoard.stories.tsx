import type { Meta, StoryObj } from '@storybook/react';

import { addGarbageLines, createEmptyBoard, placePiece } from '@/game/board';
import { getPieceShape } from '@/game/pieces';

import { TetrisBoard } from './TetrisBoard';

const meta: Meta<typeof TetrisBoard> = {
  component: TetrisBoard,
  title: 'Game/TetrisBoard',
};
export default meta;
type Story = StoryObj<typeof TetrisBoard>;

export const EmptyBoard: Story = {
  args: {
    board: createEmptyBoard(),
    isMyBoard: true,
    isMyTurn: true,
  },
};

export const WithPiece: Story = {
  args: {
    board: createEmptyBoard(),
    currentPiece: { type: 'T', x: 3, rotation: 0 },
    isMyBoard: true,
    isMyTurn: true,
    showGhost: true,
  },
};

export const WithGarbage: Story = {
  args: {
    board: addGarbageLines(createEmptyBoard(), 3),
    isMyBoard: true,
    isMyTurn: true,
  },
};

export const Filled: Story = {
  args: {
    board: (() => {
      let b = createEmptyBoard();
      b = placePiece(b, getPieceShape('I', 0), 0, 12, 'I');
      b = placePiece(b, getPieceShape('O', 0), 4, 12, 'O');
      b = placePiece(b, getPieceShape('T', 0), 0, 10, 'T');
      b = placePiece(b, getPieceShape('L', 0), 5, 10, 'L');
      return b;
    })(),
    isMyBoard: true,
    isMyTurn: false,
  },
};

export const NotMyTurn: Story = {
  args: {
    board: createEmptyBoard(),
    isMyBoard: true,
    isMyTurn: false,
  },
};

export const OpponentBoard: Story = {
  args: {
    board: createEmptyBoard(),
    isMyBoard: false,
    isMyTurn: false,
    scale: 0.6,
  },
};
