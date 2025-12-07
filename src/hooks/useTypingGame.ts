import { useState, useEffect, useCallback } from 'react';
import type { GameMode, Difficulty, GameStatus, GameResult } from '../types';
import {
  getClassicWords,
  getCommandsByDifficulty,
  getSentencesByDifficulty,
  shuffleArray,
} from '../data/words';

interface UseTypingGameProps {
  mode: GameMode;
  difficulty: Difficulty;
  timeLimit: number;
}

interface TypingGameState {
  status: GameStatus;
  currentIndex: number;
  currentInput: string;
  items: { id: string; text: string; description?: string }[];
  correctCount: number;
  incorrectCount: number;
  totalCharacters: number;
  correctCharacters: number;
  startTime: number | null;
  timeRemaining: number;
}

export function useTypingGame({ mode, difficulty, timeLimit }: UseTypingGameProps) {
  const [state, setState] = useState<TypingGameState>({
    status: 'idle',
    currentIndex: 0,
    currentInput: '',
    items: [],
    correctCount: 0,
    incorrectCount: 0,
    totalCharacters: 0,
    correctCharacters: 0,
    startTime: null,
    timeRemaining: timeLimit,
  });

  // ゲームアイテムを取得
  const loadItems = useCallback(() => {
    let items: { id: string; text: string; description?: string }[] = [];

    switch (mode) {
      case 'classic':
        items = getClassicWords(difficulty).map(w => ({ id: w.id, text: w.text }));
        break;
      case 'command':
        items = getCommandsByDifficulty(difficulty).map(c => ({
          id: c.id,
          text: c.text,
          description: c.description,
        }));
        break;
      case 'sentence':
        items = getSentencesByDifficulty(difficulty).map(s => ({ id: s.id, text: s.text }));
        break;
    }

    return shuffleArray(items).slice(0, 15); // 15問出題
  }, [mode, difficulty]);

  // ゲーム開始
  const startGame = useCallback(() => {
    const items = loadItems();
    setState({
      status: 'playing',
      currentIndex: 0,
      currentInput: '',
      items,
      correctCount: 0,
      incorrectCount: 0,
      totalCharacters: 0,
      correctCharacters: 0,
      startTime: Date.now(),
      timeRemaining: timeLimit,
    });
  }, [loadItems, timeLimit]);

  // ゲームリセット
  const resetGame = useCallback(() => {
    setState({
      status: 'idle',
      currentIndex: 0,
      currentInput: '',
      items: [],
      correctCount: 0,
      incorrectCount: 0,
      totalCharacters: 0,
      correctCharacters: 0,
      startTime: null,
      timeRemaining: timeLimit,
    });
  }, [timeLimit]);

  // 入力処理
  const handleInput = useCallback((input: string) => {
    if (state.status !== 'playing') return;

    const currentItem = state.items[state.currentIndex];
    if (!currentItem) return;

    setState(prev => ({ ...prev, currentInput: input }));

    // 正解判定
    if (input === currentItem.text) {
      const isLastItem = state.currentIndex >= state.items.length - 1;

      setState(prev => {
        const newState = {
          ...prev,
          correctCount: prev.correctCount + 1,
          totalCharacters: prev.totalCharacters + currentItem.text.length,
          correctCharacters: prev.correctCharacters + currentItem.text.length,
          currentInput: '',
          currentIndex: prev.currentIndex + 1,
        };

        if (isLastItem) {
          newState.status = 'finished';
        }

        return newState;
      });
    }
  }, [state.status, state.items, state.currentIndex]);

  // タイマー
  useEffect(() => {
    if (state.status !== 'playing') return;

    const timer = setInterval(() => {
      setState(prev => {
        const newTimeRemaining = prev.timeRemaining - 1;
        if (newTimeRemaining <= 0) {
          return { ...prev, timeRemaining: 0, status: 'finished' };
        }
        return { ...prev, timeRemaining: newTimeRemaining };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [state.status]);

  // 結果計算
  const getResult = useCallback((): GameResult | null => {
    if (state.status !== 'finished' || !state.startTime) return null;

    const timeElapsed = Math.max(1, timeLimit - state.timeRemaining);
    const wpm = Math.round((state.correctCharacters / 5) / (timeElapsed / 60));
    const accuracy = state.totalCharacters > 0
      ? Math.round((state.correctCharacters / state.totalCharacters) * 100)
      : 0;

    return {
      mode,
      difficulty,
      totalWords: state.items.length,
      correctWords: state.correctCount,
      totalCharacters: state.totalCharacters,
      correctCharacters: state.correctCharacters,
      timeElapsed,
      wpm,
      accuracy,
      timestamp: new Date(),
    };
  }, [state, mode, difficulty, timeLimit]);

  const currentItem = state.items[state.currentIndex];

  return {
    status: state.status,
    currentItem,
    currentInput: state.currentInput,
    currentIndex: state.currentIndex,
    totalItems: state.items.length,
    correctCount: state.correctCount,
    timeRemaining: state.timeRemaining,
    startGame,
    resetGame,
    handleInput,
    getResult,
  };
}
