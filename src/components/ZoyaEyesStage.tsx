import { useEffect, useState } from 'react';
import { ART_ASSETS, POETS } from '../game/poetryData';
import type { EyeMood, Sher } from '../game/types';

interface ZoyaEyesStageProps {
  mood: EyeMood;
  sher: Sher;
  maskedPrompt?: {
    urduLine: string;
    hinglishLine1: string;
    hinglishLine2: string;
  } | null;
  highlightVerse?: boolean;
  onEyesClick?: () => void;
}

const MOOD_OVERLAY: Record<
  EyeMood,
  { glow: string; label: string; urduLabel: string; tearVisible: boolean }
> = {
  monsoon: {
    glow: 'radial-gradient(ellipse at 50% 48%, rgba(125,166,200,0.22) 0%, rgba(11,13,20,0.15) 55%, rgba(9,11,18,0.82) 100%)',
    label: 'Monsoon Gaze',
    urduLabel: 'برسات کی نظر',
    tearVisible: false,
  },
  warmth: {
    glow: 'radial-gradient(ellipse at 50% 48%, rgba(216,166,87,0.24) 0%, rgba(16,14,20,0.12) 55%, rgba(9,11,18,0.82) 100%)',
    label: 'Candlelit Devotion',
    urduLabel: 'شمعِ وفا',
    tearVisible: false,
  },
  longing: {
    glow: 'radial-gradient(ellipse at 50% 48%, rgba(224,142,109,0.20) 0%, rgba(14,13,22,0.18) 55%, rgba(9,11,18,0.84) 100%)',
    label: 'Quiet Longing',
    urduLabel: 'خاموش انتظار',
    tearVisible: true,
  },
  heartbreak: {
    glow: 'radial-gradient(ellipse at 50% 48%, rgba(196,91,110,0.24) 0%, rgba(13,12,20,0.22) 55%, rgba(9,11,18,0.88) 100%)',
    label: 'Glistening Ache',
    urduLabel: 'اشکِ ہجر',
    tearVisible: true,
  },
  dawn: {
    glow: 'radial-gradient(ellipse at 50% 48%, rgba(240,192,118,0.28) 0%, rgba(18,16,24,0.12) 55%, rgba(9,11,18,0.80) 100%)',
    label: 'Dawn Radiance',
    urduLabel: 'صبحِ وصال',
    tearVisible: false,
  },
};

export function ZoyaEyesStage({
  mood,
  sher,
  maskedPrompt = null,
  highlightVerse = false,
  onEyesClick,
}: ZoyaEyesStageProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const moodStyle = MOOD_OVERLAY[mood];
  const poet = POETS[sher.poet];

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 8;
      const ny = (e.clientY / window.innerHeight - 0.5) * 5;
      setGaze({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section
      aria-label="Zoya's expressive eyes reflecting shayari"
      className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4"
    >
      {/* Framed Hand-Drawn Eyes Mirror */}
      <button
        type="button"
        onClick={onEyesClick}
        aria-label="Hear the ghazal raag reflection in Zoya's eyes"
        className="relative block w-full cursor-pointer overflow-hidden rounded-lg border border-[#d8a657]/30 bg-[#0d1018] text-left shadow-[0_18px_50px_rgba(0,0,0,0.65)] transition-colors hover:border-[#d8a657]/55"
      >
        <div className="relative h-[245px] w-full overflow-hidden sm:h-[270px] lg:h-[300px]">
          {!imgFailed ? (
            <img
              src={ART_ASSETS.zoyaEyes}
              alt="Hand-drawn kohl-lined eyes of Zoya glowing softly with reflected candlelight and poetry"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              style={{
                transform: `scale(1.13) translate3d(${gaze.x}px, ${gaze.y}px, 0)`,
              }}
              className="h-full w-full object-cover object-center transition-transform duration-200 ease-out"
            />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(circle_at_50%_45%,#362922_0%,#151724_65%,#0a0c13_100%)]" />
          )}

          {/* Mood-reactive iris glow and atmospheric vignette */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{ background: moodStyle.glow }}
          />

          {/* Natural periodic soft eyelid blink veil */}
          <div
            aria-hidden="true"
            className="animate-eye-blink pointer-events-none absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-[#0b0d14] via-[#12131c]/95 to-transparent"
          />

          {/* Subtle tear shimmer beneath her lower lashes during longing / heartbreak */}
          {moodStyle.tearVisible && (
            <svg
              aria-hidden="true"
              viewBox="0 0 800 300"
              className="animate-tear-glint pointer-events-none absolute inset-0 h-full w-full"
            >
              <ellipse cx="295" cy="182" rx="4" ry="8" fill="#e6eef8" fillOpacity="0.62" />
              <ellipse cx="520" cy="184" rx="3.5" ry="7" fill="#e6eef8" fillOpacity="0.56" />
            </svg>
          )}

          {/* Bottom contrast scrim so the reflected shayari inside her gaze is effortlessly legible */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090b12]/96 via-[#090b12]/48 to-transparent" />

          {/* Corner quiet mood indicator (unboxed text, zero pills) */}
          <div className="pointer-events-none absolute inset-x-5 top-3.5 flex items-center justify-between text-xs text-[#e9dbb9]/85">
            <span className="font-display italic tracking-wide">{moodStyle.label}</span>
            <span dir="rtl" lang="ur" className="font-urdu text-sm text-[#d8a657]">
              {poet.urduName}
            </span>
          </div>

          {/* Shayari reflected across her gaze */}
          <div
            className={`absolute inset-x-4 bottom-3 text-center transition-transform duration-300 sm:inset-x-8 sm:bottom-4 ${
              highlightVerse ? 'scale-[1.015]' : ''
            }`}
          >
            {maskedPrompt ? (
              <>
                <p
                  dir="rtl"
                  lang="ur"
                  className="font-urdu text-sm leading-[2] text-[#f6dd9f] [text-shadow:0_2px_10px_rgba(0,0,0,0.95)] sm:text-xl sm:leading-[2.2]"
                >
                  {maskedPrompt.urduLine}
                </p>
                <p className="font-display mt-0.5 text-sm font-medium italic text-[#faf1de] [text-shadow:0_1px_8px_rgba(0,0,0,0.95)] sm:text-lg">
                  “{maskedPrompt.hinglishLine1} / {maskedPrompt.hinglishLine2}”
                </p>
                <p className="mt-1 text-[11px] text-[#e7bf78]/90 sm:text-xs">
                  {poet.name} · Complete the missing lafz below to illuminate her gaze
                </p>
              </>
            ) : (
              <>
                <p
                  dir="rtl"
                  lang="ur"
                  className="font-urdu text-sm leading-[2] text-[#f6dd9f] [text-shadow:0_2px_10px_rgba(0,0,0,0.95)] sm:text-xl sm:leading-[2.2]"
                >
                  {sher.urduLine1} &nbsp;·&nbsp; {sher.urduLine2}
                </p>
                <p className="font-display mt-0.5 text-sm font-medium italic text-[#faf1de] [text-shadow:0_1px_8px_rgba(0,0,0,0.95)] sm:text-lg">
                  “{sher.hinglishLine1} / {sher.hinglishLine2}”
                </p>
                <p className="mt-1 line-clamp-2 text-[11px] text-[#d6c9ac]/90 sm:line-clamp-none sm:text-xs">
                  {poet.name} · {sher.translation}
                </p>
              </>
            )}
          </div>
        </div>
      </button>
    </section>
  );
}
