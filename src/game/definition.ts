import type { Game } from 'boardgame.io';
import { INVALID_MOVE } from 'boardgame.io/core';

import {
  addGarbageLines,
  clearLines,
  createEmptyBoard,
  getDropPosition,
  isGameOver,
  isValidPlacement,
  placePiece,
  type BoardState,
} from './board';
import { generateBag, getPieceShape, type TetrominoType } from './pieces';

export type SkillType = 'clairvoyance' | 'shuffle' | 'copy' | 'shield';

export interface AttackEffect {
  type: 'garbage' | 'forceQueue' | 'turnReverse';
  count?: number;
  piece?: TetrominoType;
}

export interface GameState {
  boards: [BoardState, BoardState];
  sharedQueue: TetrominoType[];
  fullBag: TetrominoType[];
  scores: [number, number];
  comboCount: [number, number];
  passUsed: [boolean, boolean];
  skills: [SkillType[], SkillType[]];
  turnCount: number;
  pendingAttacks: [AttackEffect[], AttackEffect[]];
  shield: [boolean, boolean];
  lastPiecePlaced: [TetrominoType | null, TetrominoType | null];
  clairvoyanceActive: [boolean, boolean];
  clairvoyanceTurnsLeft: [number, number];
}

function replenishQueue(G: GameState): void {
  while (G.sharedQueue.length < 3) {
    if (G.fullBag.length === 0) {
      const newBag = generateBag();
      G.fullBag.push(...newBag);
    }
    G.sharedQueue.push(G.fullBag.shift()!);
  }
}

function calcScore(linesCleared: number): number {
  const base = [0, 100, 300, 600, 1200];
  return base[Math.min(linesCleared, 4)];
}

function applyAttackEffects(G: GameState, playerIndex: number): void {
  const attacks = G.pendingAttacks[playerIndex];
  if (attacks.length === 0) return;

  if (G.shield[playerIndex]) {
    G.shield[playerIndex] = false;
    G.pendingAttacks[playerIndex] = [];
    return;
  }

  for (const attack of attacks) {
    if (attack.type === 'garbage' && attack.count) {
      G.boards[playerIndex] = addGarbageLines(G.boards[playerIndex], attack.count);
    }
    if (attack.type === 'forceQueue' && attack.piece) {
      G.sharedQueue.unshift(attack.piece);
      if (G.sharedQueue.length > 3) G.sharedQueue.pop();
    }
  }
  G.pendingAttacks[playerIndex] = [];
}

const ALL_SKILLS: SkillType[] = ['clairvoyance', 'shuffle', 'copy', 'shield'];

