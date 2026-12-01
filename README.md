<div align="center">

# OHO Game — Classic Board & Puzzle Game Collection

[English](README.md) | [简体中文](README.zh-CN.md)

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**A modern, responsive web collection of 12 classic strategy board games and casual puzzle games.**  
Play locally against friends (PvP) or challenge built-in AI opponents across multiple difficulty levels.

[Live Demo (oho.cn)](https://oho.cn)

![OHO Game Preview](public/oho-cn-preview.jpg)

</div>

---

## ✨ Features

- **12 Games / 15 Playable Modes**: Traditional Asian & Western board games, asymmetric Nordic tafl games, and 4 Match-3 puzzle variations.
- **PvP & PvC Modes**: Local two-player pass-and-play and single-player vs. AI with **Easy**, **Medium**, and **Hard** difficulties.
- **Direct Game URLs**: Every game has its own dedicated route (e.g., `/gomoku`, `/xiangqi`, `/hnefatafl`) with one-click link sharing.
- **Complete Gameplay Controls**: Move undo, restart, interactive rulebook modals, move history, and victory effects.
- **Responsive UI**: Designed for both desktop and mobile viewports with Tailwind CSS.
- **Clean Modular Architecture**: Each game is self-contained under `src/games/<game>/` with decoupled board UI, rules engine, and AI module.

---

## 🎮 Included Games

| Game | Route | Board | Modes | Highlights |
| :--- | :--- | :--- | :--- | :--- |
| **Gomoku** (五子棋) | `/gomoku` | 15×15 | PvP / PvC (3 AI levels) | Classic 5-in-a-row strategy with undo & rulebook |
| **Checkers** (国际跳棋) | `/checkers` | 10×10 | PvP / PvC (3 AI levels) | Diagonal movement, mandatory captures, king promotion |
| **Reversi / Othello** (黑白棋) | `/reversi` | 8×8 | PvP / PvC (3 AI levels) | Piece flipping, valid move hints, score tracking |
| **Connect Four** (四子棋) | `/connectfour` | 8×8 | PvP / PvC (3 AI levels) | Vertical drop mechanics, 4-in-a-row win check |
| **Xiangqi** (中国象棋) | `/xiangqi` | 9×10 | PvP / PvC (3 AI levels) | Traditional Chinese Chess with river, palaces, and check rules |
| **Tic-Tac-Toe** (井字棋) | `/tictactoe` | 3×3 / 5×5 / 7×7 | PvP / PvC (3 AI levels) | Multiple board sizes (3-in-a-row on 3×3, 4-in-a-row on 5×5 & 7×7) |
| **Jungle** (斗兽棋) | `/jungle` | 7×9 | PvP / PvC (3 AI levels) | 8 animal ranks, rivers, traps, and dens |
| **Tiger-Chicken-Bug-Stick** (虎鸡虫棒棋) | `/tigerchicken` | 7×7 | PvP / PvC (3 AI levels) | Rock-paper-scissors food-chain captures & asymmetric diagonals |
| **Straight Chess** (直棋) | `/straight` | 24 points | PvP / PvC (3 AI levels) | Placement, mill formation, flying phase & color selection in PvC |
| **Hnefatafl** (维京板棋) | `/hnefatafl` | 11×11 | PvP / PvC (3 AI levels) | Viking asymmetric game: King & 12 defenders vs. 24 attackers |
| **Tablut** (萨米板棋) | `/tablut` | 9×9 | PvP / PvC (3 AI levels) | Nordic Sámi tafl: King & 8 guards vs. 16 attackers |
| **Match-3** (消消看) | `/match3` | 10×10 | 4 Puzzle Modes | Classic Gems (`/match3-classic`), Stars (`/match3-stars`), Happy Animals (`/match3-happy`), Fruit (`/match3-fruit`) |

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 5](https://vitejs.dev/)
- **Routing**: [React Router v6](https://reactrouter.com/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/) + `clsx` + `tailwind-merge`
- **Code Quality**: ESLint 9 + TypeScript ESLint

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `>= 18.0.0` (Node 20 LTS recommended; see `.nvmrc`)
- **pnpm** `>= 8.0.0` (or `npm` / `yarn`)

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/oho-game.git
cd oho-game

# 2. Install dependencies
pnpm install

# 3. Start the development server (http://localhost:5176)
pnpm dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Start Vite dev server on port `5176` |
| `pnpm build` | Build bundle into `dist/` with Vite |
| `pnpm build:prod` | Production build with `BUILD_MODE=prod` (no sourcemaps) |
| `pnpm preview` | Preview production build locally on port `4173` |
| `pnpm lint` | Run ESLint across the codebase |
| `pnpm lint:fix` | Run ESLint with automatic fixes |
| `pnpm type-check` | Run TypeScript compiler check (`tsc --noEmit`) |

---

## 📁 Project Structure

```text
oho-game/
├── public/                     # Static assets (favicon, preview image, sound effects, _redirects)
├── src/
│   ├── App.tsx                 # Root component & centralized route configuration
│   ├── main.tsx                # Application entry point (ErrorBoundary + BrowserRouter)
│   ├── config/
│   │   └── games.ts            # Single source of truth for game metadata, routes, tags & Match-3 modes
│   ├── components/
│   │   ├── GameRouter.tsx      # Dispatches selected game type to its game module
│   │   ├── ModeSelect.tsx      # Home hub & game mode / difficulty selector
│   │   └── common/             # Shared UI components (ErrorBoundary, GameShareButton, VictoryEffect)
│   ├── games/                  # Self-contained modules for each of the 12 games
│   │   ├── checkers/           # CheckersGame, CheckersBoard, logic, ai
│   │   ├── connectfour/        # ConnectFourGame, ConnectFourBoard, logic
│   │   ├── gomoku/             # GomokuGame, GomokuBoard, logic, ai
│   │   ├── hnefatafl/          # HnefataflGame, HnefataflBoard
│   │   ├── jungle/             # JungleGame, JungleBoard, logic, ai
│   │   ├── match3/             # Match3Router, Match3Game, Match3Board, logic
│   │   ├── reversi/            # ReversiGame, ReversiBoard, logic, ai
│   │   ├── straight/           # StraightChessGame, StraightChessBoard
│   │   ├── tablut/             # TablutGame, TablutBoard, logic, ai
│   │   ├── tictactoe/          # TicTacToeGame, TicTacToeBoard, logic, ai
│   │   ├── tiger-chicken/      # TigerChickenGame, TigerChickenBoard, logic, ai
│   │   └── xiangqi/            # XiangqiGame, XiangqiBoard, logic, ai
│   ├── lib/
│   │   └── utils.ts            # Tailwind class utility (cn)
│   ├── types/
│   │   └── game.ts             # Shared TypeScript interfaces & constants
│   └── utils/
│       └── gameLinks.ts        # Game share links & clipboard helpers
├── index.html                  # HTML entry point & SEO / Open Graph meta tags
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # Root TypeScript project references
├── vercel.json                 # Vercel SPA rewrite configuration
└── vite.config.ts              # Vite bundler & chunking configuration
```

---

## 🌐 Deployment

This project is a Single Page Application (SPA) with client-side routing and includes pre-configured rewrite rules:

- **Vercel**: Uses [`vercel.json`](vercel.json) to rewrite all paths to `/index.html`.
- **Netlify / Cloudflare Pages**: Uses [`public/_redirects`](public/_redirects) for SPA route fallback.
- **Nginx / Custom Static Hosting**: Configure fallback to `/index.html` (`try_files $uri $uri/ /index.html;`) and deploy the `dist/` folder generated by `pnpm build:prod`.

---

## 🧩 Contributing / Adding a New Game

1. Create a directory `src/games/<new-game>/` containing `<NewGame>Game.tsx`, `<NewGame>Board.tsx`, `logic.ts`, and `ai.ts`.
2. Define the new `GameType` union member and state types in `src/types/game.ts`.
3. Register the game metadata (name, icon, path, card styles, tags, and features) in `src/config/games.ts`.
4. Add the game route case in `src/components/GameRouter.tsx` and share metadata in `src/utils/gameLinks.ts`.
5. Add the SPA route fallback in `public/_redirects`.

---

## 📄 Acknowledgments

Built for classic board game enthusiasts. Visit [oho.cn](https://oho.cn) to play online.
