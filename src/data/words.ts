import type { WordItem, CommandItem, SentenceItem } from '../types';

// Classic モード - Easy
export const classicEasy: WordItem[] = [
  { id: 'w1', text: 'cat', difficulty: 'easy' },
  { id: 'w2', text: 'dog', difficulty: 'easy' },
  { id: 'w3', text: 'run', difficulty: 'easy' },
  { id: 'w4', text: 'code', difficulty: 'easy' },
  { id: 'w5', text: 'git', difficulty: 'easy' },
  { id: 'w6', text: 'npm', difficulty: 'easy' },
  { id: 'w7', text: 'css', difficulty: 'easy' },
  { id: 'w8', text: 'html', difficulty: 'easy' },
  { id: 'w9', text: 'api', difficulty: 'easy' },
  { id: 'w10', text: 'app', difficulty: 'easy' },
  { id: 'w11', text: 'web', difficulty: 'easy' },
  { id: 'w12', text: 'bug', difficulty: 'easy' },
  { id: 'w13', text: 'fix', difficulty: 'easy' },
  { id: 'w14', text: 'add', difficulty: 'easy' },
  { id: 'w15', text: 'new', difficulty: 'easy' },
];

// Classic モード - Medium
export const classicMedium: WordItem[] = [
  { id: 'm1', text: 'function', difficulty: 'medium' },
  { id: 'm2', text: 'promise', difficulty: 'medium' },
  { id: 'm3', text: 'console', difficulty: 'medium' },
  { id: 'm4', text: 'export', difficulty: 'medium' },
  { id: 'm5', text: 'import', difficulty: 'medium' },
  { id: 'm6', text: 'return', difficulty: 'medium' },
  { id: 'm7', text: 'string', difficulty: 'medium' },
  { id: 'm8', text: 'number', difficulty: 'medium' },
  { id: 'm9', text: 'object', difficulty: 'medium' },
  { id: 'm10', text: 'array', difficulty: 'medium' },
  { id: 'm11', text: 'boolean', difficulty: 'medium' },
  { id: 'm12', text: 'interface', difficulty: 'medium' },
  { id: 'm13', text: 'component', difficulty: 'medium' },
  { id: 'm14', text: 'useState', difficulty: 'medium' },
  { id: 'm15', text: 'useEffect', difficulty: 'medium' },
];

// Classic モード - Hard
export const classicHard: WordItem[] = [
  { id: 'h1', text: 'asynchronous', difficulty: 'hard' },
  { id: 'h2', text: 'authentication', difficulty: 'hard' },
  { id: 'h3', text: 'configuration', difficulty: 'hard' },
  { id: 'h4', text: 'middleware', difficulty: 'hard' },
  { id: 'h5', text: 'implementation', difficulty: 'hard' },
  { id: 'h6', text: 'dependency', difficulty: 'hard' },
  { id: 'h7', text: 'optimization', difficulty: 'hard' },
  { id: 'h8', text: 'refactoring', difficulty: 'hard' },
  { id: 'h9', text: 'infrastructure', difficulty: 'hard' },
  { id: 'h10', text: 'serialization', difficulty: 'hard' },
  { id: 'h11', text: 'polymorphism', difficulty: 'hard' },
  { id: 'h12', text: 'encapsulation', difficulty: 'hard' },
  { id: 'h13', text: 'inheritance', difficulty: 'hard' },
  { id: 'h14', text: 'abstraction', difficulty: 'hard' },
  { id: 'h15', text: 'architecture', difficulty: 'hard' },
];

