import { atomWithStorage } from 'jotai/utils';

export const playerNameAtom = atomWithStorage<string>('playerName', '');
export const roomIdAtom = atomWithStorage<string>('roomId', '');

export type Language = 'en' | 'ko';
export const languageAtom = atomWithStorage<Language>('language', 'en');
