import { ALL_SHER_IDS, SHAYARI_ANTHOLOGY, STORY_BEATS } from './poetryData';
import type {
  ChoiceOption,
  EndingId,
  GameSessionState,
  HeartDelta,
  HeartMeters,
  SavedProgress,
} from './types';

export const SAVE_STORAGE_KEY = 'aankhein_aur_alfaaz_save_v1';
const SAVE_VERSION = 1;

export function clampMeter(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function applyMeterDelta(meters: HeartMeters, delta: HeartDelta): HeartMeters {
  return {
    ishq: clampMeter(meters.ishq + (delta.ishq ?? 0)),
    dard: clampMeter(meters.dard + (delta.dard ?? 0)),
    sukoon: clampMeter(meters.sukoon + (delta.sukoon ?? 0)),
  };
}

export function addUniqueId(list: string[], id?: string): string[] {
  if (!id || !SHAYARI_ANTHOLOGY[id]) return list;
  if (list.includes(id)) return list;
  return [...list, id];
}

export function createInitialSession(saved?: SavedProgress | null): GameSessionState {
  const firstBeat = STORY_BEATS[0];
  const initialCollected = addUniqueId(
    saved?.collectedSherIds ? [...saved.collectedSherIds] : [],
    firstBeat.eyeSherId,
  );

  return {
    phase: 'title',
    beatIndex: 0,
    meters: { ishq: 25, dard: 10, sukoon: 20 },
    resonance: 0,
    combo: 0,
    bestCombo: saved?.bestCombo ?? 0,
    versesMastered: 0,
    totalPuzzlesAttempted: 0,
    whispersCaught: 0,
    collectedSherIds: initialCollected,
    chosenPathIds: [],
    activeEyeMood: firstBeat.eyeMood,
    pendingChoiceOutcome: null,
    puzzleAttemptsOnCurrentBeat: 0,
    pendingPuzzleFeedback: null,
    endingId: null,
    completedRuns: saved?.completedRuns ?? 0,
  };
}

export function resumeFromSave(saved: SavedProgress): GameSessionState {
  const safeIndex = Math.max(0, Math.min(STORY_BEATS.length - 1, saved.beatIndex));
  const beat = STORY_BEATS[safeIndex];
  const collected = addUniqueId(saved.collectedSherIds, beat.eyeSherId);

  return {
    phase: 'playing',
    beatIndex: safeIndex,
    meters: {
      ishq: clampMeter(saved.meters.ishq),
      dard: clampMeter(saved.meters.dard),
      sukoon: clampMeter(saved.meters.sukoon),
    },
    resonance: Math.max(0, Math.round(saved.resonance)),
    combo: Math.max(0, Math.round(saved.combo)),
    bestCombo: Math.max(0, Math.round(saved.bestCombo)),
    versesMastered: Math.max(0, Math.round(saved.versesMastered)),
    totalPuzzlesAttempted: 0,
    whispersCaught: Math.max(0, Math.round(saved.whispersCaught)),
    collectedSherIds: collected,
    chosenPathIds: [...saved.chosenPathIds],
    activeEyeMood: beat.eyeMood,
    pendingChoiceOutcome: null,
    puzzleAttemptsOnCurrentBeat: 0,
    pendingPuzzleFeedback: null,
    endingId: null,
    completedRuns: Math.max(0, Math.round(saved.completedRuns)),
  };
}

export function evaluateVerseChoice(
  state: GameSessionState,
  selectedWord: string,
  fastBonus: boolean,
): GameSessionState {
  const beat = STORY_BEATS[state.beatIndex];
  if (!beat || beat.kind !== 'verse_puzzle' || !beat.versePuzzle) {
    return state;
  }
  if (state.pendingPuzzleFeedback?.isCorrect) {
    return state;
  }

  const puzzle = beat.versePuzzle;
  const isCorrect =
    selectedWord.trim().toLowerCase() === puzzle.missingWord.trim().toLowerCase();
  const attemptNumber = state.puzzleAttemptsOnCurrentBeat + 1;
  const isFirstTry = attemptNumber === 1;

  if (!isCorrect) {
    return {
      ...state,
      combo: 0,
      puzzleAttemptsOnCurrentBeat: attemptNumber,
      pendingPuzzleFeedback: {
        selectedWord,
        isCorrect: false,
        isFirstTry: false,
        resonanceAwarded: 0,
        note: 'That rhythm slips away—listen closely to the poet’s cadence and try another petal.',
      },
    };
  }

  const nextCombo = isFirstTry ? state.combo + 1 : 1;
  const nextBestCombo = Math.max(state.bestCombo, nextCombo);
  const basePoints = isFirstTry ? 120 : 60;
  const speedPoints = isFirstTry && fastBonus ? 40 : 0;
  const comboPoints = nextCombo * 20;
  const resonanceAwarded = basePoints + speedPoints + comboPoints;

  const delta = isFirstTry ? puzzle.deltaOnMastery : puzzle.deltaOnRetry;
  const collected = addUniqueId(state.collectedSherIds, puzzle.sherId);

  return {
    ...state,
    meters: applyMeterDelta(state.meters, delta),
    resonance: state.resonance + resonanceAwarded,
    combo: nextCombo,
    bestCombo: nextBestCombo,
    versesMastered: state.versesMastered + (isFirstTry ? 1 : 0),
    totalPuzzlesAttempted: state.totalPuzzlesAttempted + 1,
    collectedSherIds: collected,
    puzzleAttemptsOnCurrentBeat: attemptNumber,
    pendingPuzzleFeedback: {
      selectedWord: puzzle.missingWord,
      isCorrect: true,
      isFirstTry,
      resonanceAwarded,
      note: isFirstTry ? puzzle.successNote : puzzle.fallbackNote,
    },
  };
}

export function applyStoryChoice(
  state: GameSessionState,
  choiceId: string,
): GameSessionState {
  const beat = STORY_BEATS[state.beatIndex];
  if (!beat || beat.kind !== 'choice' || !beat.choices) {
    return state;
  }
  if (state.pendingChoiceOutcome) {
    return state;
  }

  const option: ChoiceOption | undefined = beat.choices.find((c) => c.id === choiceId);
  if (!option) return state;

  const collected = addUniqueId(
    addUniqueId(state.collectedSherIds, beat.eyeSherId),
    option.unlockSherId,
  );

  return {
    ...state,
    meters: applyMeterDelta(state.meters, option.delta),
    resonance: state.resonance + 75,
    collectedSherIds: collected,
    chosenPathIds: [...state.chosenPathIds, option.id],
    activeEyeMood: option.eyeMoodAfter,
    pendingChoiceOutcome: {
      responseText: option.responseText,
      zoyaReaction: option.zoyaReaction,
      poetInspiration: option.poetInspiration,
      unlockedSherId: option.unlockSherId,
    },
  };
}

export function applyInterludeResult(
  state: GameSessionState,
  caughtCount: number,
  targetCount: number,
  bonusSherId?: string,
): GameSessionState {
  const clampedCaught = Math.max(0, Math.round(caughtCount));
  const metTarget = clampedCaught >= targetCount;
  const nextCombo = metTarget ? state.combo + 1 : state.combo;
  const nextBestCombo = Math.max(state.bestCombo, nextCombo);
  const gainedResonance = clampedCaught * 35 + (metTarget ? 100 : 0);

  let collected = state.collectedSherIds;
  if (clampedCaught > 0 && bonusSherId) {
    collected = addUniqueId(collected, bonusSherId);
  }

  const delta: HeartDelta = metTarget
    ? { ishq: 10, sukoon: 12 }
    : clampedCaught > 0
      ? { ishq: 5, sukoon: 5 }
      : { dard: 4 };

  const updatedState: GameSessionState = {
    ...state,
    meters: applyMeterDelta(state.meters, delta),
    resonance: state.resonance + gainedResonance,
    combo: nextCombo,
    bestCombo: nextBestCombo,
    whispersCaught: state.whispersCaught + clampedCaught,
    collectedSherIds: collected,
  };

  return advanceBeat(updatedState);
}

export function computeEnding(state: GameSessionState): EndingId {
  const { ishq, dard, sukoon } = state.meters;
  const lastChoice = state.chosenPathIds[state.chosenPathIds.length - 1];

  // Explicit poetic heartbreak if final choice let her go or Dard overwhelmingly dominates
  if (lastChoice === 'ch5_let_go_poetically' || (dard >= 58 && dard > ishq + 5)) {
    return 'hijr';
  }

  // Soulmate resonance if player mastered at least 3 of 4 verse puzzles AND high sukoon + ishq
  if (state.versesMastered >= 3 && ishq >= 75 && sukoon >= 68 && lastChoice !== 'ch5_run_to_her') {
    return 'rooh';
  }

  // Wisaal if player ran to join her on the train or devotion & sukoon are highest
  if (lastChoice === 'ch5_run_to_her' && ishq >= 60) {
    return 'wisaal';
  }

  // Scent of monsoon for balanced tender longing
  if (sukoon >= dard) {
    return 'khushboo';
  }

  return 'hijr';
}

export function advanceBeat(state: GameSessionState): GameSessionState {
  const nextIndex = state.beatIndex + 1;
  if (nextIndex >= STORY_BEATS.length) {
    const endingId = computeEnding(state);
    return {
      ...state,
      phase: 'gameover',
      endingId,
      pendingChoiceOutcome: null,
      pendingPuzzleFeedback: null,
      puzzleAttemptsOnCurrentBeat: 0,
      completedRuns: state.completedRuns + 1,
    };
  }

  const nextBeat = STORY_BEATS[nextIndex];
  const collected = addUniqueId(state.collectedSherIds, nextBeat.eyeSherId);

  return {
    ...state,
    beatIndex: nextIndex,
    activeEyeMood: nextBeat.eyeMood,
    collectedSherIds: collected,
    pendingChoiceOutcome: null,
    pendingPuzzleFeedback: null,
    puzzleAttemptsOnCurrentBeat: 0,
  };
}

export function createSavePayload(
  state: GameSessionState,
  prevUnlockedEndings: EndingId[] = [],
): SavedProgress {
  const unlockedEndings =
    state.endingId && !prevUnlockedEndings.includes(state.endingId)
      ? [...prevUnlockedEndings, state.endingId]
      : [...prevUnlockedEndings];

  return {
    version: SAVE_VERSION,
    beatIndex: state.phase === 'gameover' ? 0 : state.beatIndex,
    meters: state.meters,
    resonance: state.resonance,
    combo: state.combo,
    bestCombo: state.bestCombo,
    versesMastered: state.versesMastered,
    whispersCaught: state.whispersCaught,
    collectedSherIds: state.collectedSherIds,
    chosenPathIds: state.chosenPathIds,
    completedRuns: state.completedRuns,
    unlockedEndings,
  };
}

export function parseSavedProgress(raw: string | null): SavedProgress | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== SAVE_VERSION) {
      return null;
    }
    const collected = Array.isArray(parsed.collectedSherIds)
      ? parsed.collectedSherIds.filter((id): id is string => typeof id === 'string' && ALL_SHER_IDS.includes(id))
      : [];

    return {
      version: SAVE_VERSION,
      beatIndex: typeof parsed.beatIndex === 'number' ? Math.max(0, Math.min(STORY_BEATS.length - 1, Math.floor(parsed.beatIndex))) : 0,
      meters: {
        ishq: clampMeter(parsed.meters?.ishq ?? 25),
        dard: clampMeter(parsed.meters?.dard ?? 10),
        sukoon: clampMeter(parsed.meters?.sukoon ?? 20),
      },
      resonance: typeof parsed.resonance === 'number' ? Math.max(0, Math.round(parsed.resonance)) : 0,
      combo: typeof parsed.combo === 'number' ? Math.max(0, Math.round(parsed.combo)) : 0,
      bestCombo: typeof parsed.bestCombo === 'number' ? Math.max(0, Math.round(parsed.bestCombo)) : 0,
      versesMastered: typeof parsed.versesMastered === 'number' ? Math.max(0, Math.round(parsed.versesMastered)) : 0,
      whispersCaught: typeof parsed.whispersCaught === 'number' ? Math.max(0, Math.round(parsed.whispersCaught)) : 0,
      collectedSherIds: collected,
      chosenPathIds: Array.isArray(parsed.chosenPathIds)
        ? parsed.chosenPathIds.filter((id): id is string => typeof id === 'string')
        : [],
      completedRuns: typeof parsed.completedRuns === 'number' ? Math.max(0, Math.round(parsed.completedRuns)) : 0,
      unlockedEndings: Array.isArray(parsed.unlockedEndings)
        ? (parsed.unlockedEndings.filter((e) =>
            e === 'wisaal' || e === 'khushboo' || e === 'hijr' || e === 'rooh',
          ) as EndingId[])
        : [],
    };
  } catch {
    return null;
  }
}
