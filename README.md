# Block Draft

턴제 대전 테트리스 배틀 게임. 두 플레이어가 **공유 블록 큐**에서 교대로 블록을 선택해 각자의 보드에 배치하는 전략적 퍼즐 배틀.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite)
![MUI](https://img.shields.io/badge/MUI-7-blue?logo=mui)
![boardgame.io](https://img.shields.io/badge/boardgame.io-0.50-orange)
![Storybook](https://img.shields.io/badge/Storybook-10-ff4785?logo=storybook)

## 게임 규칙

- **보드**: 8열 × 16행, 각 플레이어 독립 보드
- **공유 큐**: 항상 3개 블록 공개. 내 턴에 1개 선택해 배치
- **턴 제한**: 30초. 초과 시 첫 번째 블록 자동 배치 (패널티)
- **블록**: 표준 7종 테트로미노 (I, O, T, S, Z, J, L)

### 줄 클리어 공격

| 클리어 | 점수 | 상대 효과 |
|--------|------|-----------|
| 1줄 | 100 | 없음 |
| 2줄 | 300 | 상대 큐에 Z블록 강제 삽입 |
| 3줄 | 600 | 쓰레기 줄 1개 |
| 4줄 (테트리스) | 1200 | 쓰레기 줄 2개 |

콤보 보너스: 연속 클리어 시 직전 점수 × 0.5 추가. 퍼펙트 클리어 시 +500점.

### 스킬 카드

매 5턴마다 1장 획득 (최대 2장 보유):

| 카드 | 효과 |
|------|------|
| 투시 | 상대 보드의 다음 예상 배치 위치 3턴간 표시 |
| 뒤섞기 | 공유 큐 순서 재배치 |
| 복사 | 상대 마지막 블록을 즉시 추가 배치 |
| 방어막 | 다음 1회 공격 무효화 |

### 특수 행동

- **패스** `P`: 블록 배치 없이 스킵 (게임당 1회)
- **버리기** `D`: 선택 블록을 상대 큐에 넘김
- **KO 승리**: 상대 보드가 상단(16행)을 초과하면 즉시 승리

## 키보드 조작

| 키 | 동작 |
|----|------|
| `1` / `2` / `3` | 큐 블록 선택 |
| `←` / `→` | 커서 이동 |
| `↑` / `Z` | 반시계 회전 |
| `X` | 시계 회전 |
| `Space` / `↓` | 배치 확정 |
| `P` | 패스 |
| `D` | 버리기 |
| `Q` / `W` | 스킬 카드 1/2 사용 |

## Tech Stack

- **Build**: Vite + React + TypeScript
- **UI**: MUI v7 (다크 테마)
- **Game Logic**: boardgame.io (Local 2-player mode)
- **State**: Jotai + localStorage (atomWithStorage)
- **Component Dev**: Storybook v10
- **Avatar**: boring-avatars
- **Deploy**: gh-pages → GitHub Pages

## Getting Started

```bash
npm install

# 개발 서버 (두 플레이어가 한 화면을 분할해서 플레이)
npm run dev

# 컴포넌트 개발
npm run storybook
```

## Scripts

| 커맨드 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 시작 |
| `npm run build` | 프로덕션 빌드 |
| `npm run lint` | 린트 검사 |
| `npm run format` | Prettier 포맷 |
| `npm run storybook` | Storybook 시작 |
| `npm run deploy` | GitHub Pages 배포 |

## Project Structure

```
src/
  components/
    TetrisBoard.tsx       # 8×16 테트리스 보드 (고스트 피스)
    BlockQueue.tsx        # 공유 큐 선택 UI
    BlockPiece.tsx        # 블록 미리보기
    TurnTimer.tsx         # 30초 카운트다운
    SkillCard.tsx         # 스킬 카드 UI
    ScoreBoard.tsx        # 점수 및 상태
    GameLayout.tsx        # 전체 게임 레이아웃
  game/
    pieces.ts             # 테트로미노 정의, 회전, 색상
    board.ts              # 보드 조작 순수 함수
    definition.ts         # boardgame.io 게임 정의 (GameState, moves)
    GameBoard.tsx         # boardgame.io BoardProps 연결
  store/
    playerStore.ts        # 플레이어 이름 (localStorage)
    gameStore.ts          # UI 상태 (커서, 선택 블록, 회전)
  theme/
    theme.ts              # MUI 다크 테마
  App.tsx                 # 로비 + 로컬 2인 게임 화면
```
