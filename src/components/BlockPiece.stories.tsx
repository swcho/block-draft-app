import type { Meta, StoryObj } from '@storybook/react';

import { BlockPiece } from './BlockPiece';

const meta: Meta<typeof BlockPiece> = {
  component: BlockPiece,
  title: 'Game/BlockPiece',
};
export default meta;
type Story = StoryObj<typeof BlockPiece>;

export const IPiece: Story = { args: { type: 'I', cellSize: 24 } };
export const OPiece: Story = { args: { type: 'O', cellSize: 24 } };
export const TPiece: Story = { args: { type: 'T', cellSize: 24 } };
export const SPiece: Story = { args: { type: 'S', cellSize: 24 } };
export const ZPiece: Story = { args: { type: 'Z', cellSize: 24 } };
export const JPiece: Story = { args: { type: 'J', cellSize: 24 } };
export const LPiece: Story = { args: { type: 'L', cellSize: 24 } };
export const Rotated: Story = { args: { type: 'T', rotation: 1, cellSize: 24 } };
