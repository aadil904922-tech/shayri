import type { EndingId, EyeMood } from '../game/types';

// Raag frequencies in Hz rooted around D4 (293.66 Hz) for haunting Indian Ghazal character
const RAAG_SCALES: Record<EyeMood, number[]> = {
  // Raag Desh / Monsoon
  monsoon: [293.66, 329.63, 392.0, 440.0, 493.88, 523.25, 587.33],
  // Raag Yaman / Candlelit Romance
  warmth: [293.66, 329.63, 369.99, 415.3, 440.0, 493.88, 554.37, 587.33],
  // Raag Kirwani / Classic Hindi Ghazal Longing
  longing: [293.66, 329.63, 349.23, 392.0, 440.0, 466.16, 554.37, 587.33],
  // Raag Bhairavi / Deep Heartbreak
  heartbreak: [293.66, 311.13, 349.23, 392.0, 440.0, 466.16, 523.25, 587.33],
  // Raag Bhupali / Serene Dawn
  dawn: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25],
};

// Expressive melodic contour indices (in scale degrees) for haunting ghazal phrasing
const PHRASES: number[][] = [
  [0, 2, 3, 4, 3, 2, 1, 0],
  [4, 5, 4, 3, 2, 1, 2, 0],
  [2, 3, 4, 6, 5, 4, 3, 2],
  [0, 1, 3, 2, 4, 3, 1, 0],
];

class GhazalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private rainGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private rainSource: AudioBufferSourceNode | null = null;
  private schedulerId: number | null = null;

  private isPlaying = false;
  private isMuted = false;
  private isPaused = false;
  private currentMood: EyeMood = 'monsoon';
  private phraseIndex = 0;
  private noteStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.42;
      this.masterGain.connect(this.ctx.destination);

      // Lush warm echo tail for bansuri flute and sitar
      this.delayNode = this.ctx.createDelay(1.2);
      this.delayNode.delayTime.value = 0.44;
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.value = 0.34;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1800;

      this.delayNode.connect(delayFilter);
      delayFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      delayFilter.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {
        // Ignore autoplay restrictions before gesture
      });
    }

    return this.ctx;
  }

  private startDroneAndRain(ctx: AudioContext): void {
    if (!this.masterGain) return;

    // Soft Tanpura Drone (D2, A2, D3)
    if (!this.droneGain) {
      this.droneGain = ctx.createGain();
      this.droneGain.gain.value = 0.0001;
      const droneFilter = ctx.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.value = 540;
      this.droneGain.connect(droneFilter);
      droneFilter.connect(this.masterGain);

      const freqs = [73.42, 110.0, 146.83, 147.25];
      this.droneOscs = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        const g = ctx.createGain();
        g.gain.value = idx === 0 ? 0.38 : idx === 1 ? 0.25 : 0.16;
        osc.connect(g);
        g.connect(this.droneGain!);
        osc.start();
        return osc;
      });
    }

    const now = ctx.currentTime;
    this.droneGain.gain.cancelScheduledValues(now);
    this.droneGain.gain.setTargetAtTime(0.16, now, 1.1);

    // Soft monsoon rain wash
    if (!this.rainSource) {
      const sampleRate = ctx.sampleRate;
      const length = sampleRate * 3;
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.03 * white) / 1.03;
        lastOut = data[i];
        data[i] *= 2.4;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 900;
      filter.Q.value = 0.65;

      this.rainGain = ctx.createGain();
      this.rainGain.gain.value = 0.0001;

      source.connect(filter);
      filter.connect(this.rainGain);
      this.rainGain.connect(this.masterGain);
      source.start();
      this.rainSource = source;
    }

    this.updateRainLevel();
  }

  private updateRainLevel(): void {
    if (!this.ctx || !this.rainGain) return;
    const now = this.ctx.currentTime;
    const target =
      this.currentMood === 'monsoon'
        ? 0.11
        : this.currentMood === 'heartbreak'
          ? 0.14
          : this.currentMood === 'longing'
            ? 0.05
            : 0.02;
    this.rainGain.gain.cancelScheduledValues(now);
    this.rainGain.gain.setTargetAtTime(target, now, 1.2);
  }

  private playBansuriNote(freq: number, durationSec: number, volume = 0.2): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.delayNode) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    harmonic.type = 'triangle';
    // Gentle meend glide into the pitch
    osc.frequency.setValueAtTime(freq * 0.985, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.16);
    harmonic.frequency.setValueAtTime(freq * 2 * 0.985, now);
    harmonic.frequency.exponentialRampToValueAtTime(freq * 2, now + 0.16);

    // Subtle breath vibrato
    lfo.frequency.value = 4.6;
    lfoGain.gain.value = freq * 0.0065;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const harmGain = ctx.createGain();
    harmGain.gain.value = 0.11;

    filter.type = 'lowpass';
    filter.frequency.value = 1650;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(volume, now + Math.min(0.45, durationSec * 0.32));
    env.gain.setValueAtTime(volume * 0.88, now + durationSec * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    harmonic.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc.start(now);
    harmonic.start(now);
    lfo.start(now);

    const stopAt = now + durationSec + 0.06;
    osc.stop(stopAt);
    harmonic.stop(stopAt);
    lfo.stop(stopAt);
  }

  private playSitarPluck(freq: number, volume = 0.14): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.delayNode) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2.003, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.28;

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq * 3.1, now);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.4, now + 0.7);
    filter.Q.value = 2.4;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(volume, now + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.5);
    overtone.stop(now + 1.5);
  }

  private scheduleNextBarNote(): void {
    if (!this.isPlaying || this.isPaused) return;
    const scale = RAAG_SCALES[this.currentMood];
    const phrase = PHRASES[this.phraseIndex % PHRASES.length];
    const degree = phrase[this.noteStep % phrase.length];
    const freq = scale[degree % scale.length];

    const isLongCadence = this.noteStep === phrase.length - 1 || this.noteStep === 3;
    const duration = isLongCadence ? 2.4 : 1.35;

    this.playBansuriNote(freq, duration, 0.16);

    if (this.noteStep % 2 === 0) {
      const sitarFreq = scale[(degree + 2) % scale.length] * 0.5;
      this.playSitarPluck(sitarFreq, 0.095);
    }

    this.noteStep += 1;
    if (this.noteStep >= phrase.length) {
      this.noteStep = 0;
      this.phraseIndex = (this.phraseIndex + 1) % PHRASES.length;
    }

    const nextWaitMs = isLongCadence ? 2150 : 1180;
    this.schedulerId = window.setTimeout(() => this.scheduleNextBarNote(), nextWaitMs);
  }

  public start(mood: EyeMood = 'monsoon'): void {
    this.currentMood = mood;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isPaused = false;
    this.startDroneAndRain(ctx);

    if (!this.isPlaying) {
      this.isPlaying = true;
      this.scheduleNextBarNote();
    }
  }

  public setMood(mood: EyeMood): void {
    this.currentMood = mood;
    this.updateRainLevel();
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(muted || this.isPaused ? 0 : 0.42, now, 0.08);
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setPaused(paused: boolean): void {
    this.isPaused = paused;
    if (paused && this.schedulerId !== null) {
      window.clearTimeout(this.schedulerId);
      this.schedulerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(paused || this.isMuted ? 0 : 0.42, now, 0.12);
    }
    if (!paused && this.isPlaying && this.schedulerId === null) {
      this.schedulerId = window.setTimeout(() => this.scheduleNextBarNote(), 420);
    }
  }

  public playChoiceChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const scale = RAAG_SCALES[this.currentMood];
    const jitter = 0.97 + Math.random() * 0.06;
    this.playSitarPluck(scale[2] * jitter, 0.15);
    window.setTimeout(() => {
      if (!this.isMuted) this.playSitarPluck(scale[4] * jitter, 0.12);
    }, 110);
  }

  public playVerseSuccess(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const scale = RAAG_SCALES[this.currentMood];
    [0, 2, 4, 6].forEach((deg, idx) => {
      window.setTimeout(() => {
        if (!this.isMuted) {
          this.playSitarPluck(scale[deg % scale.length], 0.16);
          if (idx === 3) {
            this.playBansuriNote(scale[deg % scale.length], 1.8, 0.18);
          }
        }
      }, idx * 120);
    });
  }

  public playVerseMiss(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(112, now + 0.18);
    env.gain.setValueAtTime(0.14, now);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  public playWhisperCatch(streak: number): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const scale = RAAG_SCALES[this.currentMood];
    const note = scale[streak % scale.length] * 1.5;
    this.playSitarPluck(note, 0.15);
  }

  public playRecitePhrase(mood: EyeMood): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const scale = RAAG_SCALES[mood];
    [0, 2, 4, 3].forEach((deg, idx) => {
      window.setTimeout(() => {
        if (!this.isMuted) {
          this.playBansuriNote(scale[deg % scale.length], 0.9, 0.17);
        }
      }, idx * 240);
    });
  }

  public playEndingChord(endingId: EndingId): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const mood: EyeMood =
      endingId === 'hijr' ? 'heartbreak' : endingId === 'wisaal' ? 'dawn' : 'warmth';
    const scale = RAAG_SCALES[mood];
    [0, 2, 4, 5].forEach((deg, idx) => {
      window.setTimeout(() => {
        if (!this.isMuted) {
          this.playSitarPluck(scale[deg % scale.length], 0.14);
          if (idx === 3) {
            this.playBansuriNote(scale[deg % scale.length], 2.6, 0.2);
          }
        }
      }, idx * 180);
    });
  }
}

export const ghazalAudio = new GhazalAudioEngine();
