import type { GameMode, ModeInfo } from '../../types';

interface ModeCardProps {
  mode: ModeInfo;
  isSelected: boolean;
  onClick: (mode: GameMode) => void;
}

export function ModeCard({ mode, isSelected, onClick }: ModeCardProps) {
  return (
    <button
      onClick={() => onClick(mode.id)}
      className={`mode-card p-6 rounded-xl border-2 text-left transition-all ${
        isSelected
          ? `border-${mode.color}-500 bg-${mode.color}-50 dark:bg-${mode.color}-900/20`
          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
      }`}
    >
      <div className="text-4xl mb-3">{mode.icon}</div>
      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{mode.name}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{mode.description}</p>
    </button>
  );
}

export const MODES: ModeInfo[] = [
  {
    id: 'classic',
    name: 'Classic',
    description: '英単語・プログラミング用語を練習',
    icon: '⌨️',
    color: 'blue',
  },
  {
    id: 'command',
    name: 'Command',
    description: 'Git・SQL・ターミナルコマンドを練習',
    icon: '💻',
    color: 'green',
  },
  {
    id: 'sentence',
    name: 'Sentence',
    description: 'コメント・エラーメッセージなど短文を練習',
    icon: '📝',
    color: 'purple',
  },
];
