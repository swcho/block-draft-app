import type { Meta, StoryObj } from '@storybook/react';

import { TurnTimer } from './TurnTimer';

const meta: Meta<typeof TurnTimer> = {
  component: TurnTimer,
  title: 'Game/TurnTimer',
};
export default meta;
type Story = StoryObj<typeof TurnTimer>;

export const MyTurn: Story = {
  args: { isMyTurn: true, totalSeconds: 30, onTimeout: () => {} },
};

export const NotMyTurn: Story = {
  args: { isMyTurn: false, totalSeconds: 30, onTimeout: () => {} },
};
