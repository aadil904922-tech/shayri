import { ENDINGS, POETS, SHAYARI_ANTHOLOGY } from '../game/poetryData';
import type { EndingId, HeartMeters } from '../game/types';

interface EndingModalProps {
  endingId: EndingId;
  resonance: number;
  versesMastered: number;
  whispersCaught: number;
  collectedCount: number;
  totalShers: number;
  meters: HeartMeters;
  onPlayAgain: () => void;
  onOpenDiwan: () => void;
  onReturnTitle: () => void;
}

export function EndingModal({
  endingId,
  resonance,
  versesMastered,
  whispersCaught,
  collectedCount,
  totalShers,
  meters,
  onPlayAgain,
  onOpenDiwan,
  onReturnTitle,
}: EndingModalProps) {
  const ending = ENDINGS[endingId];
  const sher = SHAYARI_ANTHOLOGY[ending.sherId];
  const poet = POETS[ending.poet];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ending-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080d]/86 p-4"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#d8a657]/40 bg-[#121521] px-6 py-7 text-center shadow-[0_24px_64px_rgba(0,0,0,0.88)] sm:px-9">
        <p dir="rtl" lang="ur" className="font-urdu text-2xl text-[#e7bf78]">
          {ending.urduTitle}
        </p>
        <h2
          id="ending-modal-title"
          className="font-display text-balance mt-1 text-3xl font-semibold text-[#faf1de] sm:text-4xl"
        >
          {ending.title}
        </h2>
        <p className="mt-1 text-sm text-[#d4c6a8]">{ending.subtitle}</p>

        {/* Closing Sher */}
        <div className="mt-5 rounded-md border border-[#d8a657]/24 bg-[#171b2a] px-5 py-4">
          <p dir="rtl" lang="ur" className="font-urdu text-lg text-[#f5d58e] sm:text-xl">
            {sher.urduLine1}
            <br />
            {sher.urduLine2}
          </p>
          <p className="font-display mt-2 text-base italic text-[#faf1de] sm:text-lg">
            “{sher.hinglishLine1} / {sher.hinglishLine2}”
          </p>
          <p className="mt-1 text-xs text-[#cfc0a2]">
            {poet.name} · {sher.translation}
          </p>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#e6dac0]">{ending.epilogue}</p>

        {/* Mastery & Heart Metrics */}
        <div className="mt-5 grid grid-cols-3 gap-3 border-y border-[#f4ead5]/12 py-4">
          <div>
            <p className="text-xs text-[#bfb195]">Resonance</p>
            <p className="font-display text-2xl font-semibold text-[#faf1de] tabular-nums">
              {resonance}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#bfb195]">Verses Mastered</p>
            <p className="font-display text-2xl font-semibold text-[#e7bf78] tabular-nums">
              {versesMastered}/5
            </p>
          </div>
          <div>
            <p className="text-xs text-[#bfb195]">Diwan Collected</p>
            <p className="font-display text-2xl font-semibold text-[#b4d6ef] tabular-nums">
              {collectedCount}/{totalShers}
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs text-[#bfb195] tabular-nums">
          Ishq {meters.ishq} · Dard {meters.dard} · Sukoon {meters.sukoon} · Whispers Caught {whispersCaught}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-start="true"
            onClick={onPlayAgain}
            className="min-h-[44px] cursor-pointer rounded-md bg-[#d8a657] px-7 py-2.5 text-sm font-semibold text-[#111218] transition-colors hover:bg-[#e5b86e] whitespace-nowrap shrink-0"
          >
            Play Again
          </button>
          <button
            type="button"
            onClick={onOpenDiwan}
            className="min-h-[44px] cursor-pointer rounded-md border border-[#d8a657]/45 bg-[#1a1f30] px-5 py-2.5 text-sm font-medium text-[#faf1de] transition-colors hover:border-[#d8a657] hover:bg-[#232940] whitespace-nowrap shrink-0"
          >
            Open Diwan
          </button>
          <button
            type="button"
            onClick={onReturnTitle}
            className="min-h-[44px] cursor-pointer rounded-md border border-[#f4ead5]/20 bg-transparent px-5 py-2.5 text-sm font-medium text-[#d6c8ab] transition-colors hover:border-[#f4ead5]/40 hover:text-[#faf1de] whitespace-nowrap shrink-0"
          >
            Title Screen
          </button>
        </div>
      </div>
    </div>
  );
}
