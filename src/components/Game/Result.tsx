import type { GameResult } from '../../types';

interface ResultProps {
  result: GameResult;
  onRetry: () => void;
  onBackToMenu: () => void;
}

export function Result({ result, onRetry, onBackToMenu }: ResultProps) {
  const getModeLabel = (mode: string) => {
    switch (mode) {
      case 'classic': return 'Classic';
      case 'command': return 'Command';
      case 'sentence': return 'Sentence';
      default: return mode;
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'Easy';
      case 'medium': return 'Medium';
      case 'hard': return 'Hard';
      default: return difficulty;
    }
  };

  return (
    <div className="max-w-md mx-auto text-center">
      <h2 className="text-4xl font-bold mb-2">🎉 Game Complete!</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        {getModeLabel(result.mode)} Mode - {getDifficultyLabel(result.difficulty)}
      </p>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg mb-8">
        <div className="grid grid-cols-2 gap-6">
          {/* WPM */}
          <div className="text-center">
            <p className="text-gray-500 text-sm mb-1">WPM</p>
            <p className="text-4xl font-bold text-blue-600">{result.wpm}</p>
          </div>

          {/* 正確性 */}
          <div className="text-center">
            <p className="text-gray-500 text-sm mb-1">Accuracy</p>
            <p className="text-4xl font-bold text-green-600">{result.accuracy}%</p>
          </div>

          {/* 正解数 */}
          <div className="text-center">
            <p className="text-gray-500 text-sm mb-1">Words</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {result.correctWords}/{result.totalWords}
            </p>
          </div>

          {/* 時間 */}
          <div className="text-center">
            <p className="text-gray-500 text-sm mb-1">Time</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {Math.floor(result.timeElapsed / 60)}:{String(result.timeElapsed % 60).padStart(2, '0')}
            </p>
          </div>
        </div>

        {/* 評価 */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          {result.wpm >= 60 && result.accuracy >= 95 ? (
            <p className="text-xl text-yellow-500">🏆 Excellent!</p>
          ) : result.wpm >= 40 && result.accuracy >= 85 ? (
            <p className="text-xl text-green-500">👍 Good Job!</p>
          ) : (
            <p className="text-xl text-blue-500">💪 Keep Practicing!</p>
          )}
        </div>
      </div>

      {/* ボタン */}
      <div className="flex gap-4 justify-center">
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 transition-colors"
        >
          もう一度
        </button>
        <button
          onClick={onBackToMenu}
          className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-bold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          メニューに戻る
        </button>
      </div>
    </div>
  );
}
