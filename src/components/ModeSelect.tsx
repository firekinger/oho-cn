import React, { useState } from 'react';
import { GAMES_BY_ID, GAMES_CONFIG, MATCH3_MODES_CONFIG } from '@/config/games';
import { GameMode, Difficulty, GameType } from '@/types/game';
import { Match3Mode } from '@/games/match3/logic';

interface ModeSelectProps {
  onModeSelect: (
    mode: GameMode,
    difficulty?: Difficulty,
    gameType?: GameType,
    match3Mode?: Match3Mode,
    playerColor?: 'black' | 'white'
  ) => void;
  selectedGameType?: GameType | null;
  onBackToGameTypeSelect?: () => void;
}

const Footer: React.FC<{ brandText?: string }> = ({ brandText = 'OHO.cn' }) => (
  <footer className="bg-gray-800 text-white py-6 mt-8">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
          <div className="text-sm text-gray-300">
            © 2025{' '}
            <a
              href="https://oho.cn"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {brandText}
            </a>{' '}
            版权所有
          </div>
          <div className="text-sm text-gray-300">
            <a
              href="http://beian.miit.gov.cn"
              target="_blank"
              rel="nofollow"
              className="hover:text-white transition-colors"
            >
              浙ICP备13034790号-1
            </a>
          </div>
        </div>
        <div className="text-sm text-gray-400">益智棋类游戏合集 • 致敬经典策略游戏</div>
      </div>
    </div>
  </footer>
);

