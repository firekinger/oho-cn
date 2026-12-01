import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import GameRouter from '@/components/GameRouter';
import ModeSelect from '@/components/ModeSelect';
import { ALL_GAME_ROUTES, GAME_PATH_MAP } from '@/config/games';
import { GameMode, Difficulty, GameType } from '@/types/game';
import { Match3Mode } from '@/games/match3/logic';
import './App.css';

function App() {
  const [gameMode, setGameMode] = useState<GameMode | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty | undefined>(undefined);
  const [gameType, setGameType] = useState<GameType | null>(null);
  const [selectedGameTypeForModeSelect, setSelectedGameTypeForModeSelect] = useState<GameType | null>(null);
  const [match3Mode, setMatch3Mode] = useState<Match3Mode>('classic');
  const [playerColor, setPlayerColor] = useState<'black' | 'white' | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // 根据 URL 路径自动匹配游戏类型与消消看模式
  useEffect(() => {
    const matched = GAME_PATH_MAP[location.pathname];
    if (matched && !selectedGameTypeForModeSelect) {
      setSelectedGameTypeForModeSelect(matched.gameType);
      setGameType(matched.gameType);
      if (matched.match3Mode) {
        setMatch3Mode(matched.match3Mode);
      }
    }
  }, [location.pathname, selectedGameTypeForModeSelect]);

  const handleModeSelect = (
    mode: GameMode,
    selectedDifficulty?: Difficulty,
    selectedGameType?: GameType,
    selectedMatch3Mode?: Match3Mode,
    selectedPlayerColor?: 'black' | 'white'
  ) => {
    const finalGameType = selectedGameType || 'gomoku';
    setGameMode(mode);
    setDifficulty(selectedDifficulty);
    setGameType(finalGameType);
    setSelectedGameTypeForModeSelect(finalGameType);

    // 设置玩家颜色（仅用于直棋人机对战）
    if (finalGameType === 'straight' && mode === 'pvc' && selectedPlayerColor) {
      setPlayerColor(selectedPlayerColor);
    } else {
      setPlayerColor(null);
    }

    if (selectedMatch3Mode) {
      setMatch3Mode(selectedMatch3Mode);
    }

    if (finalGameType === 'match3') {
      const match3Path =
        selectedMatch3Mode === 'stars'
          ? '/match3-stars'
          : selectedMatch3Mode === 'happy'
            ? '/match3-happy'
            : selectedMatch3Mode === 'fruit'
              ? '/match3-fruit'
              : '/match3';
      navigate(match3Path);
    } else {
      navigate(`/${finalGameType}`);
    }
  };

  const handleBackToMenu = () => {
    setGameMode(null);
    setDifficulty(undefined);
    setGameType(null);
    setSelectedGameTypeForModeSelect(null);
    setPlayerColor(null);
    navigate('/');
  };

  const handleBackToModeSelect = () => {
    setGameMode(null);
    setDifficulty(undefined);
    if (gameType) {
      navigate(`/${gameType}`);
    }
  };

  const handleBackToGameTypeSelect = () => {
    setSelectedGameTypeForModeSelect(null);
    setGameType(null);
    navigate('/');
  };

  const pageElement =
    gameMode && gameType ? (
      <GameRouter
        gameMode={gameMode}
        difficulty={difficulty}
        gameType={gameType}
        match3Mode={match3Mode}
        playerColor={playerColor ?? undefined}
        onBackToMenu={handleBackToMenu}
        onBackToModeSelect={handleBackToModeSelect}
      />
    ) : (
      <ModeSelect
        onModeSelect={handleModeSelect}
        selectedGameType={selectedGameTypeForModeSelect}
        onBackToGameTypeSelect={handleBackToGameTypeSelect}
      />
    );

  return (
    <div className="App">
      <Routes>
        {ALL_GAME_ROUTES.map((routePath) => (
          <Route key={routePath} path={routePath} element={pageElement} />
        ))}
        <Route path="*" element={pageElement} />
      </Routes>
    </div>
  );
}

export default App;
