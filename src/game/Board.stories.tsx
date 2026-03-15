import type { Meta, StoryObj } from '@storybook/react';
import type { BoardProps } from 'boardgame.io/react';

import { Board } from './Board';
import type { TicTacToeState } from './Game';

const meta = {
  title: 'Game/Board',
  component: Board,
  tags: ['autodocs'],
} satisfies Meta<typeof Board>;

export default meta;
type Story = StoryObj<typeof meta>;

function makeProps(
  cells: (string | null)[],
  currentPlayer: string,
  gameover?: unknown
): BoardProps<TicTacToeState> {
  return {
    G: { cells },
    ctx: {
      numPlayers: 2,
      playOrder: ['0', '1'],
      playOrderPos: 0,
      currentPlayer,
      activePlayers: null,
      phase: '',
      turn: 1,
      gameover,
    },
    moves: {
      clickCell: () => {},
    },
    events: {} as BoardProps<TicTacToeState>['events'],
    reset: () => {},
    undo: () => {},
    redo: () => {},
    log: [],
    matchID: 'test-match',
    playerID: '0',
    isActive: true,
    isMultiplayer: false,
    isConnected: true,
    credentials: undefined,
    plugins: {} as BoardProps<TicTacToeState>['plugins'],
    _undo: [],
    _redo: [],
    _stateID: 0,
    matchData: undefined,
    sendChatMessage: () => {},
    chatMessages: [],
    deltalog: [],
  } as unknown as BoardProps<TicTacToeState>;
}

export const InProgress: Story = {
  args: makeProps(Array(9).fill(null), '0'),
};

export const PlayerXTurn: Story = {
  args: makeProps(Array(9).fill(null), '0'),
};

export const PlayerOTurn: Story = {
  args: makeProps(['0', null, null, null, '0', null, null, null, null], '1'),
};

export const XWins: Story = {
  args: makeProps(['0', '0', '0', '1', '1', null, null, null, null], '0', { winner: '0' }),
};

export const Draw: Story = {
  args: makeProps(['0', '1', '0', '0', '1', '0', '1', '0', '1'], '0', { draw: true }),
};
