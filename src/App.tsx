import { useState } from 'react';
import type { GameMode, Difficulty, GameResult } from './types';
import { useTypingGame } from './hooks/useTypingGame';
import { useKeyboard } from './hooks/useKeyboard';
import { Header } from './components/Common/Header';
import { ModeCard, MODES } from './components/ModeSelect/ModeCard';
import { DifficultySelect } from './components/ModeSelect/DifficultySelect';
import { WordDisplay } from './components/Game/WordDisplay';
import { TypingArea } from './components/Game/TypingArea';
import { Timer } from './components/Game/Timer';
import { Score } from './components/Game/Score';
import { Result } from './components/Game/Result';

type Screen = 'menu' | 'game' | 'result';

const TIME_LIMITS: Record<GameMode, number> = {
  classic: 60,
  command: 90,
  sentence: 120,
};

function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [selectedMode, setSelectedMode] = useState<GameMode>('classic');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('easy');
  const [gameResult, setGameResult] = useState<GameResult | null>(null);
  const [showHints, setShowHints] = useState(true);

  const timeLimit = TIME_LIMITS[selectedMode];

  const {
    status,
    currentItem,
    currentInput,
    currentIndex,
    totalItems,
    correctCount,
    timeRemaining,
    startGame,
    resetGame,
    handleInput,
    getResult,
  } = useTypingGame({
    mode: selectedMode,
    difficulty: selectedDifficulty,
    timeLimit,
  });

  // キーボード入力
  useKeyboard({
    onInput: handleInput,
    currentInput,
    enabled: status === 'playing',
  });

  // ゲーム開始
  const handleStartGame = () => {
    setScreen('game');
    startGame();
  };

  // メニューに戻る
  const handleBackToMenu = () => {
    resetGame();
    setScreen('menu');
    setGameResult(null);
  };

  // ゲーム終了時の処理
  if (status === 'finished' && screen === 'game') {
    const result = getResult();
    if (result) {
      setGameResult(result);
      setScreen('result');
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <Header 
        onReset={handleBackToMenu} 
        showBackButton={screen !== 'menu'} 
      />

      <main className="max-w-4xl mx-auto p-6">
        {/* メニュー画面 */}
        {screen === 'menu' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-2">モードを選択</h2>
              <p className="text-gray-600 dark:text-gray-400">
                練習したいモードを選んでください
              </p>
            </div>

            {/* モード選択 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MODES.map((mode) => (
                <ModeCard
                  key={mode.id}
                  mode={mode}
                  isSelected={selectedMode === mode.id}
                  onClick={setSelectedMode}
                />
              ))}
            </div>

            {/* 難易度選択 */}
            <div className="text-center space-y-4">
              <h3 className="text-xl font-bold">難易度</h3>
              <DifficultySelect
                selected={selectedDifficulty}
                onChange={setSelectedDifficulty}
              />
            </div>

            {/* オプション */}
            {selectedMode === 'command' && (
              <div className="flex justify-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showHints}
                    onChange={(e) => setShowHints(e.target.checked)}
                    className="w-5 h-5 rounded"
                  />
                  <span>ヒントを表示する</span>
                </label>
              </div>
            )}

            {/* スタートボタン */}
            <div className="text-center">
              <button
                onClick={handleStartGame}
                className="px-8 py-4 bg-blue-500 text-white text-xl font-bold rounded-xl hover:bg-blue-600 transition-colors shadow-lg"
              >
                ゲームスタート 🚀
              </button>
              <p className="mt-3 text-gray-500">
                制限時間: {Math.floor(timeLimit / 60)}:{String(timeLimit % 60).padStart(2, '0')}
              </p>
            </div>
          </div>
        )}

        {/* ゲーム画面 */}
        {screen === 'game' && (
          <div className="space-y-6">
            {/* ステータスバー */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Timer timeRemaining={timeRemaining} totalTime={timeLimit} />
              <Score
                correctCount={correctCount}
                totalCount={totalItems}
                currentIndex={currentIndex}
              />
            </div>

            {/* 出題エリア */}
            {currentItem && (
              <div className="space-y-6">
                <WordDisplay
                  text={currentItem.text}
                  currentInput={currentInput}
                  description={currentItem.description}
                  showHint={showHints && selectedMode === 'command'}
                />
                <TypingArea value={currentInput} />
              </div>
            )}

            {/* 終了ボタン */}
            <div className="text-center">
              <button
                onClick={handleBackToMenu}
                className="px-4 py-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                ゲームを中断する
              </button>
            </div>
          </div>
        )}

        {/* 結果画面 */}
        {screen === 'result' && gameResult && (
          <Result
            result={gameResult}
            onRetry={handleStartGame}
            onBackToMenu={handleBackToMenu}
          />
        )}
      </main>
    </div>
  );
}

export default App;
