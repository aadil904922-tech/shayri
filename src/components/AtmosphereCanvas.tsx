import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import type { EyeMood } from '../game/types';

export interface AtmosphereCanvasHandle {
  triggerBurst: (normX: number, normY: number, color?: string) => void;
}

interface AtmosphereCanvasProps {
  mood: EyeMood;
  paused: boolean;
}

interface AmbientParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  kind: 'rain' | 'firefly' | 'petal';
}

interface BurstParticle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

const AMBIENT_POOL_SIZE = 72;
const BURST_POOL_SIZE = 64;

export const AtmosphereCanvas = forwardRef<AtmosphereCanvasHandle, AtmosphereCanvasProps>(
  function AtmosphereCanvas({ mood, paused }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const moodRef = useRef<EyeMood>(mood);
    const pausedRef = useRef<boolean>(paused);
    const burstPoolRef = useRef<BurstParticle[]>([]);
    const burstCursorRef = useRef(0);

    moodRef.current = mood;
    pausedRef.current = paused;

    useImperativeHandle(ref, () => ({
      triggerBurst(normX: number, normY: number, color = '#d8a657') {
        const canvas = canvasRef.current;
        const pool = burstPoolRef.current;
        if (!canvas || pool.length === 0) return;
        const rect = canvas.getBoundingClientRect();
        const cx = normX * rect.width;
        const cy = normY * rect.height;

        for (let i = 0; i < 18; i++) {
          const p = pool[burstCursorRef.current];
          burstCursorRef.current = (burstCursorRef.current + 1) % BURST_POOL_SIZE;
          const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.35;
          const speed = 35 + Math.random() * 95;
          p.active = true;
          p.x = cx;
          p.y = cy;
          p.vx = Math.cos(angle) * speed;
          p.vy = Math.sin(angle) * speed - 20;
          p.life = 0;
          p.maxLife = 0.65 + Math.random() * 0.45;
          p.size = 2 + Math.random() * 3.2;
          p.color = color;
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let width = window.innerWidth;
      let height = window.innerHeight;
      const dpr = 1;

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener('resize', resize);

      // Pre-allocate pooled ambient particles (Zero-GC ring buffer)
      const ambient: AmbientParticle[] = Array.from({ length: AMBIENT_POOL_SIZE }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: -18 - Math.random() * 14,
        vy: 140 + Math.random() * 180,
        size: 1.5 + Math.random() * 2.5,
        alpha: 0.2 + Math.random() * 0.45,
        phase: idx * 0.47,
        kind: idx < 46 ? 'rain' : idx < 64 ? 'firefly' : 'petal',
      }));

      burstPoolRef.current = Array.from({ length: BURST_POOL_SIZE }, () => ({
        active: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        life: 0,
        maxLife: 1,
        size: 2,
        color: '#d8a657',
      }));

      let lastTime = performance.now();
      let rafId = 0;

      const drawFrame = (now: number) => {
        const rawDt = (now - lastTime) / 1000;
        if (rawDt < 0.032) {
          rafId = window.requestAnimationFrame(drawFrame);
          return;
        }
        lastTime = now;
        const dt = Math.min(Math.max(rawDt, 0), 0.05);

        ctx.clearRect(0, 0, width, height);

        const activeMood = moodRef.current;
        const isRainy = activeMood === 'monsoon' || activeMood === 'heartbreak';
        const isWarm = activeMood === 'warmth' || activeMood === 'dawn';

        if (!pausedRef.current && !prefersReducedMotion) {
          for (let i = 0; i < AMBIENT_POOL_SIZE; i++) {
            const p = ambient[i];
            p.phase += dt * 1.4;

            if (p.kind === 'rain') {
              if (!isRainy) continue;
              p.x += p.vx * dt;
              p.y += p.vy * dt * (activeMood === 'heartbreak' ? 1.3 : 1);
              if (p.y > height + 24) {
                p.y = -20;
                p.x = Math.random() * (width + 120);
              }
              if (p.x < -24) p.x = width + 20;

              ctx.strokeStyle =
                activeMood === 'heartbreak'
                  ? `rgba(186, 204, 228, ${p.alpha * 0.5})`
                  : `rgba(218, 228, 240, ${p.alpha * 0.45})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p.x + p.vx * 0.04, p.y + p.vy * 0.055);
              ctx.stroke();
            } else if (p.kind === 'firefly') {
              p.x += Math.sin(p.phase) * 14 * dt;
              p.y -= (10 + p.size * 3) * dt;
              if (p.y < -12) {
                p.y = height + 12;
                p.x = Math.random() * width;
              }
              const glow = (0.35 + 0.65 * Math.abs(Math.sin(p.phase * 1.2))) * p.alpha;
              ctx.fillStyle = isWarm
                ? `rgba(232, 186, 102, ${glow})`
                : activeMood === 'heartbreak'
                  ? `rgba(208, 114, 134, ${glow * 0.7})`
                  : `rgba(216, 178, 118, ${glow * 0.85})`;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
              ctx.fill();
            } else {
              // Drifting white jasmine petals
              p.x += (12 + Math.sin(p.phase) * 18) * dt;
              p.y += (16 + p.size * 3.5) * dt;
              if (p.y > height + 16 || p.x > width + 20) {
                p.y = -14;
                p.x = Math.random() * width * 0.85;
              }
              ctx.save();
              ctx.translate(p.x, p.y);
              ctx.rotate(p.phase * 0.6);
              ctx.fillStyle = `rgba(246, 238, 222, ${p.alpha * 0.55})`;
              ctx.beginPath();
              ctx.ellipse(0, 0, p.size * 1.7, p.size * 0.8, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }

          // Update pooled ink-gold burst particles
          const bursts = burstPoolRef.current;
          for (let i = 0; i < BURST_POOL_SIZE; i++) {
            const b = bursts[i];
            if (!b.active) continue;
            b.life += dt;
            if (b.life >= b.maxLife) {
              b.active = false;
              continue;
            }
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.vy += 65 * dt;
            const progress = 1 - b.life / b.maxLife;
            ctx.globalAlpha = progress * 0.85;
            ctx.fillStyle = b.color;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.size * (0.5 + progress * 0.5), 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        }

        rafId = window.requestAnimationFrame(drawFrame);
      };

      rafId = window.requestAnimationFrame(drawFrame);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        data-testid="atmosphere-canvas"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
      />
    );
  },
);
