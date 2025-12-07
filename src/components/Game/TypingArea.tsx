interface TypingAreaProps {
  value: string;
  placeholder?: string;
}

export function TypingArea({ value, placeholder = 'タイプを開始してください...' }: TypingAreaProps) {
  return (
    <div className="relative">
      <div className="w-full p-4 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-xl font-mono text-xl min-h-[60px] flex items-center">
        {value ? (
          <span className="text-gray-900 dark:text-white">{value}</span>
        ) : (
          <span className="text-gray-400">{placeholder}</span>
        )}
        <span className="animate-pulse ml-0.5 text-blue-500">|</span>
      </div>
      <p className="mt-2 text-sm text-gray-500 text-center">
        キーボードで入力してください（自動で次へ進みます）
      </p>
    </div>
  );
}
