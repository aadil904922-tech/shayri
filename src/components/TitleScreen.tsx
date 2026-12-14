import { useEffect, useState } from 'react';
import { ART_ASSETS } from '../game/poetryData';

interface TitleScreenProps {
  hasSavedJourney: boolean;
  collectedCount: number;
  totalShers: number;
  onStartNew: () => void;
  onContinue: () => void;
  onOpenDiwan: () => void;
}

export function TitleScreen({
  hasSavedJourney,
  collectedCount,
  totalShers,
  onStartNew,
  onContinue,
  onOpenDiwan,
}: TitleScreenProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [gazeOffset, setGazeOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 10;
      const ny = (e.clientY / window.innerHeight - 0.5) * 7;
      setGazeOffset({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <main className="relative h-full w-full overflow-hidden bg-[#0b0d14] text-[#f4ead5]">
      {/* Illustrated Key-Art Backdrop with subtle parallax gaze shift */}
      <div className="absolute inset-0 overflow-hidden">
        {!imgFailed ? (
          <img
            src={ART_ASSETS.titleEyes}
            alt="Hand-drawn kohl-lined eyes reflecting warm lantern light and monsoon rain"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={{
              transform: `scale(1.12) translate3d(${gazeOffset.x * -0.5}px, ${gazeOffset.y * -0.5}px, 0)`,
            }}
            className="h-full w-full object-cover object-center transition-transform duration-300 ease-out"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_72%_44%,#2c2733_0%,#111524_52%,#090b11_100%)]" />
        )}

        {/* Measured contrast scrim preserving 40% calm dark negative space on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090b12]/95 via-[#0b0e18]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090b12]/90 via-transparent to-[#090b12]/40" />
      </div>

      {/* Left-third negative space composition: SVG Title Lockup + Primary CTA */}
      <div className="relative z-20 flex h-full w-full flex-col justify-between px-8 py-10 sm:px-14 lg:px-20 lg:py-14">
        <div className="flex items-center justify-between">
          <p className="text-xs tracking-wide text-[#d9caa9]/85">
            Mirza Ghalib · Ahmad Faraz · Parveen Shakir · Jaun Elia
          </p>
        </div>

        <div className="my-auto max-w-xl">
          {/* Custom inline SVG calligraphic crest & crescent motif */}
          <svg
            viewBox="0 0 360 72"
            className="mb-3 h-14 w-auto text-[#d8a657]"
            aria-hidden="true"
          >
            <path
              d="M8 44 Q 68 38, 128 42 T 250 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            {/* Crescent moon */}
            <path
              d="M36 22 A 13 13 0 1 0 49 34 A 10 10 0 1 1 36 22 Z"
              fill="currentColor"
              fillOpacity="0.92"
            />
            {/* Hand-drawn kohl eye glyph */}
            <path
              d="M72 28 Q 92 15, 112 28 Q 92 41, 72 28 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <circle cx="92" cy="28" r="4.2" fill="currentColor" />
            <circle cx="93.5" cy="26.8" r="1.2" fill="#0b0d14" />
            {/* Quill feather line */}
            <path
              d="M132 32 C 148 20, 174 16, 198 18 C 180 28, 158 34, 132 32 Z"
              fill="currentColor"
              fillOpacity="0.26"
              stroke="currentColor"
              strokeWidth="1.1"
            />
          </svg>

          <p
            dir="rtl"
            lang="ur"
            className="font-urdu mb-1 text-right text-3xl text-[#e7bf78] sm:text-left sm:text-4xl"
          >
            آنکھیں اور الفاظ
          </p>

          <h1 className="font-display text-balance text-5xl font-semibold tracking-tight text-[#faf1de] sm:text-6xl lg:text-7xl">
            Aankhein aur Alfaaz
          </h1>

          <p className="mt-4 max-w-md font-display text-xl italic leading-relaxed text-[#e5d8bc]">
            “Suna hai log use aankh bhar ke dekhte hain…”
          </p>

          {/* Menu actions (<= 3 total) */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              data-start="true"
              onClick={onStartNew}
              className="min-h-[46px] cursor-pointer rounded-md bg-[#d8a657] px-7 py-3 text-sm font-semibold text-[#111218] transition-transform duration-150 hover:bg-[#e5b86e] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              {hasSavedJourney ? 'New Journey' : 'Begin Journey'}
            </button>

            {hasSavedJourney && (
              <button
                type="button"
                onClick={onContinue}
                className="min-h-[46px] cursor-pointer rounded-md border border-[#d8a657]/55 bg-[#151824]/90 px-6 py-3 text-sm font-medium text-[#f4ead5] transition-colors duration-150 hover:border-[#d8a657] hover:bg-[#1e2233] whitespace-nowrap shrink-0"
              >
                Continue Story
              </button>
            )}

            <button
              type="button"
              onClick={onOpenDiwan}
              className="min-h-[46px] cursor-pointer rounded-md border border-[#f4ead5]/25 bg-[#121520]/80 px-5 py-3 text-sm font-medium text-[#e7dcc2] transition-colors duration-150 hover:border-[#d8a657]/60 hover:text-[#fff6e3] whitespace-nowrap shrink-0"
            >
              Diwan ({collectedCount}/{totalShers})
            </button>
          </div>
        </div>

        {/* Single flat borderless control hint in bottom safe margin */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#cfc2a5]/75">
          <p>Enter Start · Space Next · 1–4 Choose · D Diwan · M Music · P Pause</p>
          <p className="font-display italic text-[#d8a657]/85">
            Best experienced with sound on
          </p>
        </div>
      </div>
    </main>
  );
}
