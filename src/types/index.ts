// ゲームモード
export type GameMode = 'classic' | 'command' | 'sentence';

// 難易度
export type Difficulty = 'easy' | 'medium' | 'hard';

// 単語アイテム（Classic モード用）
export interface WordItem {
  id: string;
  text: string;
  reading?: string; // 日本語の場合のローマ字
  difficulty: Difficulty;
  category?: string;
}

// コマンドアイテム（Command モード用）
export interface CommandItem {
  id: string;
  text: string;
  category: 'git' | 'sql' | 'terminal' | 'npm' | 'docker' | 'project';
  description?: string;
  difficulty: Difficulty;
}

// 文アイテム（Sentence モード用）
export interface SentenceItem {
  id: string;
  text: string;
  category: 'comment' | 'error' | 'commit' | 'technical';
  difficulty: Difficulty;
}

// 統一的なゲームアイテム
export type GameItem = WordItem | CommandItem | SentenceItem;

// ゲーム状態
export type GameStatus = 'idle' | 'playing' | 'paused' | 'finished';

// ゲーム結果
export interface GameResult {
  mode: GameMode;
  difficulty: Difficulty;
  totalWords: number;
  correctWords: number;
  totalCharacters: number;
  correctCharacters: number;
  timeElapsed: number; // 秒
  wpm: number;
  accuracy: number; // %
  timestamp: Date;
}

// ゲーム設定
export interface GameSettings {
  mode: GameMode;
  difficulty: Difficulty;
  timeLimit: number; // 秒
  showHints: boolean;
}

// ユーザー設定
export interface UserSettings {
  theme: 'light' | 'dark' | 'system';
  soundEnabled: boolean;
  showHints: boolean;
  timerDuration: number;
  preferredMode: GameMode;
}

// モード情報
export interface ModeInfo {
  id: GameMode;
  name: string;
  description: string;
  icon: string;
  color: string;
}
