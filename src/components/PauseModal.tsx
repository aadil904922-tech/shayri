interface PauseModalProps {
  chapterTitle: string;
  resonance: number;
  collectedCount: number;
  totalShers: number;
  onResume: () => void;
  onRestart: () => void;
  onReturnTitle: () => void;
}

export function PauseModal({
  chapterTitle,
  resonance,
  collectedCount,
  totalShers,
  onResume,
  onRestart,
  onReturnTitle,
}: PauseModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080d]/85 p-4"
    >
      <div className="w-full max-w-md rounded-lg border border-[#d8a657]/35 bg-[#121521] px-7 py-6 text-center shadow-[0_24px_64px_rgba(0,0,0,0.85)]">
        <p dir="rtl" lang="ur" className="font-urdu text-xl text-[#e7bf78]">
          ٹھہراؤ
        </p>
        <h2 id="pause-modal-title" className="font-display text-3xl font-semibold text-[#faf1de]">
          Story Paused
        </h2>
        <p className="mt-1 text-sm text-[#cfc2a5]">{chapterTitle}</p>

        <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#f4ead5]/12 py-4">
          <div>
            <p className="text-xs text-[#bfb195]">Resonance</p>
            <p className="font-display text-2xl font-semibold text-[#faf1de] tabular-nums">
              {resonance}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#bfb195]">Diwan Shers</p>
            <p className="font-display text-2xl font-semibold text-[#e7bf78] tabular-nums">
              {collectedCount}/{totalShers}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onResume}
            className="min-h-[44px] w-full cursor-pointer rounded-md bg-[#d8a657] px-5 py-2.5 text-sm font-semibold text-[#111218] transition-colors hover:bg-[#e5b86e]"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="min-h-[44px] w-full cursor-pointer rounded-md border border-[#d8a657]/40 bg-[#1a1f30] px-5 py-2.5 text-sm font-medium text-[#faf1de] transition-colors hover:border-[#d8a657] hover:bg-[#232940]"
          >
            Restart Journey
          </button>
          <button
            type="button"
            onClick={onReturnTitle}
            className="min-h-[44px] w-full cursor-pointer rounded-md border border-[#f4ead5]/18 bg-transparent px-5 py-2.5 text-sm font-medium text-[#d6c8ab] transition-colors hover:border-[#f4ead5]/40 hover:text-[#faf1de]"
          >
            Title Screen
          </button>
        </div>
      </div>
    </div>
  );
}
