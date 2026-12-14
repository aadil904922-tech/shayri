export type PoetId = 'ghalib' | 'faraz' | 'parveen' | 'jaun';

export type EyeMood = 'monsoon' | 'warmth' | 'longing' | 'heartbreak' | 'dawn';

export type SceneArtId =
  | 'courtyard'
  | 'rooftop'
  | 'letters'
  | 'station';

export type GamePhase = 'title' | 'playing' | 'paused' | 'gameover';

export type EndingId = 'wisaal' | 'khushboo' | 'hijr' | 'rooh';

export interface PoetProfile {
  id: PoetId;
  name: string;
  urduName: string;
  motif: string;
  accentHex: string;
}

export interface Sher {
  id: string;
  poet: PoetId;
  urduLine1: string;
  urduLine2: string;
  hinglishLine1: string;
  hinglishLine2: string;
  translation: string;
  mood: EyeMood;
  unlockHint?: string;
}

export interface HeartDelta {
  ishq?: number;
  dard?: number;
  sukoon?: number;
}

export interface ChoiceOption {
  id: string;
  label: string;
  poetInspiration: PoetId;
  toneTag: string;
  responseText: string;
  zoyaReaction: string;
  eyeMoodAfter: EyeMood;
  delta: HeartDelta;
  unlockSherId?: string;
}

export interface VersePuzzleConfig {
  sherId: string;
  promptLine1: string;
  promptLine2WithBlank: string;
  urduPromptWithBlank: string;
  missingWord: string;
  missingWordUrdu: string;
  options: Array<{
    word: string;
    urdu: string;
    hint: string;
  }>;
  successNote: string;
  fallbackNote: string;
  deltaOnMastery: HeartDelta;
  deltaOnRetry: HeartDelta;
}

export interface RainInterludeConfig {
  title: string;
  subtitle: string;
  theme: 'fireflies' | 'raindrops';
  durationSec: number;
  targetCount: number;
  words: Array<{
    hinglish: string;
    urdu: string;
    poet: PoetId;
  }>;
  bonusSherId: string;
}

export interface StoryBeat {
  id: string;
  chapterNumber: number;
  chapterTitle: string;
  chapterUrdu: string;
  sceneArt: SceneArtId;
  eyeMood: EyeMood;
  featuredPoet: PoetId;
  eyeSherId: string;
  speaker: 'Narrator' | 'Zoya' | 'You' | 'Whispers';
  prose: string;
  subProse?: string;
  kind: 'dialogue' | 'verse_puzzle' | 'choice' | 'rain_interlude';
  versePuzzle?: VersePuzzleConfig;
  choices?: ChoiceOption[];
  rainInterlude?: RainInterludeConfig;
}

export interface EndingDefinition {
  id: EndingId;
  title: string;
  urduTitle: string;
  subtitle: string;
  poet: PoetId;
  sherId: string;
  epilogue: string;
  eyeMood: EyeMood;
  sceneArt: SceneArtId;
}

export interface HeartMeters {
  ishq: number;
  dard: number;
  sukoon: number;
}

export interface ChoiceOutcomeBanner {
  responseText: string;
  zoyaReaction: string;
  poetInspiration: PoetId;
  unlockedSherId?: string;
}

export interface PuzzleFeedback {
  selectedWord: string;
  isCorrect: boolean;
  isFirstTry: boolean;
  resonanceAwarded: number;
  note: string;
}

export interface GameSessionState {
  phase: GamePhase;
  beatIndex: number;
  meters: HeartMeters;
  resonance: number;
  combo: number;
  bestCombo: number;
  versesMastered: number;
  totalPuzzlesAttempted: number;
  whispersCaught: number;
  collectedSherIds: string[];
  chosenPathIds: string[];
  activeEyeMood: EyeMood;
  pendingChoiceOutcome: ChoiceOutcomeBanner | null;
  puzzleAttemptsOnCurrentBeat: number;
  pendingPuzzleFeedback: PuzzleFeedback | null;
  endingId: EndingId | null;
  completedRuns: number;
}

export interface SavedProgress {
  version: number;
  beatIndex: number;
  meters: HeartMeters;
  resonance: number;
  combo: number;
  bestCombo: number;
  versesMastered: number;
  whispersCaught: number;
  collectedSherIds: string[];
  chosenPathIds: string[];
  completedRuns: number;
  unlockedEndings: EndingId[];
}
