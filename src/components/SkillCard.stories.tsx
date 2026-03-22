import type { Meta, StoryObj } from '@storybook/react';

import { SkillCard, SkillHand } from './SkillCard';

const meta: Meta<typeof SkillCard> = {
  component: SkillCard,
  title: 'Game/SkillCard',
};
export default meta;
type Story = StoryObj<typeof SkillCard>;

export const Clairvoyance: Story = {
  args: { skill: 'clairvoyance', index: 0, isMyTurn: true, onUse: () => {} },
};

export const Shield: Story = {
  args: { skill: 'shield', index: 0, isMyTurn: true, onUse: () => {} },
};

export const HandTwoCards: StoryObj<typeof SkillHand> = {
  render: (args) => <SkillHand {...args} />,
  args: { skills: ['clairvoyance', 'shield'], isMyTurn: true, onUseSkill: () => {} },
};