export const TetrisBattle: Game<GameState> = {
  name: 'tetris-battle',

  setup: (): GameState => {
    const bag1 = generateBag();
    const bag2 = generateBag();
    const fullBag = [...bag1, ...bag2];
    const sharedQueue = fullBag.splice(0, 3) as TetrominoType[];

    return {
      boards: [createEmptyBoard(), createEmptyBoard()],
      sharedQueue,
      fullBag,
      scores: [0, 0],
      comboCount: [0, 0],
      passUsed: [false, false],
      skills: [[], []],
      turnCount: 0,
      pendingAttacks: [[], []],
      shield: [false, false],
      lastPiecePlaced: [null, null],
      clairvoyanceActive: [false, false],
      clairvoyanceTurnsLeft: [0, 0],
    };
  },

  moves: {
    selectAndPlacePiece: (
      { G, ctx },
      { queueIndex, x, rotation }: { queueIndex: number; x: number; rotation: number }
    ) => {
      if (queueIndex < 0 || queueIndex >= G.sharedQueue.length) return INVALID_MOVE;

      const playerIndex = Number(ctx.currentPlayer);
      const pieceType = G.sharedQueue[queueIndex];
      const shape = getPieceShape(pieceType, rotation);

      if (
        !isValidPlacement(G.boards[playerIndex], shape, x, 0) &&
        !isValidPlacement(G.boards[playerIndex], shape, x, -1)
      ) {
        // Try to find a valid y
        const dropY = getDropPosition(G.boards[playerIndex], shape, x);
        if (!isValidPlacement(G.boards[playerIndex], shape, x, dropY)) {
          return INVALID_MOVE;
        }
      }

      const dropY = getDropPosition(G.boards[playerIndex], shape, x);
      G.boards[playerIndex] = placePiece(G.boards[playerIndex], shape, x, dropY, pieceType);
      G.lastPiecePlaced[playerIndex] = pieceType;

      // Remove from queue and replenish
      G.sharedQueue.splice(queueIndex, 1);
      replenishQueue(G);

      // Clear lines and apply scoring
      const { newBoard, linesCleared } = clearLines(G.boards[playerIndex]);
      G.boards[playerIndex] = newBoard;

      if (linesCleared > 0) {
        let points = calcScore(linesCleared);

        // Combo bonus
        if (G.comboCount[playerIndex] > 0) {
          points += Math.floor(G.scores[playerIndex] > 0 ? calcScore(linesCleared) * 0.5 : 0);
        }
        G.comboCount[playerIndex]++;

        // Perfect clear bonus
        if (newBoard.every((row) => row.every((cell) => cell === null))) {
          points += 500;
        }

        G.scores[playerIndex] += points;

        // Apply attack effects to opponent
        const opponentIndex = 1 - playerIndex;
        if (linesCleared === 2) {
          G.pendingAttacks[opponentIndex].push({ type: 'forceQueue', piece: 'Z' });
        } else if (linesCleared === 3) {
          G.pendingAttacks[opponentIndex].push({ type: 'garbage', count: 1 });
        } else if (linesCleared >= 4) {
          G.pendingAttacks[opponentIndex].push({ type: 'garbage', count: 2 });
          // Turn reverse: add effect but handled in endIf/turn logic
        }
      } else {
        G.comboCount[playerIndex] = 0;
      }
    },

    useSkill: ({ G, ctx }, { skillIndex }: { skillIndex: number }) => {
      const playerIndex = Number(ctx.currentPlayer);
      if (skillIndex < 0 || skillIndex >= G.skills[playerIndex].length) return INVALID_MOVE;

      const skill = G.skills[playerIndex][skillIndex];
      G.skills[playerIndex].splice(skillIndex, 1);

      const opponentIndex = 1 - playerIndex;

      switch (skill) {
        case 'clairvoyance':
          G.clairvoyanceActive[playerIndex] = true;
          G.clairvoyanceTurnsLeft[playerIndex] = 3;
          break;
        case 'shuffle':
          // Shuffle is done with ctx.random in a proper boardgame.io way
          // For simplicity, rotate the queue
          G.sharedQueue = [G.sharedQueue[2], G.sharedQueue[0], G.sharedQueue[1]];
          break;
        case 'copy':
          if (G.lastPiecePlaced[opponentIndex]) {
            const extraPiece = G.lastPiecePlaced[opponentIndex]!;
            G.sharedQueue.unshift(extraPiece);
            if (G.sharedQueue.length > 3) G.sharedQueue.pop();
          }
          break;
        case 'shield':
          G.shield[playerIndex] = true;
          break;
      }
    },

    passMove: ({ G, ctx }) => {
      const playerIndex = Number(ctx.currentPlayer);
      if (G.passUsed[playerIndex]) return INVALID_MOVE;
      G.passUsed[playerIndex] = true;
    },

    discardPiece: ({ G, ctx }, { queueIndex }: { queueIndex: number }) => {
      if (queueIndex < 0 || queueIndex >= G.sharedQueue.length) return INVALID_MOVE;

      const playerIndex = Number(ctx.currentPlayer);
      const opponentIndex = 1 - playerIndex;
      const discarded = G.sharedQueue.splice(queueIndex, 1)[0];

      // Add discarded piece to opponent's queue
      G.pendingAttacks[opponentIndex].push({ type: 'forceQueue', piece: discarded });

      replenishQueue(G);
    },

    autoPlace: ({ G, ctx }) => {
      // Timeout penalty: place first queue piece at random position
      const playerIndex = Number(ctx.currentPlayer);
      if (G.sharedQueue.length === 0) return INVALID_MOVE;

      const pieceType = G.sharedQueue[0];
      // Try each column to find valid placement
      for (let x = 0; x < 8; x++) {
        const shape = getPieceShape(pieceType, 0);
        if (isValidPlacement(G.boards[playerIndex], shape, x, 0)) {
          const dropY = getDropPosition(G.boards[playerIndex], shape, x);
          G.boards[playerIndex] = placePiece(G.boards[playerIndex], shape, x, dropY, pieceType);
          G.lastPiecePlaced[playerIndex] = pieceType;
          G.sharedQueue.splice(0, 1);
          replenishQueue(G);

          const { newBoard, linesCleared } = clearLines(G.boards[playerIndex]);
          G.boards[playerIndex] = newBoard;
          if (linesCleared === 0) G.comboCount[playerIndex] = 0;
          return;
        }
      }
    },
  },

  turn: {
    onBegin: ({ G, ctx }) => {
      const playerIndex = Number(ctx.currentPlayer);
      applyAttackEffects(G, playerIndex);

      // Decrement clairvoyance
      if (G.clairvoyanceTurnsLeft[playerIndex] > 0) {
        G.clairvoyanceTurnsLeft[playerIndex]--;
        if (G.clairvoyanceTurnsLeft[playerIndex] === 0) {
          G.clairvoyanceActive[playerIndex] = false;
        }
      }

      G.turnCount++;
    },

    onEnd: ({ G, ctx }) => {
      const playerIndex = Number(ctx.currentPlayer);
      // Grant skill card every 5 turns
      if (G.turnCount % 5 === 0 && G.skills[playerIndex].length < 2) {
        const skill = ALL_SKILLS[Math.floor(Math.random() * ALL_SKILLS.length)];
        if (!G.skills[playerIndex].includes(skill)) {
          G.skills[playerIndex].push(skill);
        }
      }
    },
  },

  endIf: ({ G }) => {
    if (isGameOver(G.boards[0])) {
      return { winner: '1' };
    }
    if (isGameOver(G.boards[1])) {
      return { winner: '0' };
    }
  },
};