// Command モード - Git
export const gitCommands: CommandItem[] = [
  { id: 'git1', text: 'git init', category: 'git', description: '新しいGitリポジトリを初期化', difficulty: 'easy' },
  { id: 'git2', text: 'git add .', category: 'git', description: '全ての変更をステージング', difficulty: 'easy' },
  { id: 'git3', text: 'git status', category: 'git', description: '作業ディレクトリの状態を表示', difficulty: 'easy' },
  { id: 'git4', text: 'git commit -m "message"', category: 'git', description: 'メッセージ付きでコミット', difficulty: 'medium' },
  { id: 'git5', text: 'git push origin main', category: 'git', description: 'mainブランチをリモートにプッシュ', difficulty: 'medium' },
  { id: 'git6', text: 'git pull origin main', category: 'git', description: 'リモートから最新を取得', difficulty: 'medium' },
  { id: 'git7', text: 'git checkout -b feature/new-branch', category: 'git', description: '新しいブランチを作成して切り替え', difficulty: 'hard' },
  { id: 'git8', text: 'git rebase -i HEAD~3', category: 'git', description: '直近3コミットをインタラクティブにリベース', difficulty: 'hard' },
  { id: 'git9', text: 'git stash pop', category: 'git', description: 'スタッシュした変更を適用', difficulty: 'medium' },
  { id: 'git10', text: 'git merge --no-ff develop', category: 'git', description: 'no-ffオプションでマージ', difficulty: 'hard' },
];

// Command モード - SQL
export const sqlCommands: CommandItem[] = [
  { id: 'sql1', text: 'SELECT * FROM users;', category: 'sql', description: 'usersテーブルの全データを取得', difficulty: 'easy' },
  { id: 'sql2', text: 'SELECT id, name FROM users WHERE active = true;', category: 'sql', description: 'アクティブユーザーのID・名前を取得', difficulty: 'medium' },
  { id: 'sql3', text: 'INSERT INTO users (name, email) VALUES (\'John\', \'john@example.com\');', category: 'sql', description: '新しいユーザーを挿入', difficulty: 'hard' },
  { id: 'sql4', text: 'UPDATE users SET status = \'active\' WHERE id = 1;', category: 'sql', description: 'ユーザーのステータスを更新', difficulty: 'medium' },
  { id: 'sql5', text: 'DELETE FROM users WHERE id = 1;', category: 'sql', description: 'ユーザーを削除', difficulty: 'easy' },
];

// Command モード - Terminal
export const terminalCommands: CommandItem[] = [
  { id: 'term1', text: 'cd ~/projects', category: 'terminal', description: 'projectsディレクトリに移動', difficulty: 'easy' },
  { id: 'term2', text: 'ls -la', category: 'terminal', description: '詳細なファイル一覧を表示', difficulty: 'easy' },
  { id: 'term3', text: 'mkdir -p src/components', category: 'terminal', description: 'ディレクトリを再帰的に作成', difficulty: 'medium' },
  { id: 'term4', text: 'rm -rf node_modules', category: 'terminal', description: 'node_modulesを削除', difficulty: 'medium' },
  { id: 'term5', text: 'chmod +x script.sh', category: 'terminal', description: 'スクリプトに実行権限を付与', difficulty: 'medium' },
  { id: 'term6', text: 'grep -r "TODO" ./src', category: 'terminal', description: 'srcディレクトリ内でTODOを検索', difficulty: 'hard' },
  { id: 'term7', text: 'find . -name "*.ts" -type f', category: 'terminal', description: 'TypeScriptファイルを検索', difficulty: 'hard' },
];

// Command モード - npm
export const npmCommands: CommandItem[] = [
  { id: 'npm1', text: 'npm install', category: 'npm', description: '依存関係をインストール', difficulty: 'easy' },
  { id: 'npm2', text: 'npm run build', category: 'npm', description: 'プロジェクトをビルド', difficulty: 'easy' },
  { id: 'npm3', text: 'npm run dev', category: 'npm', description: '開発サーバーを起動', difficulty: 'easy' },
  { id: 'npm4', text: 'npm test -- --coverage', category: 'npm', description: 'カバレッジ付きでテスト実行', difficulty: 'medium' },
  { id: 'npm5', text: 'npx create-react-app my-app', category: 'npm', description: 'Reactアプリを作成', difficulty: 'medium' },
  { id: 'npm6', text: 'npm install -D typescript @types/react', category: 'npm', description: 'TypeScriptを開発依存としてインストール', difficulty: 'hard' },
];

