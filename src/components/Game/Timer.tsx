interface TimerProps {
  timeRemaining: number;
  totalTime: number;
}

export function Timer({ timeRemaining, totalTime }: TimerProps) {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const percentage = (timeRemaining / totalTime) * 100;

  const isLow = timeRemaining <= 10;

  return (
    <div className="flex items-center gap-3">
      <span className="text-2xl">⏱️</span>
      <div className="flex-1">
        <div className="flex justify-between mb-1">
          <span className={`font-mono text-xl font-bold ${isLow ? 'text-red-500' : 'text-gray-900 dark:text-white'}`}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-1000 ${isLow ? 'bg-red-500' : 'bg-blue-500'}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
