import React from 'react';
import GomokuGame from '@/games/gomoku/GomokuGame';
import ReversiGame from '@/games/reversi/ReversiGame';
import CheckersGame from '@/games/checkers/CheckersGame';
import JungleGame from '@/games/jungle/JungleGame';
import XiangqiGame from '@/games/xiangqi/XiangqiGame';
import TigerChickenGame from '@/games/tiger-chicken/TigerChickenGame';
import TicTacToeGame from '@/games/tictactoe/TicTacToeGame';
import Match3Router from '@/games/match3/Match3Router';
import ConnectFourGame from '@/games/connectfour/ConnectFourGame';
import HnefataflGame from '@/games/hnefatafl/HnefataflGame';
import StraightChessGame from '@/games/straight/StraightChessGame';
import TablutGame from '@/games/tablut/TablutGame';
import { GameMode, Difficulty, GameType } from '@/types/game';
import { Match3Mode } from '@/games/match3/logic';

interface GameRouterProps {
  gameMode: GameMode;
  difficulty?: Difficulty;
  gameType: GameType;
  match3Mode?: Match3Mode;
  playerColor?: 'black' | 'white';
  onBackToMenu?: () => void;
  onBackToModeSelect?: () => void;
}

const resolveMatch3Mode = (
  gameMode: GameMode,
  difficulty?: Difficulty,
  match3Mode?: Match3Mode
): Match3Mode => {
  if (match3Mode) return match3Mode;
  if (gameMode === 'pvc') {
    return difficulty === 'easy' ? 'stars' : 'happy';
  }
  return 'classic';
};

const GameRouter: React.FC<GameRouterProps> = ({
  gameMode,
  difficulty,
  gameType,
  match3Mode,
  playerColor,
  onBackToMenu,
  onBackToModeSelect,
}) => {
  switch (gameType) {
    case 'reversi':
      return (
        <ReversiGame
          gameMode={gameMode}
          difficulty={difficulty}
          onBackToMenu={onBackToMenu}
          onBackToModeSelect={onBackToModeSelect}
        />
      );

    case 'checkers':
      return (
        <CheckersGame
          gameMode={gameMode}
          difficulty={difficulty}
          onBackToMenu={onBackToMenu}
          onBackToModeSelect={onBackToModeSelect}
        />
      );

    case 'jungle':
      return (
        <JungleGame
          gameMode={gameMode}
          difficulty={difficulty}
          onBackToMenu={onBackToMenu}
          onBackToModeSelect={onBackToModeSelect}
        />
      );

    case 'xiangqi':
      return (
        <XiangqiGame
          gameMode={gameMode}
          difficulty={difficulty}
          onBackToMenu={onBackToMenu}
          onBackToModeSelect={onBackToModeSelect}
        />
      );

    case 'tigerchicken':
      return (
        <TigerChickenGame
          gameMode={gameMode}
          difficulty={difficulty}
          onBack={onBackToMenu ?? (() => {})}
          onGameEnd={() => {}}
          onBackToModeSelect={onBackToModeSelect}
        />
      );

    case 'tictactoe':
      return (
        <TicTacToeGame
          gameMode={gameMode}
          difficulty={difficulty}
          onBack={onBackToMenu ?? (() => {})}
          onGameEnd={() => {}}
          onBackToModeSelect={onBackToModeSelect}
        />
      );

    case 'match3':
      return (
        <Match3Router
          initialMode={resolveMatch3Mode(gameMode, difficulty, match3Mode)}
          onBackToMenu={onBackToMenu}
          onBackToModeSelect={onBackToModeSelect}
        />
      );

    case 'connectfour':
      return (
        <ConnectFourGame
          gameMode={gameMode}
          difficulty={difficulty}
          onBackToMenu={onBackToMenu}
          onBackToModeSelect={onBackToModeSelect}
        />
      );

    case 'hnefatafl':
      return (
        <HnefataflGame
          gameMode={gameMode}
          difficulty={difficulty}
          onBackToMenu={onBackToMenu}
          onBackToModeSelect={onBackToModeSelect}
        />
      );

    case 'straight':
      return (
        <StraightChessGame
          gameMode={gameMode}
          difficulty={difficulty}
          playerColor={playerColor}
          onBackToMenu={onBackToMenu}
          onBackToModeSelect={onBackToModeSelect}
        />
      );

    case 'tablut':
      return (
        <TablutGame
          gameMode={gameMode}
          difficulty={difficulty}
          onBackToMenu={onBackToMenu}
          onBackToModeSelect={onBackToModeSelect}
        />
      );

    case 'gomoku':
    default:
      return (
        <GomokuGame
          gameMode={gameMode}
          difficulty={difficulty}
          gameType={gameType}
          onBackToMenu={onBackToMenu}
          onBackToModeSelect={onBackToModeSelect}
        />
      );
  }
};

export default GameRouter;
