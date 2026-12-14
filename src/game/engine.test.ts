import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceBeat,
  applyInterludeResult,
  applyStoryChoice,
  clampMeter,
  computeEnding,
  createInitialSession,
  createSavePayload,
  evaluateVerseChoice,
  parseSavedProgress,
  resumeFromSave,
} from './engine';
import { STORY_BEATS } from './poetryData';

test('clampMeter bounds heart meters cleanly between 0 and 100', () => {
  assert.equal(clampMeter(-15), 0);
  assert.equal(clampMeter(42.6), 43);
  assert.equal(clampMeter(150), 100);
  assert.equal(clampMeter(Number.NaN), 0);
});

test('verse-weaving puzzle awards first-try mastery bonus and unlocks sher', () => {
  let state = createInitialSession();
  // Advance from ch1_intro (index 0) to ch1_puzzle (index 1)
  state = advanceBeat(state);
  assert.equal(STORY_BEATS[state.beatIndex].id, 'ch1_puzzle');

  // Wrong answer resets combo and prompts retry without advancing
  const wrong = evaluateVerseChoice(state, 'chaandni', true);
  assert.equal(wrong.pendingPuzzleFeedback?.isCorrect, false);
  assert.equal(wrong.combo, 0);
  assert.equal(wrong.versesMastered, 0);

  // First-try correct answer on fresh state gives mastery + speed bonus
  const mastered = evaluateVerseChoice(state, 'khushboo', true);
  assert.equal(mastered.pendingPuzzleFeedback?.isCorrect, true);
  assert.equal(mastered.pendingPuzzleFeedback?.isFirstTry, true);
  assert.equal(mastered.versesMastered, 1);
  assert.equal(mastered.combo, 1);
  assert.equal(mastered.resonance, 180); // 120 base + 40 speed + 20 combo
  assert.ok(mastered.collectedSherIds.includes('parveen_khushboo'));
});

test('story choice updates heart meters, eye mood, and collects unlocked sher', () => {
  let state = createInitialSession();
  state = advanceBeat(state); // ch1_puzzle
  state = advanceBeat(state); // ch1_choice
  assert.equal(STORY_BEATS[state.beatIndex].id, 'ch1_choice');

  const initialIshq = state.meters.ishq;
  const afterChoice = applyStoryChoice(state, 'ch1_devotion');

  assert.ok(afterChoice.meters.ishq > initialIshq);
  assert.equal(afterChoice.activeEyeMood, 'warmth');
  assert.ok(afterChoice.pendingChoiceOutcome !== null);
  assert.ok(afterChoice.collectedSherIds.includes('parveen_chashm'));
  assert.deepEqual(afterChoice.chosenPathIds, ['ch1_devotion']);
});

test('raindrop/firefly interlude awards whispers, unlocks bonus sher, and advances beat', () => {
  const interludeIndex = STORY_BEATS.findIndex((b) => b.id === 'ch2_interlude');
  assert.ok(interludeIndex > 0);

  const state = {
    ...createInitialSession(),
    phase: 'playing' as const,
    beatIndex: interludeIndex,
  };

  const after = applyInterludeResult(state, 6, 6, 'faraz_door');
  assert.equal(after.beatIndex, interludeIndex + 1);
  assert.equal(after.whispersCaught, 6);
  assert.ok(after.resonance >= 310); // 6*35 + 100
  assert.ok(after.collectedSherIds.includes('faraz_door'));
});

test('computeEnding resolves all four distinct poetic endings deterministically', () => {
  const base = createInitialSession();

  assert.equal(
    computeEnding({
      ...base,
      meters: { ishq: 85, dard: 20, sukoon: 80 },
      chosenPathIds: ['ch5_run_to_her'],
    }),
    'wisaal',
  );

  assert.equal(
    computeEnding({
      ...base,
      meters: { ishq: 82, dard: 18, sukoon: 74 },
      versesMastered: 3,
      chosenPathIds: ['ch5_promise_return'],
    }),
    'rooh',
  );

  assert.equal(
    computeEnding({
      ...base,
      meters: { ishq: 58, dard: 25, sukoon: 55 },
      versesMastered: 1,
      chosenPathIds: ['ch5_promise_return'],
    }),
    'khushboo',
  );

  assert.equal(
    computeEnding({
      ...base,
      meters: { ishq: 50, dard: 72, sukoon: 30 },
      chosenPathIds: ['ch5_let_go_poetically'],
    }),
    'hijr',
  );
});

test('save serialization round-trips safely and rejects corrupted input', () => {
  let state = createInitialSession();
  state = advanceBeat(state);
  state = evaluateVerseChoice(state, 'khushboo', true);
  const payload = createSavePayload(state, ['wisaal']);
  const serialized = JSON.stringify(payload);

  const restored = parseSavedProgress(serialized);
  assert.ok(restored !== null);
  assert.equal(restored.beatIndex, 1);
  assert.equal(restored.versesMastered, 1);
  assert.deepEqual(restored.unlockedEndings, ['wisaal']);

  const resumedSession = resumeFromSave(restored);
  assert.equal(resumedSession.phase, 'playing');
  assert.equal(resumedSession.beatIndex, 1);
  assert.ok(resumedSession.collectedSherIds.includes('parveen_khushboo'));

  assert.equal(parseSavedProgress('{bad json'), null);
  assert.equal(parseSavedProgress(null), null);
});