// Command モード - Docker
export const dockerCommands: CommandItem[] = [
  { id: 'docker1', text: 'docker build -t myapp .', category: 'docker', description: 'Dockerイメージをビルド', difficulty: 'medium' },
  { id: 'docker2', text: 'docker run -p 3000:3000 myapp', category: 'docker', description: 'コンテナをポートマッピングして起動', difficulty: 'medium' },
  { id: 'docker3', text: 'docker-compose up -d', category: 'docker', description: 'バックグラウンドでコンテナを起動', difficulty: 'medium' },
  { id: 'docker4', text: 'docker exec -it container_name bash', category: 'docker', description: 'コンテナ内でbashを起動', difficulty: 'hard' },
  { id: 'docker5', text: 'docker ps -a', category: 'docker', description: '全てのコンテナを表示', difficulty: 'easy' },
];

// Sentence モード - コメント
export const commentSentences: SentenceItem[] = [
  { id: 'sent1', text: '// This function handles user authentication.', category: 'comment', difficulty: 'easy' },
  { id: 'sent2', text: '/* TODO: Refactor this logic for better performance */', category: 'comment', difficulty: 'medium' },
  { id: 'sent3', text: '// Returns true if the user is logged in', category: 'comment', difficulty: 'easy' },
  { id: 'sent4', text: '/** @param {string} name - The user name */', category: 'comment', difficulty: 'hard' },
];

// Sentence モード - エラーメッセージ
export const errorSentences: SentenceItem[] = [
  { id: 'err1', text: 'Cannot read property \'length\' of undefined', category: 'error', difficulty: 'medium' },
  { id: 'err2', text: 'Module not found: Error: Can\'t resolve \'./components/Header\'', category: 'error', difficulty: 'hard' },
  { id: 'err3', text: 'TypeError: fetch is not a function', category: 'error', difficulty: 'medium' },
  { id: 'err4', text: 'SyntaxError: Unexpected token', category: 'error', difficulty: 'easy' },
];

// Sentence モード - コミットメッセージ
export const commitSentences: SentenceItem[] = [
  { id: 'commit1', text: 'feat: add user authentication feature', category: 'commit', difficulty: 'easy' },
  { id: 'commit2', text: 'fix: resolve memory leak in useEffect hook', category: 'commit', difficulty: 'medium' },
  { id: 'commit3', text: 'docs: update README with installation guide', category: 'commit', difficulty: 'medium' },
  { id: 'commit4', text: 'refactor: extract common logic to utils', category: 'commit', difficulty: 'medium' },
  { id: 'commit5', text: 'chore: update dependencies to latest versions', category: 'commit', difficulty: 'medium' },
];

// 難易度別に単語を取得
export function getClassicWords(difficulty: 'easy' | 'medium' | 'hard'): WordItem[] {
  switch (difficulty) {
    case 'easy': return classicEasy;
    case 'medium': return classicMedium;
    case 'hard': return classicHard;
  }
}

// 全コマンドを取得
export function getAllCommands(): CommandItem[] {
  return [...gitCommands, ...sqlCommands, ...terminalCommands, ...npmCommands, ...dockerCommands];
}

// 難易度別にコマンドを取得
export function getCommandsByDifficulty(difficulty: 'easy' | 'medium' | 'hard'): CommandItem[] {
  return getAllCommands().filter(cmd => cmd.difficulty === difficulty);
}

// 全センテンスを取得
export function getAllSentences(): SentenceItem[] {
  return [...commentSentences, ...errorSentences, ...commitSentences];
}

// 難易度別にセンテンスを取得
export function getSentencesByDifficulty(difficulty: 'easy' | 'medium' | 'hard'): SentenceItem[] {
  return getAllSentences().filter(s => s.difficulty === difficulty);
}

// 配列をシャッフル
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
