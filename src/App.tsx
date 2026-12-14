import { useCallback, useEffect, useRef, useState } from 'react';
import { ghazalAudio } from './audio/ghazalAudio';
import {
  AtmosphereCanvas,
  type AtmosphereCanvasHandle,
} from './components/AtmosphereCanvas';
import { DiwanModal } from './components/DiwanModal';
import { EndingModal } from './components/EndingModal';
import { GameHud } from './components/GameHud';
import { PauseModal } from './components/PauseModal';
import { RainWhisperGame } from './components/RainWhisperGame';
import { StoryPanel } from './components/StoryPanel';
import { TitleScreen } from './components/TitleScreen';
import { ZoyaEyesStage } from './components/ZoyaEyesStage';
import {
  SAVE_STORAGE_KEY,
  advanceBeat,
  applyInterludeResult,
  applyStoryChoice,
  createInitialSession,
  createSavePayload,
  evaluateVerseChoice,
  parseSavedProgress,
  resumeFromSave,
} from './game/engine';
import {
  ALL_SHER_IDS,
  ART_ASSETS,
  ENDINGS,
  SHAYARI_ANTHOLOGY,
  STORY_BEATS,
} from './game/poetryData';
import type { EndingId, GameSessionState, SavedProgress } from './game/types';

function readSavedProgress(): SavedProgress | null {
  try {
    return parseSavedProgress(window.localStorage.getItem(SAVE_STORAGE_KEY));
  } catch {
    return null;
  }
}

function writeSavedProgress(payload: SavedProgress): void {
  try {
    window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota / privacy mode failures
  }
}