const ModeSelect: React.FC<ModeSelectProps> = ({
  onModeSelect,
  selectedGameType: propSelectedGameType,
  onBackToGameTypeSelect,
}) => {
  const [internalSelectedGameType, setInternalSelectedGameType] = useState<GameType | null>(null);
  const [selectedColor, setSelectedColor] = useState<'black' | 'white'>('black');

  // 优先使用外部传入的 selectedGameType（例如通过直接 URL 进入）
  const selectedGameType = propSelectedGameType || internalSelectedGameType;

  if (selectedGameType) {
    const gameMeta = GAMES_BY_ID[selectedGameType];
    const gameName = gameMeta?.name || '未知游戏';
    const features = gameMeta?.features || [
      '精彩的棋类游戏体验',
      '支持双人对战和人机对战',
      '多种难度等级可选',
      '支持悔棋和重新开始',
    ];

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl w-full">
            <button
              onClick={() => {
                setInternalSelectedGameType(null);
                onBackToGameTypeSelect?.();
              }}
              className="mb-6 flex items-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <span className="mr-2">←</span>
              <span>返回首页</span>
            </button>

            <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {gameName}
            </h1>

            <div className="space-y-6">
              {/* 游戏模式选择 */}
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">选择游戏模式</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {selectedGameType === 'match3' ? (
                    MATCH3_MODES_CONFIG.map((item) => (
                      <button
                        key={item.mode}
                        onClick={() =>
                          onModeSelect(item.gameMode, item.difficulty, selectedGameType, item.mode)
                        }
                        className={`group relative bg-gradient-to-br ${item.gradient} text-white p-8 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300`}
                      >
                        <div className="text-center">
                          <div className={`${item.iconSizeClass} mb-4`}>{item.icon}</div>
                          <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                          <p className={item.subtitleClass}>{item.subtitle}</p>
                        </div>
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-xl transition-opacity" />
                      </button>
                    ))
                  ) : (
                    <>
                      <button
                        onClick={() => onModeSelect('pvp', undefined, selectedGameType)}
                        className="group relative bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                      >
                        <div className="text-center">
                          <div className="text-6xl mb-4">👥</div>
                          <h3 className="text-2xl font-bold mb-2">双人对战</h3>
                          <p className="text-blue-100">两位玩家在同一设备上对战</p>
                        </div>
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-xl transition-opacity" />
                      </button>

                      <button
                        onClick={() =>
                          onModeSelect(
                            'pvc',
                            'medium',
                            selectedGameType,
                            undefined,
                            selectedGameType === 'straight' ? selectedColor : undefined
                          )
                        }
                        className="group relative bg-gradient-to-br from-purple-500 to-purple-600 text-white p-8 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                      >
                        <div className="text-center">
                          <div className="text-6xl mb-4">🤖</div>
                          <h3 className="text-2xl font-bold mb-2">人机对战</h3>
                          <p className="text-purple-100">与AI对手对战</p>
                        </div>
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-xl transition-opacity" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* 人机对战难度选择 */}
              {selectedGameType !== 'match3' && (
                <div className="border-t pt-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">AI难度选择</h3>

                  <div className="grid grid-cols-3 gap-4">
                    <button
                      onClick={() =>
                        onModeSelect(
                          'pvc',
                          'easy',
                          selectedGameType,
                          undefined,
                          selectedGameType === 'straight' ? selectedColor : undefined
                        )
                      }
                      className="group bg-gradient-to-br from-green-400 to-green-500 text-white p-6 rounded-lg shadow hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-2">😊</div>
                        <h4 className="text-lg font-bold">简单</h4>
                        <p className="text-sm text-green-100 mt-1">适合初学者</p>
                      </div>
                    </button>

                    <button
                      onClick={() =>
                        onModeSelect(
                          'pvc',
                          'medium',
                          selectedGameType,
                          undefined,
                          selectedGameType === 'straight' ? selectedColor : undefined
                        )
                      }
                      className="group bg-gradient-to-br from-yellow-400 to-orange-500 text-white p-6 rounded-lg shadow hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-2">🎯</div>
                        <h4 className="text-lg font-bold">中等</h4>
                        <p className="text-sm text-yellow-100 mt-1">适中的挑战</p>
                      </div>
                    </button>

                    <button
                      onClick={() =>
                        onModeSelect(
                          'pvc',
                          'hard',
                          selectedGameType,
                          undefined,
                          selectedGameType === 'straight' ? selectedColor : undefined
                        )
                      }
                      className="group bg-gradient-to-br from-red-500 to-red-600 text-white p-6 rounded-lg shadow hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-2">🔥</div>
                        <h4 className="text-lg font-bold">困难</h4>
                        <p className="text-sm text-red-100 mt-1">高难度挑战</p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* 直棋颜色选择 - 仅在直棋人机对战中显示 */}
              {selectedGameType === 'straight' && (
                <div className="border-t pt-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                    选择你的棋子颜色
                  </h3>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <button
                      onClick={() => setSelectedColor('black')}
                      className={`group p-6 rounded-lg border-2 transition-all duration-300 ${
                        selectedColor === 'black'
                          ? 'border-gray-800 bg-gray-100 shadow-lg scale-105'
                          : 'border-gray-300 bg-white hover:border-gray-500 hover:shadow-md'
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-2">⚫</div>
                        <h4 className="text-lg font-bold text-gray-800">黑棋</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          {selectedColor === 'black' ? '你将使用黑棋' : '点击选择黑棋'}
                        </p>
                        {selectedColor === 'black' && (
                          <div className="mt-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                            已选择
                          </div>
                        )}
                      </div>
                    </button>

                    <button
                      onClick={() => setSelectedColor('white')}
                      className={`group p-6 rounded-lg border-2 transition-all duration-300 ${
                        selectedColor === 'white'
                          ? 'border-gray-800 bg-gray-100 shadow-lg scale-105'
                          : 'border-gray-300 bg-white hover:border-gray-500 hover:shadow-md'
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-2">⚪</div>
                        <h4 className="text-lg font-bold text-gray-800">白棋</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          {selectedColor === 'white' ? '你将使用白棋' : '点击选择白棋'}
                        </p>
                        {selectedColor === 'white' && (
                          <div className="mt-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                            已选择
                          </div>
                        )}
                      </div>
                    </button>
                  </div>

                  <div className="text-center text-sm text-gray-600">
                    <p>💡 选择你想要使用的棋子颜色，AI将使用另一种颜色</p>
                  </div>
                </div>
              )}

              {/* 游戏说明 */}
              <div className="border-t pt-6">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">游戏特色</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {features.map((feature, index) => (
                      <li key={index}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer brandText="oho.cn" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-4 max-w-4xl w-full">
          <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            OHO 经典益智休闲棋类游戏合集
          </h1>

          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-8">请选择游戏类型</h2>

              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 auto-rows-fr">
                {GAMES_CONFIG.map((game) => (
                  <button
                    key={game.id}
                    onClick={() => setInternalSelectedGameType(game.id)}
                    className={`group relative bg-gradient-to-br ${game.cardGradient} text-white p-3 sm:p-4 md:p-5 lg:p-6 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 h-full min-h-[180px] sm:min-h-[200px] flex flex-col justify-between`}
                  >
                    <div className="flex flex-col h-full">
                      <div className="text-center">
                        <div className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-3">{game.icon}</div>
                        <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold mb-2 sm:mb-3">
                          {game.name}
                        </h3>
                      </div>
                      <div className="flex-1 flex items-center">
                        <p
                          className={`${game.descriptionTextClass} text-xs sm:text-xs md:text-sm text-center line-clamp-2 sm:line-clamp-3 leading-relaxed`}
                        >
                          {game.description}
                        </p>
                      </div>
                      <div className="flex flex-wrap justify-center gap-1 mt-2 sm:mt-3">
                        {game.tags.map((tag) => (
                          <span
                            key={tag.label}
                            className={`${tag.className} px-1 sm:px-2 py-0.5 sm:py-1 rounded-full text-xs`}
                          >
                            {tag.label}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-xl transition-opacity" />
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t pt-6">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">游戏合集特色</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 支持单人挑战，双人对战和人机对战模式</li>
                  <li>• 多种AI难度等级，适合不同水平玩家</li>
                  <li>• 精美的界面设计和流畅的游戏体验</li>
                  <li>• 完整的游戏功能：悔棋、重开、计分等</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer brandText="OHO.cn" />
    </div>
  );
};

export default ModeSelect;
