interface WordDisplayProps {
  text: string;
  currentInput: string;
  description?: string;
  showHint?: boolean;
}

export function WordDisplay({ text, currentInput, description, showHint = false }: WordDisplayProps) {
  return (
    <div className="text-center">
      {/* 出題テキスト */}
      <div className="mb-6 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl">
        <div className="font-mono text-2xl md:text-3xl tracking-wide">
          {text.split('').map((char, index) => {
            let className = 'char-pending';
            
            if (index < currentInput.length) {
              className = currentInput[index] === char ? 'char-correct' : 'char-incorrect';
            } else if (index === currentInput.length) {
              className = 'char-current char-pending';
            }

            return (
              <span key={index} className={className}>
                {char === ' ' ? '\u00A0' : char}
              </span>
            );
          })}
        </div>
      </div>

      {/* ヒント表示 */}
      {showHint && description && (
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
          <span className="text-blue-600 dark:text-blue-400">💡 {description}</span>
        </div>
      )}
    </div>
  );
}
