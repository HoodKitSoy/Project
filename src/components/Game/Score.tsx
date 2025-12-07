interface ScoreProps {
  correctCount: number;
  totalCount: number;
  currentIndex: number;
}

export function Score({ correctCount, totalCount, currentIndex }: ScoreProps) {
  const progress = totalCount > 0 ? ((currentIndex) / totalCount) * 100 : 0;

  return (
    <div className="flex items-center gap-6">
      {/* 進捗 */}
      <div className="flex items-center gap-2">
        <span className="text-2xl">📊</span>
        <span className="font-bold text-gray-900 dark:text-white">
          {currentIndex} / {totalCount}
        </span>
      </div>

      {/* 正解数 */}
      <div className="flex items-center gap-2">
        <span className="text-2xl">✅</span>
        <span className="font-bold text-green-600">
          {correctCount} 正解
        </span>
      </div>

      {/* プログレスバー */}
      <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-green-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
