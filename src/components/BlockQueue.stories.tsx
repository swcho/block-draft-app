import type { Meta, StoryObj } from '@storybook/react';

import { BlockQueue } from './BlockQueue';

const meta: Meta<typeof BlockQueue> = {
  component: BlockQueue,
  title: 'Game/BlockQueue',
};
export default meta;
type Story = StoryObj<typeof BlockQueue>;

export const Default: Story = {
  args: { queue: ['I', 'T', 'Z'], selectedIndex: null, isMyTurn: true, onSelect: () => {} },
};

export const WithSelection: Story = {
  args: { queue: ['I', 'T', 'Z'], selectedIndex: 0, isMyTurn: true, onSelect: () => {} },
};

export const NotMyTurn: Story = {
  args: { queue: ['I', 'T', 'Z'], selectedIndex: null, isMyTurn: false, onSelect: () => {} },
};
