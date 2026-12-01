import { Difficulty, GameMode, GameType } from '@/types/game';
import { Match3Mode } from '@/games/match3/logic';

export interface GameTag {
  label: string;
  className: string;
}

export interface GameMetadata {
  id: GameType;
  name: string;
  icon: string;
  path: string;
  description: string;
  cardGradient: string;
  descriptionTextClass: string;
  tags: GameTag[];
  features: string[];
}

export interface Match3ModeConfig {
  mode: Match3Mode;
  path: string;
  title: string;
  subtitle: string;
  icon: string;
  iconSizeClass: string;
  gradient: string;
  subtitleClass: string;
  gameMode: GameMode;
  difficulty?: Difficulty;
}

/**
 * 游戏列表与元数据配置（单一数据源）
 * 用于首页卡片展示、模式选择页特性说明以及路由映射
 */
export const GAMES_CONFIG: GameMetadata[] = [
  {
    id: 'gomoku',
    name: '五子棋',
    icon: '⚫',
    path: '/gomoku',
    description: '以横、竖或斜线连成五颗棋子为获胜条件的棋类游戏',
    cardGradient: 'from-gray-700 to-gray-900',
    descriptionTextClass: 'text-gray-300',
    tags: [
      { label: '15×15', className: 'bg-blue-600' },
      { label: '对弈', className: 'bg-purple-600' },
      { label: '连线', className: 'bg-green-600' },
    ],
    features: [
      '传统五子棋规则，横竖斜五子连线获胜',
      '15×15 标准棋盘，黑方先行',
      '支持双人对战与多难度人机对战（简单/中等/困难）',
      '支持悔棋和重新开始',
    ],
  },
  {
    id: 'checkers',
    name: '国际跳棋',
    icon: '♟',
    path: '/checkers',
    description: '斜向移动，强制吃子，成王升级的国际跳棋',
    cardGradient: 'from-amber-600 to-amber-800',
    descriptionTextClass: 'text-amber-100',
    tags: [
      { label: '10×10', className: 'bg-red-600' },
      { label: '吃子', className: 'bg-blue-600' },
      { label: '成王', className: 'bg-purple-600' },
    ],
    features: [
      '国际跳棋规则，斜向移动吃子',
      '10×10棋盘，强制吃子规则',
      '升级为王棋，增强移动能力',
      '支持悔棋和重新开始',
    ],
  },
  {
    id: 'reversi',
    name: '黑白棋',
    icon: '⚪',
    path: '/reversi',
    description: '又称奥赛罗棋、正反棋，翻转棋子，占领棋盘的策略游戏',
    cardGradient: 'from-green-600 to-green-800',
    descriptionTextClass: 'text-green-100',
    tags: [
      { label: '8×8', className: 'bg-blue-600' },
      { label: '翻转', className: 'bg-purple-600' },
      { label: '占领', className: 'bg-orange-600' },
    ],
    features: [
      '经典黑白棋规则，翻转对手棋子',
      '8×8棋盘，策略性极强的游戏',
      '占领更多棋子即可获胜',
      '支持悔棋和重新开始',
    ],
  },
  {
    id: 'connectfour',
    name: '四子棋',
    icon: '🔵',
    path: '/connectfour',
    description: '垂直落子，四子连线获胜，策略性强的连珠游戏',
    cardGradient: 'from-orange-500 to-red-600',
    descriptionTextClass: 'text-orange-100',
    tags: [
      { label: '8×8', className: 'bg-orange-600' },
      { label: '垂直', className: 'bg-red-600' },
      { label: '四连', className: 'bg-yellow-600' },
      { label: '策略', className: 'bg-amber-600' },
    ],
    features: [
      '8×8垂直棋盘，棋子从底部向上填充',
      '四子连线即可获胜（横、竖、斜四个方向）',
      '垂直落子机制，增加策略深度和预判要求',
      '支持双人对战和人机对战，多种AI难度',
      '规则简单易懂，但充满策略性',
      '支持悔棋和重新开始功能',
    ],
  },
  {
    id: 'xiangqi',
    name: '中国象棋',
    icon: '🐴',
    path: '/xiangqi',
    description: '楚河汉界，将帅对决，经典国粹，传统中国象棋',
    cardGradient: 'from-red-600 to-red-800',
    descriptionTextClass: 'text-red-100',
    tags: [
      { label: '9×10', className: 'bg-red-600' },
      { label: '楚河汉界', className: 'bg-yellow-600' },
      { label: '将帅', className: 'bg-purple-600' },
    ],
    features: [
      '传统中国象棋规则，楚河汉界分明',
      '9×10棋盘，七种棋子各具特色',
      '将帅不能照面，马有蹩腿，象有塞眼',
      '将死对方将帅即可获胜',
    ],
  },
  {
    id: 'tictactoe',
    name: '井字棋',
    icon: '⭕',
    path: '/tictactoe',
    description: '经典三连棋游戏，支持多种棋盘大小和连线规则',
    cardGradient: 'from-teal-500 to-cyan-600',
    descriptionTextClass: 'text-teal-100',
    tags: [
      { label: '3×3', className: 'bg-teal-600' },
      { label: '5×5', className: 'bg-cyan-600' },
      { label: '7×7', className: 'bg-blue-600' },
      { label: '连线', className: 'bg-purple-600' },
    ],
    features: [
      '经典井字棋游戏，规则简单易懂',
      '支持三种棋盘大小：3×3、5×5、7×7',
      '3×3棋盘三子连线获胜，5×5和7×7棋盘四子连线获胜',
      '可在横、竖、斜四个方向形成连线',
      '支持双人对战和人机对战，多种AI难度',
      '游戏节奏快，适合休闲娱乐',
    ],
  },
  {
    id: 'jungle',
    name: '斗兽棋',
    icon: '🐾',
    path: '/jungle',
    description: '又称动物棋，动物格斗，吃子推进，占领巢穴的斗兽棋',
    cardGradient: 'from-orange-600 to-red-700',
    descriptionTextClass: 'text-orange-100',
    tags: [
      { label: '7×9', className: 'bg-red-600' },
      { label: '动物', className: 'bg-blue-600' },
      { label: '吃子', className: 'bg-green-600' },
    ],
    features: [
      '斗兽棋规则，8种动物各有等级',
      '7×9棋盘，包含河流、陷阱、巢穴',
      '大吃小规则，特殊地形互动',
      '占领敌方巢穴或吃光所有棋子获胜',
    ],
  },
  {
    id: 'tigerchicken',
    name: '虎鸡虫棒棋',
    icon: '🐅',
    path: '/tigerchicken',
    description: '虎吃鸡，鸡啄虫，虫蛀棒，棒打虎的相克游戏',
    cardGradient: 'from-indigo-600 to-purple-700',
    descriptionTextClass: 'text-indigo-100',
    tags: [
      { label: '7×7', className: 'bg-purple-600' },
      { label: '相克', className: 'bg-blue-600' },
      { label: '大本营', className: 'bg-green-600' },
    ],
    features: [
      '虎鸡虫棒相克规则：虎吃鸡，鸡啄虫，虫蛀棒，棒打虎',
      '7×7棋盘，棋子只能一步一步走',
      '黑方棋子可使用6条对角线，白方棋子只能使用2条主对角线',
      '占领对方大本营（家）即可获胜',
      '不能进入自己的大本营，只能占领对方大本营',
      '非对称移动规则增加策略深度和游戏平衡性',
    ],
  },
  {
    id: 'straight',
    name: '直棋',
    icon: '⚡',
    path: '/straight',
    description: '三同心方格对角线，三子成直吃子，传统直棋游戏',
    cardGradient: 'from-cyan-500 to-blue-600',
    descriptionTextClass: 'text-cyan-100',
    tags: [
      { label: '24点', className: 'bg-cyan-600' },
      { label: '成直', className: 'bg-blue-600' },
      { label: '吃子', className: 'bg-purple-600' },
      { label: '传统', className: 'bg-green-600' },
    ],
    features: [
      '传统直棋游戏，3个同心正方形+4条对角线形成24个交叉点',
      '布子阶段：双方轮流放置棋子，每人9枚，共18枚棋子',
      '成直规则：三子同一直线（横、竖、斜线）形成"成直"，可立即吃掉对方1枚棋子',
      '吃子限制：优先吃不在成直中的棋子，只有当对方所有棋子都在成直中才能任意吃子',
      '移动阶段：棋子只能沿线移动到相邻空位，成直仍可吃子',
      '飞行阶段：当一方剩余3枚棋子时，该方棋子可飞到任意空位',
      '胜利条件：使对方剩余≤2枚棋子，或对方无法移动时获胜',
      '策略要点：占据关键位置，防止对手成直，适时形成自己的成直获取优势',
    ],
  },
  {
    id: 'hnefatafl',
    name: '维京板棋',
    icon: '🛡️',
    path: '/hnefatafl',
    description: '维京板棋，非对称对抗，国王逃脱vs围堵',
    cardGradient: 'from-amber-600 to-amber-800',
    descriptionTextClass: 'text-amber-100',
    tags: [
      { label: '11×11', className: 'bg-red-600' },
      { label: '非对称', className: 'bg-blue-600' },
      { label: '夹吃', className: 'bg-green-600' },
    ],
    features: [
      '维京时代的经典非对称对抗棋类游戏',
      '11×11棋盘，进攻方24枚兵卒vs防守方13枚棋子（1国王+12兵卒）',
      '防守方胜利条件：国王成功逃脱到任一角落',
      '进攻方胜利条件：围堵国王使其无法移动或直接捕获',
      '所有棋子纵横移动任意格数，不可斜向移动',
      '夹吃规则：两枚己方棋子夹住敌方棋子时吃掉',
      '特殊规则：中心格和四角为禁止停留位置（国王可停在角落）',
      '国王需要被四面包围才能被捕获，体现王者尊严',
    ],
  },
  {
    id: 'tablut',
    name: '萨米板棋',
    icon: '👑',
    path: '/tablut',
    description: '北欧传统棋类，9×9棋盘，护王方国王与守卫vs攻击者',
    cardGradient: 'from-rose-600 to-red-700',
    descriptionTextClass: 'text-rose-100',
    tags: [
      { label: '9×9', className: 'bg-rose-600' },
      { label: '国王', className: 'bg-red-600' },
      { label: '非对称', className: 'bg-orange-600' },
      { label: '北欧', className: 'bg-amber-600' },
    ],
    features: [
      '北欧萨米地区的传统板棋游戏，类似维京板棋但规则更简化',
      '9×9棋盘，护王方：1国王+8守卫（形成十字形）vs攻击方16名攻击者',
      '护王方胜利条件：国王成功逃脱到任一角落位置',
      '攻击方胜利条件：将国王四面围住使其无法移动',
      '移动规则：所有棋子只能横向或纵向移动，不能斜向移动',
      '夹吃规则：当两枚己方棋子夹住敌方棋子时，可吃掉该棋子',
      '特殊规则：国王需要被四面包围才能被捕获，普通棋子被两面夹住即可被吃',
      '策略要点：护王方要保护国王并开辟逃脱路线，攻击方要围堵国王并切断支援',
    ],
  },
  {
    id: 'match3',
    name: '消消看',
    icon: '💎',
    path: '/match3',
    description: '点击消除相连的同色宝石，挑战高分的休闲益智游戏',
    cardGradient: 'from-purple-500 to-pink-600',
    descriptionTextClass: 'text-purple-100',
    tags: [
      { label: '10×10', className: 'bg-purple-600' },
      { label: '消除', className: 'bg-pink-600' },
      { label: '关卡', className: 'bg-indigo-600' },
      { label: '连击', className: 'bg-fuchsia-600' },
    ],
    features: [
      '经典宝石模式：消除彩色宝石，达到目标分数进入下一关',
      '星星消除模式：消除所有星星获得高分，空列时星星向左移动',
      '开心消消乐模式：交换相邻小动物，三连直线消除',
      '水果消消乐模式：可爱水果风格，三连消除，简单易上手',
      '10×10棋盘，经典模式3个消除，星星模式2个消除，其他模式三连消除',
      '连击系统：一次性消除越多，得分倍数越高',
      '精美的视觉效果和流畅的消除动画',
    ],
  },
];

