interface HeaderProps {
  onReset?: () => void;
  showBackButton?: boolean;
}

export function Header({ onReset, showBackButton = false }: HeaderProps) {
  return (
    <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-3">
        {showBackButton && onReset && (
          <button
            onClick={onReset}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            ← 戻る
          </button>
        )}
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          ⌨️ TypeRush
        </h1>
      </div>
      <div className="text-sm text-gray-500">
        業務対応タイピングゲーム
      </div>
    </header>
  );
}
