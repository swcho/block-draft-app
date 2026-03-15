import type { Meta, StoryObj } from '@storybook/react';

import { PlayerAvatar } from './PlayerAvatar';

const meta = {
  title: 'Components/PlayerAvatar',
  component: PlayerAvatar,
  tags: ['autodocs'],
  argTypes: {
    name: { control: 'text' },
    size: { control: { type: 'number', min: 16, max: 200 } },
  },
} satisfies Meta<typeof PlayerAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: '홍길동',
    size: 40,
  },
};

export const LargeSize: Story = {
  args: {
    name: '홍길동',
    size: 80,
  },
};

export const EmptyName: Story = {
  args: {
    name: '',
    size: 40,
  },
};

export const Playground: Story = {
  args: {
    name: '홍길동',
    size: 40,
  },
};
