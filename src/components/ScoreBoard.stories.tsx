import type { Meta, StoryObj } from '@storybook/react';

import { ScoreBoard } from './ScoreBoard';

const meta: Meta<typeof ScoreBoard> = {
  component: ScoreBoard,
  title: 'Game/ScoreBoard',
};
export default meta;
type Story = StoryObj<typeof ScoreBoard>;

export const ActivePlayer: Story = {
  args: {
    playerName: 'Alice',
    score: 1200,
    comboCount: 3,
    hasShield: true,
    skillCount: 2,
    isCurrentPlayer: true,
    playerIndex: 0,
  },
};

export const WaitingPlayer: Story = {
  args: {
    playerName: 'Bob',
    score: 800,
    comboCount: 0,
    hasShield: false,
    skillCount: 0,
    isCurrentPlayer: false,
    playerIndex: 1,
  },
};
