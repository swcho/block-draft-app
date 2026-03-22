import { atomWithStorage } from 'jotai/utils';

export const player1NameAtom = atomWithStorage<string>('player1Name', 'Player 1');
export const player2NameAtom = atomWithStorage<string>('player2Name', 'Player 2');