export default function App() {
  const [savedProgress, setSavedProgress] = useState<SavedProgress | null>(() =>
    readSavedProgress(),
  );
  const [session, setSession] = useState<GameSessionState>(() => {
    const saved = readSavedProgress();
    const base = createInitialSession(saved);
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return { ...base, phase: 'playing' };
    }
    return base;
  });

  const [isDiwanOpen, setIsDiwanOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [sceneArtFailed, setSceneArtFailed] = useState<Record<string, boolean>>({});
  const [highlightVerse, setHighlightVerse] = useState(false);

  const canvasRef = useRef<AtmosphereCanvasHandle | null>(null);
  const unlockedEndingsRef = useRef<EndingId[]>(savedProgress?.unlockedEndings ?? []);

  const currentBeat = STORY_BEATS[Math.min(session.beatIndex, STORY_BEATS.length - 1)];
  const activeSher =
    session.phase === 'gameover' && session.endingId
      ? SHAYARI_ANTHOLOGY[ENDINGS[session.endingId].sherId]
      : SHAYARI_ANTHOLOGY[currentBeat.eyeSherId];

  const activeSceneArtId =
    session.phase === 'gameover' && session.endingId
      ? ENDINGS[session.endingId].sceneArt
      : currentBeat.sceneArt;

  // Mirror game state machine to document.body.dataset.state
  useEffect(() => {
    document.body.dataset.state = session.phase;
  }, [session.phase]);

  // Keep music mood & pause synced with story state
  useEffect(() => {
    ghazalAudio.setMood(session.activeEyeMood);
  }, [session.activeEyeMood]);

  useEffect(() => {
    ghazalAudio.setPaused(session.phase === 'paused');
  }, [session.phase]);

  // Persist progress whenever meaningful session state updates
  useEffect(() => {
    if (session.phase === 'title') return;
    const payload = createSavePayload(session, unlockedEndingsRef.current);
    unlockedEndingsRef.current = payload.unlockedEndings;
    setSavedProgress(payload);
    writeSavedProgress(payload);
  }, [
    session.beatIndex,
    session.collectedSherIds,
    session.endingId,
    session.meters,
    session.phase,
    session.resonance,
    session.versesMastered,
    session.whispersCaught,
  ]);

  const pulseVerseGlow = useCallback(() => {
    setHighlightVerse(true);
    window.setTimeout(() => setHighlightVerse(false), 650);
  }, []);

  const startNewJourney = useCallback(() => {
    (document.activeElement as HTMLElement | null)?.blur();
    document.body.dataset.state = 'playing';
    const fresh = createInitialSession(savedProgress);
    setIsDiwanOpen(false);
    setSession({ ...fresh, phase: 'playing' });
    ghazalAudio.start(fresh.activeEyeMood);
    ghazalAudio.playChoiceChime();
    canvasRef.current?.triggerBurst(0.5, 0.38, '#d8a657');
  }, [savedProgress]);

  const continueSavedJourney = useCallback(() => {
    if (!savedProgress) {
      startNewJourney();
      return;
    }
    (document.activeElement as HTMLElement | null)?.blur();
    document.body.dataset.state = 'playing';
    const resumed = resumeFromSave(savedProgress);
    setIsDiwanOpen(false);
    setSession(resumed);
    ghazalAudio.start(resumed.activeEyeMood);
    ghazalAudio.playChoiceChime();
  }, [savedProgress, startNewJourney]);

  const handleToggleMute = useCallback(() => {
    const next = !ghazalAudio.getMuted();
    ghazalAudio.setMuted(next);
    setIsMuted(next);
  }, []);

  const handleContinueBeat = useCallback(() => {
    ghazalAudio.playChoiceChime();
    setSession((prev) => {
      const next = advanceBeat(prev);
      if (next.phase === 'gameover' && next.endingId) {
        ghazalAudio.playEndingChord(next.endingId);
      }
      return next;
    });
  }, []);

  const handleSolveVerse = useCallback(
    (word: string, fastBonus: boolean) => {
      setSession((prev) => {
        const next = evaluateVerseChoice(prev, word, fastBonus);
        if (next.pendingPuzzleFeedback?.isCorrect) {
          ghazalAudio.playVerseSuccess();
          pulseVerseGlow();
          canvasRef.current?.triggerBurst(0.5, 0.36, '#e7bf78');
        } else {
          ghazalAudio.playVerseMiss();
        }
        return next;
      });
    },
    [pulseVerseGlow],
  );

  const handleSelectChoice = useCallback(
    (choiceId: string) => {
      ghazalAudio.playChoiceChime();
      pulseVerseGlow();
      canvasRef.current?.triggerBurst(0.5, 0.42, '#d8a657');
      setSession((prev) => applyStoryChoice(prev, choiceId));
    },
    [pulseVerseGlow],
  );

  const handleWhisperCatch = useCallback((normX: number, normY: number, streak: number) => {
    ghazalAudio.playWhisperCatch(streak);
    canvasRef.current?.triggerBurst(normX, normY, '#f5d58e');
  }, []);

  const handleCompleteInterlude = useCallback((caughtCount: number) => {
    const interlude = currentBeat.rainInterlude;
    if (!interlude) return;
    ghazalAudio.playVerseSuccess();
    setSession((prev) =>
      applyInterludeResult(prev, caughtCount, interlude.targetCount, interlude.bonusSherId),
    );
  }, [currentBeat.rainInterlude]);

  // Unified keyboard bindings (Enter/Space on title or dialogue, 1-4 for options, M mute, D Diwan, P/Esc pause)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;

      if (e.key === 'm' || e.key === 'M') {
        handleToggleMute();
        return;
      }

      if (e.key === 'Escape') {
        if (isDiwanOpen) {
          setIsDiwanOpen(false);
          return;
        }
        if (session.phase === 'playing') {
          setSession((prev) => ({ ...prev, phase: 'paused' }));
        } else if (session.phase === 'paused') {
          setSession((prev) => ({ ...prev, phase: 'playing' }));
        }
        return;
      }

      if ((e.key === 'p' || e.key === 'P') && !isDiwanOpen) {
        if (session.phase === 'playing') {
          setSession((prev) => ({ ...prev, phase: 'paused' }));
        } else if (session.phase === 'paused') {
          setSession((prev) => ({ ...prev, phase: 'playing' }));
        }
        return;
      }

      if ((e.key === 'd' || e.key === 'D') && session.phase !== 'paused') {
        setIsDiwanOpen((prev) => !prev);
        return;
      }

      if (isDiwanOpen) return;

      if (session.phase === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        startNewJourney();
        return;
      }

      if (session.phase !== 'playing') return;

      const beat = STORY_BEATS[session.beatIndex];
      if (!beat) return;

      // Space or Enter advances dialogue or completed feedback states
      if (e.key === ' ' || e.key === 'Enter') {
        const canAdvance =
          beat.kind === 'dialogue' ||
          (beat.kind === 'verse_puzzle' && Boolean(session.pendingPuzzleFeedback?.isCorrect)) ||
          (beat.kind === 'choice' && Boolean(session.pendingChoiceOutcome));
        if (canAdvance) {
          e.preventDefault();
          handleContinueBeat();
        }
        return;
      }

      // 1-4 quick selection for verse petals or emotional choices
      const digit = Number.parseInt(e.key, 10);
      if (digit >= 1 && digit <= 4) {
        if (
          beat.kind === 'verse_puzzle' &&
          beat.versePuzzle &&
          !session.pendingPuzzleFeedback?.isCorrect
        ) {
          const opt = beat.versePuzzle.options[digit - 1];
          if (opt) handleSolveVerse(opt.word, true);
        } else if (beat.kind === 'choice' && beat.choices && !session.pendingChoiceOutcome) {
          const opt = beat.choices[digit - 1];
          if (opt) handleSelectChoice(opt.id);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleContinueBeat,
    handleSelectChoice,
    handleSolveVerse,
    handleToggleMute,
    isDiwanOpen,
    session.beatIndex,
    session.pendingChoiceOutcome,
    session.pendingPuzzleFeedback,
    session.phase,
    startNewJourney,
  ]);

  const hasSavedResume = Boolean(savedProgress && savedProgress.beatIndex > 0);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0b0d14] text-[#f4ead5]">
      {/* Hand-Drawn Chapter Backdrop (sibling behind canvas when playing) */}
      {session.phase !== 'title' && (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          {!sceneArtFailed[activeSceneArtId] ? (
            <img
              src={ART_ASSETS.scenes[activeSceneArtId]}
              alt={`Hand-drawn backdrop for ${currentBeat.chapterTitle}`}
              referrerPolicy="no-referrer"
              onError={() =>
                setSceneArtFailed((prev) => ({ ...prev, [activeSceneArtId]: true }))
              }
              className="h-full w-full scale-[1.09] object-cover object-center opacity-55 transition-opacity duration-500"
            />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(circle_at_50%_30%,#1e2235_0%,#0c0e17_75%)]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#090b12]/80 via-[#0b0e18]/55 to-[#090b12]/94" />
        </div>
      )}

      {/* Isolated Canvas Atmospheric Layer */}
      <AtmosphereCanvas
        ref={canvasRef}
        mood={session.activeEyeMood}
        paused={session.phase === 'paused'}
      />

      {session.phase === 'title' ? (
        <TitleScreen
          hasSavedJourney={hasSavedResume}
          collectedCount={session.collectedSherIds.length}
          totalShers={ALL_SHER_IDS.length}
          onStartNew={startNewJourney}
          onContinue={continueSavedJourney}
          onOpenDiwan={() => setIsDiwanOpen(true)}
        />
      ) : (
        <main className="relative z-20 flex h-full w-full flex-col justify-between overflow-y-auto">
          {/* World-Matched Perimeter HUD */}
          <GameHud
            chapterNumber={currentBeat.chapterNumber}
            chapterTitle={currentBeat.chapterTitle}
            beatIndex={session.beatIndex}
            totalBeats={STORY_BEATS.length}
            meters={session.meters}
            resonance={session.resonance}
            combo={session.combo}
            collectedCount={session.collectedSherIds.length}
            totalShers={ALL_SHER_IDS.length}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onOpenDiwan={() => setIsDiwanOpen(true)}
            onPause={() => setSession((prev) => ({ ...prev, phase: 'paused' }))}
          />

          {/* Centerpiece: Zoya's Living Hand-Drawn Eyes with Reflected Shayari */}
          <div className="mt-20 flex flex-1 flex-col items-center justify-center gap-4 py-2 sm:mt-20 sm:gap-5">
            <ZoyaEyesStage
              mood={session.activeEyeMood}
              sher={activeSher}
              maskedPrompt={
                currentBeat.kind === 'verse_puzzle' &&
                currentBeat.versePuzzle &&
                !session.pendingPuzzleFeedback?.isCorrect
                  ? {
                      urduLine: currentBeat.versePuzzle.urduPromptWithBlank,
                      hinglishLine1: currentBeat.versePuzzle.promptLine1,
                      hinglishLine2: currentBeat.versePuzzle.promptLine2WithBlank,
                    }
                  : null
              }
              highlightVerse={highlightVerse}
              onEyesClick={() => {
                ghazalAudio.playRecitePhrase(session.activeEyeMood);
                canvasRef.current?.triggerBurst(0.5, 0.34, '#d8a657');
                pulseVerseGlow();
              }}
            />

            {/* Bottom Interactive Story or Rain/Firefly Mini-Game */}
            {currentBeat.kind === 'rain_interlude' && currentBeat.rainInterlude ? (
              <RainWhisperGame
                config={currentBeat.rainInterlude}
                paused={session.phase === 'paused' || isDiwanOpen}
                onCatchToken={handleWhisperCatch}
                onComplete={handleCompleteInterlude}
              />
            ) : (
              <StoryPanel
                beat={currentBeat}
                pendingChoiceOutcome={session.pendingChoiceOutcome}
                pendingPuzzleFeedback={session.pendingPuzzleFeedback}
                onContinue={handleContinueBeat}
                onSolveVerse={handleSolveVerse}
                onSelectChoice={handleSelectChoice}
              />
            )}
          </div>
        </main>
      )}

      {/* Diwan-e-Ishq Poetry Diary Modal */}
      {isDiwanOpen && (
        <DiwanModal
          collectedSherIds={session.collectedSherIds}
          onClose={() => setIsDiwanOpen(false)}
        />
      )}

      {/* Pause Modal */}
      {session.phase === 'paused' && !isDiwanOpen && (
        <PauseModal
          chapterTitle={currentBeat.chapterTitle}
          resonance={session.resonance}
          collectedCount={session.collectedSherIds.length}
          totalShers={ALL_SHER_IDS.length}
          onResume={() => setSession((prev) => ({ ...prev, phase: 'playing' }))}
          onRestart={startNewJourney}
          onReturnTitle={() => setSession((prev) => ({ ...prev, phase: 'title' }))}
        />
      )}

      {/* Ending / Finale Modal */}
      {session.phase === 'gameover' && session.endingId && !isDiwanOpen && (
        <EndingModal
          endingId={session.endingId}
          resonance={session.resonance}
          versesMastered={session.versesMastered}
          whispersCaught={session.whispersCaught}
          collectedCount={session.collectedSherIds.length}
          totalShers={ALL_SHER_IDS.length}
          meters={session.meters}
          onPlayAgain={startNewJourney}
          onOpenDiwan={() => setIsDiwanOpen(true)}
          onReturnTitle={() => setSession((prev) => ({ ...prev, phase: 'title' }))}
        />
      )}
    </div>
  );
}