export const MATCH3_MODES_CONFIG: Match3ModeConfig[] = [
  {
    mode: 'classic',
    path: '/match3-classic',
    title: '经典宝石模式',
    subtitle: '消除彩色宝石，关卡挑战',
    icon: '💎',
    iconSizeClass: 'text-6xl',
    gradient: 'from-purple-500 to-pink-600',
    subtitleClass: 'text-purple-100',
    gameMode: 'pvp',
  },
  {
    mode: 'stars',
    path: '/match3-stars',
    title: '星星消除模式',
    subtitle: '消除所有星星，高分挑战',
    icon: '⭐',
    iconSizeClass: 'text-6xl',
    gradient: 'from-yellow-400 to-orange-500',
    subtitleClass: 'text-yellow-100',
    gameMode: 'pvc',
    difficulty: 'easy',
  },
  {
    mode: 'happy',
    path: '/match3-happy',
    title: '开心消消乐模式',
    subtitle: '交换小动物，三连消除',
    icon: '🐰🐻🐸',
    iconSizeClass: 'text-5xl',
    gradient: 'from-green-400 to-blue-500',
    subtitleClass: 'text-green-100',
    gameMode: 'pvc',
    difficulty: 'medium',
  },
  {
    mode: 'fruit',
    path: '/match3-fruit',
    title: '水果消消乐模式',
    subtitle: '可爱水果，三连消除',
    icon: '🍎🍌🍓',
    iconSizeClass: 'text-5xl',
    gradient: 'from-pink-400 to-rose-500',
    subtitleClass: 'text-pink-100',
    gameMode: 'pvc',
    difficulty: 'easy',
  },
];

export const GAMES_BY_ID: Record<GameType, GameMetadata> = GAMES_CONFIG.reduce(
  (acc, game) => {
    acc[game.id] = game;
    return acc;
  },
  {} as Record<GameType, GameMetadata>
);

export const GAME_PATH_MAP: Record<string, { gameType: GameType; match3Mode?: Match3Mode }> = {
  ...GAMES_CONFIG.reduce((acc, game) => {
    acc[game.path] = {
      gameType: game.id,
      ...(game.id === 'match3' ? { match3Mode: 'classic' as Match3Mode } : {}),
    };
    return acc;
  }, {} as Record<string, { gameType: GameType; match3Mode?: Match3Mode }>),
  ...MATCH3_MODES_CONFIG.reduce((acc, item) => {
    acc[item.path] = { gameType: 'match3', match3Mode: item.mode };
    return acc;
  }, {} as Record<string, { gameType: GameType; match3Mode?: Match3Mode }>),
};

export const ALL_GAME_ROUTES: string[] = ['/', ...Object.keys(GAME_PATH_MAP)];
