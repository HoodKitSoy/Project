import { useEffect, useCallback } from 'react';

interface UseKeyboardProps {
  onInput: (input: string) => void;
  currentInput: string;
  enabled: boolean;
}

export function useKeyboard({ onInput, currentInput, enabled }: UseKeyboardProps) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return;

      // 特殊キーの処理
      if (event.key === 'Backspace') {
        event.preventDefault();
        onInput(currentInput.slice(0, -1));
        return;
      }

      // Enterキーは無視（単語完了は自動判定）
      if (event.key === 'Enter') {
        event.preventDefault();
        return;
      }

      // Ctrl/Cmd + キーの組み合わせは無視
      if (event.ctrlKey || event.metaKey) {
        return;
      }

      // Tab, Escapeなどは無視
      if (event.key === 'Tab' || event.key === 'Escape') {
        event.preventDefault();
        return;
      }

      // 通常の文字入力
      if (event.key.length === 1) {
        event.preventDefault();
        onInput(currentInput + event.key);
      }
    },
    [enabled, onInput, currentInput]
  );

  useEffect(() => {
    if (enabled) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [enabled, handleKeyDown]);
}
