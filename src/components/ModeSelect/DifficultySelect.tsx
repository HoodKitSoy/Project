import type { Difficulty } from '../../types';

interface DifficultySelectProps {
  selected: Difficulty;
  onChange: (difficulty: Difficulty) => void;
}

const difficulties: { id: Difficulty; label: string; description: string }[] = [
  { id: 'easy', label: 'Easy', description: '初心者向け' },
  { id: 'medium', label: 'Medium', description: '標準' },
  { id: 'hard', label: 'Hard', description: '上級者向け' },
];

export function DifficultySelect({ selected, onChange }: DifficultySelectProps) {
  return (
    <div className="flex gap-3">
      {difficulties.map((diff) => (
        <button
          key={diff.id}
          onClick={() => onChange(diff.id)}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            selected === diff.id
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          {diff.label}
        </button>
      ))}
    </div>
  );
}
