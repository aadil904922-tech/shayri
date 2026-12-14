import { useEffect, useRef, useState } from 'react';
import { POETS } from '../game/poetryData';
import type { RainInterludeConfig } from '../game/types';

interface RainWhisperGameProps {
  config: RainInterludeConfig;
  paused: boolean;
  onCatchToken: (normX: number, normY: number, streak: number) => void;
  onComplete: (caughtCount: number) => void;
}

interface FloatingToken {
  uid: number;
  xPercent: number;
  yPercent: number;
  speedY: number;
  swayPhase: number;
  hinglish: string;
  urdu: string;
  poetName: string;
}

export function RainWhisperGame({
  config,
  paused,
  onCatchToken,
  onComplete,
}: RainWhisperGameProps) {
  const [timeLeft, setTimeLeft] = useState(config.durationSec);
  const [caughtCount, setCaughtCount] = useState(0);
  const [tokens, setTokens] = useState<FloatingToken[]>([]);
  const [finished, setFinished] = useState(false);

  const nextUidRef = useRef(1);
  const caughtRef = useRef(0);
  const pausedRef = useRef(paused);
  const finishedRef = useRef(false);
  const playfieldRef = useRef<HTMLDivElement | null>(null);
  const tokenStateRef = useRef<FloatingToken[]>([]);
  const tokenElsRef = useRef<Map<number, HTMLButtonElement>>(new Map());

  pausedRef.current = paused;
  finishedRef.current = finished;

  const createToken = (slotIdx: number, startY?: number): FloatingToken => {
    const uid = nextUidRef.current++;
    const word = config.words[uid % config.words.length];
    const xPercent = 14 + ((slotIdx * 23 + (uid * 7) % 11) % 72);
    const defaultY = config.theme === 'fireflies' ? 86 : 12;
    return {
      uid,
      xPercent,
      yPercent: startY ?? defaultY,
      speedY:
        config.theme === 'fireflies'
          ? -(8 + (uid % 3) * 1.8)
          : 9.5 + (uid % 3) * 2.1,
      swayPhase: uid * 0.9,
      hinglish: word.hinglish,
      urdu: word.urdu,
      poetName: POETS[word.poet].name,
    };
  };

  // Initialize deterministic starter tokens
  useEffect(() => {
    caughtRef.current = 0;
    setCaughtCount(0);
    setTimeLeft(config.durationSec);
    setFinished(false);

    const initial: FloatingToken[] = Array.from({ length: 4 }, (_, idx) =>
      createToken(idx, config.theme === 'fireflies' ? 68 - idx * 10 : 20 + idx * 14),
    );
    tokenStateRef.current = initial;
    setTokens(initial);
  }, [config]);

  // Countdown timer (1Hz discrete state update)
  useEffect(() => {
    if (finished) return;
    const timer = window.setInterval(() => {
      if (pausedRef.current || finishedRef.current) return;
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finished]);

  // Smooth DOM-ref animation loop (zero 60Hz React reconciliation!)
  useEffect(() => {
    if (finished) return;
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const rawDt = (now - last) / 1000;
      if (rawDt < 0.032) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      last = now;
      const dt = Math.min(rawDt, 0.05);

      if (!pausedRef.current && !finishedRef.current) {
        const field = playfieldRef.current;
        const fieldW = field?.clientWidth || 720;
        const fieldH = field?.clientHeight || 190;
        let needsRespawnSync = false;

        const list = tokenStateRef.current;
        for (let i = 0; i < list.length; i++) {
          const t = list[i];
          t.swayPhase += dt * 2.1;
          t.yPercent += t.speedY * dt;
          t.xPercent = Math.max(10, Math.min(88, t.xPercent + Math.sin(t.swayPhase) * 3.6 * dt));

          const outOfBounds = config.theme === 'fireflies' ? t.yPercent < 4 : t.yPercent > 94;
          if (outOfBounds) {
            list[i] = createToken(i);
            needsRespawnSync = true;
            continue;
          }

          const el = tokenElsRef.current.get(t.uid);
          if (el) {
            const pxX = (t.xPercent / 100) * fieldW;
            const pxY = (t.yPercent / 100) * fieldH;
            el.style.transform = `translate3d(${pxX}px, ${pxY}px, 0) translate(-50%, -50%)`;
          }
        }

        if (needsRespawnSync) {
          setTokens([...list]);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [config, finished]);

  const handleCatch = (uid: number) => {
    if (finished) return;
    const idx = tokenStateRef.current.findIndex((t) => t.uid === uid);
    if (idx === -1) return;
    const caughtToken = tokenStateRef.current[idx];

    const nextCaught = caughtRef.current + 1;
    caughtRef.current = nextCaught;
    setCaughtCount(nextCaught);
    onCatchToken(caughtToken.xPercent / 100, 0.58, nextCaught);

    if (nextCaught >= config.targetCount) {
      setFinished(true);
      return;
    }

    // Replace caught token cleanly with a fresh whisper
    const replacement = createToken(idx);
    const nextList = [...tokenStateRef.current];
    nextList[idx] = replacement;
    tokenStateRef.current = nextList;
    setTokens(nextList);
  };

  return (
    <section
      aria-label={config.title}
      className="animate-shimmer-reveal mx-auto w-full max-w-4xl px-4 pb-5"
    >
      <div className="rounded-lg border border-[#d8a657]/35 bg-[#10131e]/94 px-5 py-4 shadow-[0_18px_48px_rgba(0,0,0,0.72)] sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#faf1de]">
              {config.title}
            </h2>
            <p className="text-xs text-[#d1c3a6]">{config.subtitle}</p>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-[#e7bf78] tabular-nums">
              Caught: {caughtCount}/{config.targetCount}
            </span>
            <span className="text-[#cfc2a5] tabular-nums">{timeLeft}s</span>
            <button
              type="button"
              onClick={() => onComplete(caughtRef.current)}
              className="min-h-[38px] cursor-pointer rounded-md border border-[#d8a657]/55 bg-[#1a1f30] px-3.5 py-1.5 text-xs font-semibold text-[#faf1de] transition-colors hover:border-[#d8a657] hover:bg-[#252b42] whitespace-nowrap shrink-0"
            >
              {finished ? 'Continue Story' : 'Finish Early'}
            </button>
          </div>
        </div>

        {/* Interactive Drift Field */}
        <div
          ref={playfieldRef}
          data-testid="whisper-playfield"
          className="relative mt-3.5 h-[185px] w-full overflow-hidden rounded-md border border-[#f4ead5]/14 bg-[#0b0e17] sm:h-[205px]"
        >
          {finished ? (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              <p className="font-display text-2xl font-semibold text-[#f5d58e]">
                {caughtCount >= config.targetCount
                  ? 'Every Whisper Gathered!'
                  : `Gathered ${caughtCount} Poetic Whispers`}
              </p>
              <p className="mt-1 text-sm text-[#dfd2b6]">
                {caughtCount > 0
                  ? 'A hidden sher has been inscribed into your Diwan-e-Ishq.'
                  : 'The rain settles softly across the courtyard.'}
              </p>
              <button
                type="button"
                onClick={() => onComplete(caughtRef.current)}
                className="mt-4 min-h-[42px] cursor-pointer rounded-md bg-[#d8a657] px-6 py-2 text-sm font-semibold text-[#111218] transition-transform hover:bg-[#e5b86e] active:scale-[0.98]"
              >
                Continue Story
              </button>
            </div>
          ) : (
            tokens.map((token) => (
              <button
                key={token.uid}
                ref={(el) => {
                  if (el) {
                    tokenElsRef.current.set(token.uid, el);
                  } else {
                    tokenElsRef.current.delete(token.uid);
                  }
                }}
                type="button"
                onClick={() => handleCatch(token.uid)}
                aria-label={`Catch poetic whisper ${token.hinglish}`}
                style={{
                  left: 0,
                  top: 0,
                  transform: `translate3d(${(token.xPercent / 100) * 720}px, ${(token.yPercent / 100) * 190}px, 0) translate(-50%, -50%)`,
                }}
                className="absolute flex min-h-[48px] min-w-[92px] cursor-pointer flex-col items-center justify-center rounded-md border border-[#d8a657]/60 bg-[#191d2e]/95 px-3 py-1.5 shadow-[0_0_20px_rgba(216,166,87,0.22)] transition-colors duration-100 hover:border-[#f5d58e] hover:bg-[#242a40]"
              >
                <span dir="rtl" lang="ur" className="font-urdu text-sm leading-tight text-[#f5d58e]">
                  {token.urdu}
                </span>
                <span className="text-xs font-semibold text-[#faf1de]">
                  {token.hinglish}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
