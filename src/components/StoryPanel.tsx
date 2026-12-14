import { useEffect, useState } from 'react';
import { POETS, SHAYARI_ANTHOLOGY } from '../game/poetryData';
import type {
  ChoiceOutcomeBanner,
  PuzzleFeedback,
  StoryBeat,
} from '../game/types';

interface StoryPanelProps {
  beat: StoryBeat;
  pendingChoiceOutcome: ChoiceOutcomeBanner | null;
  pendingPuzzleFeedback: PuzzleFeedback | null;
  onContinue: () => void;
  onSolveVerse: (word: string, fastBonus: boolean) => void;
  onSelectChoice: (choiceId: string) => void;
}

const BONUS_WINDOW_MS = 14000;

export function StoryPanel({
  beat,
  pendingChoiceOutcome,
  pendingPuzzleFeedback,
  onContinue,
  onSolveVerse,
  onSelectChoice,
}: StoryPanelProps) {
  const [lanternRatio, setLanternRatio] = useState(1);

  // Gentle golden lantern-warmth bonus bar during verse puzzles (never fails the player—just rewards quick poetic intuition)
  useEffect(() => {
    if (beat.kind !== 'verse_puzzle' || pendingPuzzleFeedback?.isCorrect) {
      return;
    }
    setLanternRatio(1);
    const start = performance.now();
    const id = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const ratio = Math.max(0, 1 - elapsed / BONUS_WINDOW_MS);
      setLanternRatio(ratio);
      if (ratio <= 0) {
        window.clearInterval(id);
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [beat.id, beat.kind, pendingPuzzleFeedback?.isCorrect]);

  const poet = POETS[beat.featuredPoet];

  return (
    <section
      aria-label="Story interaction panel"
      className="animate-shimmer-reveal mx-auto w-full max-w-4xl px-4 pb-5"
    >
      <div className="rounded-lg border border-[#d8a657]/28 bg-[#10131e]/94 px-5 py-4 shadow-[0_18px_48px_rgba(0,0,0,0.68)] sm:px-7 sm:py-5">
        {/* Panel top editorial header (unboxed metadata, zero pills) */}
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#cfc0a2]">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#e7bf78]">{beat.speaker}</span>
            <span aria-hidden="true">·</span>
            <span>{poet.name}</span>
            <span aria-hidden="true">·</span>
            <span>{poet.motif}</span>
          </div>
          {beat.kind === 'verse_puzzle' && !pendingPuzzleFeedback?.isCorrect && (
            <div className="flex items-center gap-2">
              <span className="text-[#d6c8ab]">
                {lanternRatio > 0 ? 'Lantern Bonus' : 'Take Your Time'}
              </span>
              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#242838]">
                <div
                  className="h-full bg-[#d8a657] transition-transform duration-100 origin-left"
                  style={{ transform: `scaleX(${lanternRatio})` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* DIALOGUE BEAT */}
        {beat.kind === 'dialogue' && (
          <div>
            <p className="font-display text-lg leading-relaxed text-[#faf1de] sm:text-xl">
              {beat.prose}
            </p>
            {beat.subProse && (
              <p className="mt-2 text-sm text-[#cfc2a7]">{beat.subProse}</p>
            )}
            <div className="mt-4 flex items-center justify-end">
              <button
                type="button"
                onClick={onContinue}
                className="min-h-[42px] cursor-pointer rounded-md bg-[#d8a657] px-6 py-2.5 text-sm font-semibold text-[#111218] transition-transform duration-150 hover:bg-[#e5b86e] active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* VERSE-WEAVING MINI-GAME (MUSHAIRA CHALLENGE) */}
        {beat.kind === 'verse_puzzle' && beat.versePuzzle && (
          <div>
            <p className="text-sm leading-relaxed text-[#e9dec4] sm:text-base">
              {beat.prose}
            </p>

            {/* Couplet prompt with missing glowing slot */}
            <div className="mt-3.5 rounded-md border border-[#f4ead5]/12 bg-[#161a28] px-4 py-3 text-center">
              <p dir="rtl" lang="ur" className="font-urdu text-lg text-[#e7bf78] sm:text-xl">
                {pendingPuzzleFeedback?.isCorrect
                  ? SHAYARI_ANTHOLOGY[beat.versePuzzle.sherId].urduLine1
                  : beat.versePuzzle.urduPromptWithBlank}
              </p>
              <p className="font-display mt-1 text-base italic text-[#faf1de] sm:text-lg">
                {pendingPuzzleFeedback?.isCorrect
                  ? `${SHAYARI_ANTHOLOGY[beat.versePuzzle.sherId].hinglishLine1} / ${SHAYARI_ANTHOLOGY[beat.versePuzzle.sherId].hinglishLine2}`
                  : `${beat.versePuzzle.promptLine1} / ${beat.versePuzzle.promptLine2WithBlank}`}
              </p>
            </div>

            {pendingPuzzleFeedback?.isCorrect ? (
              <div className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-[#e7bf78]">
                    Sher Complete · +{pendingPuzzleFeedback.resonanceAwarded} Resonance
                  </p>
                  <p className="mt-0.5 text-sm text-[#e8dcc2]">{pendingPuzzleFeedback.note}</p>
                </div>
                <button
                  type="button"
                  onClick={onContinue}
                  className="min-h-[42px] cursor-pointer rounded-md bg-[#d8a657] px-6 py-2.5 text-sm font-semibold text-[#111218] transition-transform duration-150 hover:bg-[#e5b86e] active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  Continue
                </button>
              </div>
            ) : (
              <div className="mt-3.5">
                {pendingPuzzleFeedback && !pendingPuzzleFeedback.isCorrect && (
                  <p className="mb-2.5 text-xs font-medium text-[#e492a0]" role="status">
                    {pendingPuzzleFeedback.note}
                  </p>
                )}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {beat.versePuzzle.options.map((opt, idx) => (
                    <button
                      key={opt.word}
                      type="button"
                      onClick={() => onSolveVerse(opt.word, lanternRatio > 0)}
                      className="group flex min-h-[60px] cursor-pointer flex-col items-center justify-center rounded-md border border-[#d8a657]/30 bg-[#171b29] px-3 py-2 text-center transition-colors duration-150 hover:border-[#d8a657] hover:bg-[#22283c] active:scale-[0.98]"
                    >
                      <span dir="rtl" lang="ur" className="font-urdu text-base text-[#e7bf78]">
                        {opt.urdu}
                      </span>
                      <span className="mt-0.5 text-sm font-semibold text-[#faf1de]">
                        <span className="mr-1.5 text-xs text-[#b9ab8e] tabular-nums">
                          {idx + 1}.
                        </span>
                        {opt.word}
                      </span>
                      <span className="text-[11px] text-[#bdb094]">{opt.hint}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* EMOTIONAL CHOICE CROSSROADS */}
        {beat.kind === 'choice' && beat.choices && (
          <div>
            {!pendingChoiceOutcome ? (
              <>
                <p className="font-display text-lg leading-relaxed text-[#faf1de] sm:text-xl">
                  {beat.prose}
                </p>
                <div className="mt-3.5 flex flex-col gap-2">
                  {beat.choices.map((choice, idx) => {
                    const insp = POETS[choice.poetInspiration];
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() => onSelectChoice(choice.id)}
                        className="flex min-h-[48px] w-full cursor-pointer flex-col justify-between gap-1 rounded-md border border-[#f4ead5]/16 bg-[#171b29] px-4 py-2.5 text-left transition-colors duration-150 hover:border-[#d8a657]/75 hover:bg-[#212639] sm:flex-row sm:items-center"
                      >
                        <span className="text-sm font-medium text-[#faf1de] sm:text-[15px]">
                          <span className="mr-2 font-semibold text-[#e7bf78] tabular-nums">
                            {idx + 1}.
                          </span>
                          {choice.label}
                        </span>
                        <span className="text-xs text-[#cbbd9f] whitespace-nowrap shrink-0">
                          {insp.name} · {choice.toneTag}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="animate-shimmer-reveal">
                <p className="text-sm text-[#d8ccb2]">{pendingChoiceOutcome.responseText}</p>
                <p className="font-display mt-2 text-lg italic leading-relaxed text-[#faf1de] sm:text-xl">
                  {pendingChoiceOutcome.zoyaReaction}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[#e7bf78]">
                    {pendingChoiceOutcome.unlockedSherId
                      ? `Added to Diwan · ${POETS[SHAYARI_ANTHOLOGY[pendingChoiceOutcome.unlockedSherId].poet].name}`
                      : `Inspired by ${POETS[pendingChoiceOutcome.poetInspiration].name}`}
                  </p>
                  <button
                    type="button"
                    onClick={onContinue}
                    className="min-h-[42px] cursor-pointer rounded-md bg-[#d8a657] px-6 py-2.5 text-sm font-semibold text-[#111218] transition-transform duration-150 hover:bg-[#e5b86e] active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
