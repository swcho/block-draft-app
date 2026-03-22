import { atom } from 'jotai';

export const selectedQueueIndexAtom = atom<number | null>(null);
export const cursorXAtom = atom<number>(3);
export const currentRotationAtom = atom<number>(0);
