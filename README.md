# template-app

A GitHub template project for building multiplayer web games.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite)
![MUI](https://img.shields.io/badge/MUI-7-blue?logo=mui)
![boardgame.io](https://img.shields.io/badge/boardgame.io-0.50-orange)
![Storybook](https://img.shields.io/badge/Storybook-10-ff4785?logo=storybook)

## Tech Stack

- **Build**: Vite + React + TypeScript
- **UI**: MUI (Material UI v7)
- **Lint/Format**: ESLint 9 (flat config), Prettier
- **Component Development**: Storybook v10
- **Multiplayer**: boardgame.io (Local/P2P mode)
- **Avatar**: boring-avatars
- **State Management**: Jotai + localStorage persistence (atomWithStorage)
- **Deploy**: gh-pages → GitHub Pages

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start Storybook
npm run storybook
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run lint` | Lint source files |
| `npm run format` | Format source files with Prettier |
| `npm run preview` | Preview production build |
| `npm run storybook` | Start Storybook dev server |
| `npm run build-storybook` | Build Storybook for deployment |
| `npm run deploy` | Deploy to GitHub Pages |

## Project Structure

```
src/
  components/     # Shared UI components
  game/           # boardgame.io game logic and board
  store/          # Jotai atoms (with localStorage persistence)
  theme/          # MUI theme configuration
  App.tsx         # Main application component
  main.tsx        # Entry point
```

## Deployment

The project deploys to GitHub Pages automatically on push to `main`:
- App: deployed to root
- Storybook: deployed to `/storybook`
