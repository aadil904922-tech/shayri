import type { HeartMeters } from '../game/types';

interface GameHudProps {
  chapterNumber: number;
  chapterTitle: string;
  beatIndex: number;
  totalBeats: number;
  meters: HeartMeters;
  resonance: number;
  combo: number;
  collectedCount: number;
  totalShers: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenDiwan: () => void;
  onPause: () => void;
}

export function GameHud({
  chapterNumber,
  chapterTitle,
  beatIndex,
  totalBeats,
  meters,
  resonance,
  combo,
  collectedCount,
  totalShers,
  isMuted,
  onToggleMute,
  onOpenDiwan,
  onPause,
}: GameHudProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-start justify-between gap-4 px-4 py-3 sm:px-7 sm:py-4">
      {/* Top-Left World-Matched Perimeter Cluster: Chapter & Heart Meters */}
      <div className="pointer-events-auto flex flex-col gap-1.5 rounded-md border border-[#d8a657]/25 bg-[#0e111a]/92 px-3.5 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-2 text-xs text-[#d6c8ab]">
          <span className="font-semibold text-[#e7bf78] tabular-nums">
            Ch. {chapterNumber}
          </span>
          <span aria-hidden="true">·</span>
          <span className="max-w-[180px] truncate font-display text-sm font-semibold text-[#faf1de] sm:max-w-[260px]">
            {chapterTitle}
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="hidden text-[#bfb195] tabular-nums sm:inline">
            {beatIndex + 1}/{totalBeats}
          </span>
        </div>

        {/* Three live poetic heart meters with custom SVG icons + tabular numerals */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
          <div className="flex items-center gap-1.5" aria-label={`Ishq devotion ${meters.ishq}`}>
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#d8a657]" aria-hidden="true">
              <path
                d="M12 2.5C14.8 6.4 17.5 9.2 17.5 13a5.5 5.5 0 1 1-11 0c0-3.8 2.7-6.6 5.5-10.5Z"
                fill="currentColor"
                stroke="#0b0d14"
                strokeWidth="1.2"
              />
              <circle cx="12" cy="14" r="2" fill="#fff3d2" />
            </svg>
            <span className="text-[#cfc1a5]">Ishq</span>
            <span className="font-semibold text-[#f5d58e] tabular-nums">{meters.ishq}</span>
          </div>

          <div className="flex items-center gap-1.5" aria-label={`Dard heartbreak ${meters.dard}`}>
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#c45b6e]" aria-hidden="true">
              <path
                d="M12 3.2C9.2 7.5 6.8 10.6 6.8 14.2a5.2 5.2 0 1 0 10.4 0c0-3.6-2.4-6.7-5.2-11Z"
                fill="currentColor"
                stroke="#0b0d14"
                strokeWidth="1.2"
              />
              <path d="M10.4 13.8a1.6 1.6 0 0 0 1.6 1.8" stroke="#fde2e7" strokeWidth="1.3" fill="none" />
            </svg>
            <span className="text-[#cfc1a5]">Dard</span>
            <span className="font-semibold text-[#e68a9b] tabular-nums">{meters.dard}</span>
          </div>

          <div className="flex items-center gap-1.5" aria-label={`Sukoon bond ${meters.sukoon}`}>
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#8bb6d8]" aria-hidden="true">
              <path
                d="M15.8 4.2A7.8 7.8 0 1 0 19.8 17a6.4 6.4 0 1 1-4-12.8Z"
                fill="currentColor"
                stroke="#0b0d14"
                strokeWidth="1.2"
              />
            </svg>
            <span className="text-[#cfc1a5]">Sukoon</span>
            <span className="font-semibold text-[#b4d6ef] tabular-nums">{meters.sukoon}</span>
          </div>

          <div className="hidden items-center gap-1.5 border-l border-[#f4ead5]/15 pl-3 sm:flex">
            <span className="text-[#bfb195]">Resonance</span>
            <span className="font-semibold text-[#faf1de] tabular-nums">{resonance}</span>
            {combo > 1 && (
              <span className="text-[#e7bf78] tabular-nums">×{combo}</span>
            )}
          </div>
        </div>
      </div>

      {/* Top-Right Compact Utility Cluster (Diwan [D], Music [M], Pause [P]) */}
      <div className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          tabIndex={-1}
          onClick={(e) => {
            e.currentTarget.blur();
            onOpenDiwan();
          }}
          aria-label={`Open Diwan poetry collection (${collectedCount} of ${totalShers} collected)`}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-md border border-[#d8a657]/30 bg-[#0e111a]/92 px-3 text-xs font-medium text-[#f4ead5] transition-colors hover:border-[#d8a657] hover:bg-[#191e2e] whitespace-nowrap shrink-0"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#d8a657]" aria-hidden="true">
            <path
              d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16.5H7a2.5 2.5 0 0 0-2.5 2V5.5Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path d="M8.5 7.5h7M8.5 11.5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="hidden sm:inline">Diwan</span>
          <span className="text-[#e7bf78] tabular-nums">
            {collectedCount}/{totalShers}
          </span>
        </button>

        <button
          type="button"
          tabIndex={-1}
          onClick={(e) => {
            e.currentTarget.blur();
            onToggleMute();
          }}
          aria-label={isMuted ? 'Unmute music [M]' : 'Mute music [M]'}
          title={isMuted ? 'Unmute music (M)' : 'Mute music (M)'}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#d8a657]/30 bg-[#0e111a]/92 text-[#f4ead5] transition-colors hover:border-[#d8a657] hover:bg-[#191e2e] shrink-0"
        >
          {isMuted ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#c45b6e]" aria-hidden="true">
              <path
                d="M11 5 6.5 9H3.5v6h3L11 19V5Z"
                fill="currentColor"
                fillOpacity="0.25"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path d="m16 9.5 5 5m0-5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#d8a657]" aria-hidden="true">
              <path
                d="M11 5 6.5 9H3.5v6h3L11 19V5Z"
                fill="currentColor"
                fillOpacity="0.25"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M15.2 8.8a4.5 4.5 0 0 1 0 6.4M18 6.4a8 8 0 0 1 0 11.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>

        <button
          type="button"
          tabIndex={-1}
          onClick={(e) => {
            e.currentTarget.blur();
            onPause();
          }}
          aria-label="Pause game [P]"
          title="Pause (P / Esc)"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#d8a657]/30 bg-[#0e111a]/92 text-[#f4ead5] transition-colors hover:border-[#d8a657] hover:bg-[#191e2e] shrink-0"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#f4ead5]" aria-hidden="true">
            <rect x="6.5" y="5" width="3.8" height="14" rx="1" fill="currentColor" />
            <rect x="13.7" y="5" width="3.8" height="14" rx="1" fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>
  );
}
