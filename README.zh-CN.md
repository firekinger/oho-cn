<div align="center">

# OHO 经典益智休闲棋类游戏合集（圈宝网）

[English](README.md) | [简体中文](README.zh-CN.md)

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**基于 React + TypeScript + Vite + Tailwind CSS 构建的在线益智棋类游戏合集。**  
收录 **12 款经典棋类与休闲消除游戏（共 15 种可玩模式）**，支持本地双人对战（PvP）与多难度人机对战（PvC）。

[在线体验 (oho.cn)](https://oho.cn)

![OHO 游戏合集预览](public/oho-cn-preview.jpg)

</div>

---

## ✨ 项目特色

- **12 款经典游戏 / 15 种游玩模式**：涵盖传统中西方棋类、民间相克棋类、北欧非对称板棋以及 4 种消消看玩法。
- **双人对战 & 多难度 AI**：支持同设备双人切磋，以及 **简单 / 中等 / 困难** 三档人机对战。
- **独立直达路由**：每款游戏均配有独立 URL 路由（如 `/gomoku`、`/xiangqi`、`/hnefatafl`），并支持一键分享链接。
- **完善的局内功能**：提供悔棋、重新开始、详细规则弹窗、落子步数统计与胜利动效。
- **响应式界面设计**：兼容桌面端与移动端屏幕尺寸，随时随地畅玩。
- **模块化目录结构**：每款游戏独立封装在 `src/games/<game>/` 目录下，逻辑、AI 与棋盘 UI 清晰解耦，易于维护和扩展。

---

## 🎮 收录游戏一览

| 游戏名称 | 访问路由 | 棋盘规格 | 对战模式 | 玩法亮点 |
| :--- | :--- | :--- | :--- | :--- |
| **五子棋** | `/gomoku` | 15×15 | 双人 / 人机（三档难度） | 经典五子连珠，支持悔棋与策略说明 |
| **国际跳棋** | `/checkers` | 10×10 | 双人 / 人机（三档难度） | 斜向移动、强制吃子、连跳与成王升级 |
| **黑白棋（奥赛罗）** | `/reversi` | 8×8 | 双人 / 人机（三档难度） | 翻转对手棋子、合法落子提示与实时计分 |
| **四子棋** | `/connectfour` | 8×8 | 双人 / 人机（三档难度） | 重力垂直落子，横/竖/斜四子连线获胜 |
| **中国象棋** | `/xiangqi` | 9×10 | 双人 / 人机（三档难度） | 楚河汉界、将军检测、蹩马腿/塞象眼完整规则 |
| **井字棋** | `/tictactoe` | 3×3 / 5×5 / 7×7 | 双人 / 人机（三档难度） | 支持三种棋盘尺寸（3×3 三连、5×5 与 7×7 四连） |
| **斗兽棋** | `/jungle` | 7×9 | 双人 / 人机（三档难度） | 8 种动物等级相克，含河流、陷阱、巢穴地形 |
| **虎鸡虫棒棋** | `/tigerchicken` | 7×7 | 双人 / 人机（三档难度） | 虎吃鸡→鸡啄虫→虫蛀棒→棒打虎相克，非对称对角线 |
| **直棋** | `/straight` | 24 交叉点 | 双人 / 人机（三档难度） | 布子、成直吃子、移动与飞行阶段，人机可选黑白方 |
| **维京板棋** | `/hnefatafl` | 11×11 | 双人 / 人机（三档难度） | 经典非对称对抗：1 国王+12 守卫 vs 24 进攻者 |
| **萨米板棋** | `/tablut` | 9×9 | 双人 / 人机（三档难度） | 北欧传统板棋：1 国王+8 守卫 vs 16 攻击者 |
| **消消看** | `/match3` | 10×10 | 4 种独立玩法模式 | 经典宝石（`/match3-classic`）、星星消除（`/match3-stars`）、开心消消乐（`/match3-happy`）、水果消消乐（`/match3-fruit`） |

---

## 🛠️ 技术栈

- **前端框架**：[React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **构建工具**：[Vite 5](https://vitejs.dev/)
- **路由管理**：[React Router v6](https://reactrouter.com/)
- **样式方案**：[Tailwind CSS 3](https://tailwindcss.com/) + `clsx` + `tailwind-merge`
- **代码规范**：ESLint 9 + TypeScript ESLint

---

## 🚀 快速开始

### 环境要求

- **Node.js** `>= 18.0.0`（推荐使用 Node 20 LTS，详见 `.nvmrc`）
- **pnpm** `>= 8.0.0`（或使用 `npm` / `yarn`）

### 本地开发

```bash
# 1. 克隆仓库
git clone https://github.com/<your-username>/oho-game.git
cd oho-game

# 2. 安装依赖
pnpm install

# 3. 启动本地开发服务器（默认端口 5176）
pnpm dev
```

### 常用脚本

| 命令 | 说明 |
| :--- | :--- |
| `pnpm dev` | 启动 Vite 开发服务器（`http://localhost:5176`） |
| `pnpm build` | 使用 Vite 打包构建至 `dist/` 目录 |
| `pnpm build:prod` | 生产环境打包（设置 `BUILD_MODE=prod`，关闭 SourceMap） |
| `pnpm preview` | 本地预览打包产物（`http://localhost:4173`） |
| `pnpm lint` | 运行 ESLint 代码检查 |
| `pnpm lint:fix` | 运行 ESLint 并自动修复问题 |
| `pnpm type-check` | 运行 TypeScript 类型检查（`tsc --noEmit`） |

---

## 📁 目录结构

```text
oho-game/
├── public/                     # 静态资源（站点图标、预览图、胜利音效、_redirects）
├── src/
│   ├── App.tsx                 # 应用根组件与路由配置
│   ├── main.tsx                # 入口文件（ErrorBoundary + BrowserRouter）
│   ├── config/
│   │   └── games.ts            # 游戏元数据、路由映射、标签与消消看模式统一配置
│   ├── components/
│   │   ├── GameRouter.tsx      # 游戏分发路由组件
│   │   ├── ModeSelect.tsx      # 首页游戏大厅与模式/难度选择页面
│   │   └── common/             # 公共组件（ErrorBoundary、GameShareButton、VictoryEffect）
│   ├── games/                  # 12 款游戏的独立功能模块（组件、棋盘、规则逻辑、AI）
│   │   ├── checkers/           # 国际跳棋
│   │   ├── connectfour/        # 四子棋
│   │   ├── gomoku/             # 五子棋
│   │   ├── hnefatafl/          # 维京板棋
│   │   ├── jungle/             # 斗兽棋
│   │   ├── match3/             # 消消看
│   │   ├── reversi/            # 黑白棋
│   │   ├── straight/           # 直棋
│   │   ├── tablut/             # 萨米板棋
│   │   ├── tictactoe/          # 井字棋
│   │   ├── tiger-chicken/      # 虎鸡虫棒棋
│   │   └── xiangqi/            # 中国象棋
│   ├── lib/
│   │   └── utils.ts            # Tailwind 样式类名合并工具（cn）
│   ├── types/
│   │   └── game.ts             # 全项目共享 TypeScript 类型与常量定义
│   └── utils/
│       └── gameLinks.ts        # 分享链接配置与剪贴板复制工具
├── index.html                  # HTML 入口与 SEO / Open Graph Meta 信息
├── tailwind.config.js          # Tailwind CSS 配置
├── tsconfig.json               # TypeScript 配置
├── vercel.json                 # Vercel SPA 路由重写配置
└── vite.config.ts              # Vite 构建与分包配置
```

---

## 🌐 部署说明

本项目为基于前端路由的单页应用（SPA），已内置常见托管平台的路由回退配置：

- **Vercel**：直接导入仓库即可自动识别 [`vercel.json`](vercel.json) 中的重写规则。
- **Netlify / Cloudflare Pages**：构建命令 `pnpm build:prod`，输出目录 `dist`，已配置 [`public/_redirects`](public/_redirects)。
- **Nginx / 自建静态服务器**：执行 `pnpm build:prod` 后部署 `dist/` 目录，并将 404 回退到 `/index.html`（`try_files $uri $uri/ /index.html;`）。

---

## 🧩 二次开发：添加新游戏

1. 在 `src/games/<game-name>/` 下新建目录，实现 `<Name>Game.tsx`、`<Name>Board.tsx`、`logic.ts` 与 `ai.ts`。
2. 在 `src/types/game.ts` 中扩展 `GameType` 联合类型及对应棋局状态类型。
3. 在 `src/config/games.ts` 中注册游戏名称、图标、路由、卡片样式、标签与玩法特性。
4. 在 `src/components/GameRouter.tsx` 中添加分发分支，并在 `src/utils/gameLinks.ts` 中补充分享配置。
5. 如使用 Netlify / Cloudflare Pages，在 `public/_redirects` 中补充对应路由。

---

## 📄 致谢

向经典棋类与策略游戏致敬。欢迎访问 [oho.cn](https://oho.cn) 在线游玩体验。
