import React, {useEffect, useRef, useState} from 'react';
import {Pause, Play, RotateCcw, Volume2, VolumeX, Copy, Check} from 'lucide-react';
import {
  FULL_VOICEOVER_SCRIPT,
  REEL_SCENES,
  ReelScene,
} from '../data/fashionData';

interface ReelPlayerStudioProps {
  externalPlayTrigger: number;
}

const TOTAL_DURATION = 20;

export const ReelPlayerStudio: React.FC<ReelPlayerStudioProps> = ({
  externalPlayTrigger,
}) => {
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [voiceoverEnabled, setVoiceoverEnabled] = useState<boolean>(true);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [copiedScript, setCopiedScript] = useState<boolean>(false);
  const lastSpokenSceneRef = useRef<number | null>(null);

  const activeScene: ReelScene =
    REEL_SCENES.find(
      (scene) => currentTime >= scene.startSec && currentTime < scene.endSec,
    ) ?? REEL_SCENES[REEL_SCENES.length - 1];

  useEffect(() => {
    if (externalPlayTrigger > 0) {
      setCurrentTime(0);
      lastSpokenSceneRef.current = null;
      setIsPlaying(true);
    }
  }, [externalPlayTrigger]);

  useEffect(() => {
    if (!isPlaying) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = Number((prev + 0.1).toFixed(1));
        if (next >= TOTAL_DURATION) {
          setIsPlaying(false);
          return TOTAL_DURATION;
        }
        return next;
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying || !voiceoverEnabled) {
      return;
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    if (lastSpokenSceneRef.current !== activeScene.id) {
      lastSpokenSceneRef.current = activeScene.id;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(activeScene.voiceoverLine);
      utterance.rate = 0.94;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  }, [activeScene, isPlaying, voiceoverEnabled]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleTogglePlay = () => {
    if (currentTime >= TOTAL_DURATION) {
      setCurrentTime(0);
      lastSpokenSceneRef.current = null;
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    lastSpokenSceneRef.current = null;
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleSelectScene = (scene: ReelScene) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    lastSpokenSceneRef.current = null;
    setCurrentTime(scene.startSec);
  };

  const handleCopyVoiceover = async () => {
    try {
      await navigator.clipboard.writeText(FULL_VOICEOVER_SCRIPT);
      setCopiedScript(true);
      window.setTimeout(() => setCopiedScript(false), 2000);
    } catch {
      setCopiedScript(false);
    }
  };

  const progressPercent = Math.min(100, (currentTime / TOTAL_DURATION) * 100);

  return (
    <section
      id="reel-studio"
      className="border-b border-[#E3DAC9] bg-[#F6F1E7] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#702333] uppercase">
              02 · 20-Second Fashion Education Reel
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1D1715] sm:text-4xl">
              Royal Heritage Reel &amp; YouTube Short Preview
            </h2>
          </div>
          <p className="text-sm text-[#5A4E49] max-w-md">
            Ready-to-film 9:16 vertical storyboard synced with voiceover cues, on-screen editorial titles, and silk palette references for @itsmy.wedding.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left: Interactive 9:16 Reel Stage */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[340px] rounded-xl border border-[#D8CCB8] bg-[#1D1715] p-3 shadow-sm">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-[#2A201D]">
                {REEL_SCENES.map((scene) => {
                  const isActive = scene.id === activeScene.id;
                  const hasFailed = failedImages[scene.id];

                  return (
                    <div
                      key={scene.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    >
                      {!hasFailed ? (
                        <img
                          src={scene.imagePath}
                          alt={scene.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({...prev, [scene.id]: true}))
                          }
                          className={`h-full w-full object-cover transition-transform duration-[4000ms] ease-out ${
                            isActive && isPlaying ? 'scale-105' : 'scale-100'
                          }`}
                        />
                      ) : (
                        <div
                          className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
                          style={{
                            background: `linear-gradient(155deg, ${scene.swatchHexes[0]} 0%, #1D1715 100%)`,
                          }}
                        >
                          <p className="font-serif text-xl text-[#F1E7D5]">
                            {scene.visualDirection}
                          </p>
                        </div>
                      )}

                      {/* Measured Scrim for >= 4.5:1 Text Contrast */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/55" />

                      {/* Top Heritage Brand Header inside Reel Frame */}
                      <div className="absolute inset-x-0 top-0 p-4 pt-6 text-center">
                        <p className="font-serif text-xs tracking-[0.22em] text-[#F1E7D5]/90 uppercase">
                          LAKSHVIORAVASTRE
                        </p>
                        <p className="mt-1 text-[11px] tracking-[0.14em] text-[#C5A15B] uppercase">
                          The Art of Fashion Design
                        </p>
                      </div>

                      {/* Center / Lower Editorial On-Screen Text */}
                      <div className="absolute inset-x-0 bottom-0 p-5 pb-6">
                        <div className="mb-3 flex items-center gap-1.5">
                          {scene.swatchHexes.map((hex) => (
                            <span
                              key={hex}
                              className="h-3.5 w-3.5 rounded-sm border border-white/40"
                              style={{backgroundColor: hex}}
                              title={hex}
                            />
                          ))}
                          <span className="ml-2 font-mono text-[11px] text-[#F1E7D5]/80 tabular-nums">
                            {scene.timeLabel}
                          </span>
                        </div>

                        <h3 className="font-serif text-2xl font-semibold leading-tight text-[#FBF9F5]">
                          {scene.onScreenText}
                        </h3>

                        <p className="mt-2 text-xs leading-relaxed text-[#F1E7D5]/90 italic">
                          &ldquo;{scene.voiceoverLine}&rdquo;
                        </p>

                        <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3 text-[11px] text-[#F1E7D5]/80">
                          <span>itsmy.wedding</span>
                          <span className="font-mono tabular-nums">
                            Scene {scene.id}/5
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Top Segmented Progress Bars (Authentic Reel/Short Timeline) */}
                <div className="absolute inset-x-3 top-2.5 z-20 grid grid-cols-5 gap-1">
                  {REEL_SCENES.map((scene) => {
                    let fillPct = 0;
                    if (currentTime >= scene.endSec) {
                      fillPct = 100;
                    } else if (currentTime > scene.startSec) {
                      fillPct =
                        ((currentTime - scene.startSec) /
                          (scene.endSec - scene.startSec)) *
                        100;
                    }
                    return (
                      <div
                        key={scene.id}
                        className="h-0.5 w-full overflow-hidden rounded-full bg-white/30"
                      >
                        <div
                          className="h-full bg-[#C5A15B] transition-all duration-100"
                          style={{width: `${fillPct}%`}}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Player Transport Controls */}
              <div className="mt-3 flex items-center justify-between gap-2 px-1 text-[#F1E7D5]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#702333] px-3 py-2 text-xs font-medium text-[#F1E7D5] hover:bg-[#8A2C40] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>{currentTime >= TOTAL_DURATION ? 'Replay' : 'Play'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    aria-label="Restart 20-second reel"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#3E322D] text-[#F1E7D5] hover:bg-[#2E2420] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (
                        voiceoverEnabled &&
                        typeof window !== 'undefined' &&
                        'speechSynthesis' in window
                      ) {
                        window.speechSynthesis.cancel();
                      }
                      setVoiceoverEnabled((prev) => !prev);
                    }}
                    aria-label={
                      voiceoverEnabled ? 'Mute voiceover' : 'Enable voiceover'
                    }
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#3E322D] px-2.5 text-xs text-[#F1E7D5] hover:bg-[#2E2420] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {voiceoverEnabled ? (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#C5A15B]" aria-hidden="true" />
                        <span>Voice On</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-[#A89B93]" aria-hidden="true" />
                        <span>Muted</span>
                      </>
                    )}
                  </button>
                </div>

                <span className="font-mono text-xs text-[#D6C9B8] tabular-nums whitespace-nowrap">
                  {currentTime.toFixed(1)}s / 20.0s
                </span>
              </div>

              {/* Scrubber Range */}
              <div className="mt-2 px-1">
                <label htmlFor="reel-scrubber" className="sr-only">
                  Seek reel timeline
                </label>
                <input
                  id="reel-scrubber"
                  type="range"
                  min={0}
                  max={TOTAL_DURATION}
                  step={0.1}
                  value={currentTime}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    lastSpokenSceneRef.current = null;
                    setCurrentTime(val);
                  }}
                  className="h-1.5 w-full cursor-pointer accent-[#C5A15B]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#A89B93] tabular-nums">
                  <span>00s</span>
                  <span>{Math.round(progressPercent)}%</span>
                  <span>20s</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Synchronized 5-Beat Production Table & Voiceover Script */}
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-xl border border-[#DFD5C3] bg-[#FBF9F5] p-6">
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#EAE2D3] pb-4">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1D1715]">
                    Shot-by-Shot Storyboard (20 Seconds)
                  </h3>
                  <p className="mt-1 text-xs text-[#5A4E49]">
                    Click any timestamp row to jump the Reel preview directly to that beat.
                  </p>
                </div>
                <span className="font-mono text-xs text-[#702333] tabular-nums whitespace-nowrap">
                  5 Beats · 9:16
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#EAE2D3] text-xs font-medium text-[#6C5F58] uppercase tracking-wider">
                      <th className="py-2.5 pr-4">Time</th>
                      <th className="py-2.5 pr-4">Visual Direction</th>
                      <th className="py-2.5">On-Screen Text</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE9DC]">
                    {REEL_SCENES.map((scene) => {
                      const isCurrent = scene.id === activeScene.id;
                      return (
                        <tr
                          key={scene.id}
                          onClick={() => handleSelectScene(scene)}
                          className={`cursor-pointer transition-colors ${
                            isCurrent
                              ? 'bg-[#F3ECE0]'
                              : 'hover:bg-[#F7F3EA]'
                          }`}
                        >
                          <td className="py-3.5 pr-4 align-top font-mono text-xs font-medium text-[#702333] tabular-nums whitespace-nowrap">
                            {scene.timeLabel}
                          </td>
                          <td className="py-3.5 pr-4 align-top text-[#1D1715]">
                            <div className="font-medium">{scene.visualDirection}</div>
                            <div className="mt-1.5 flex items-center gap-1">
                              {scene.swatchHexes.map((hex) => (
                                <span
                                  key={hex}
                                  className="inline-block h-3 w-5 rounded-xs border border-black/10"
                                  style={{backgroundColor: hex}}
                                />
                              ))}
                            </div>
                          </td>
                          <td className="py-3.5 align-top font-serif text-base font-medium text-[#1D1715]">
                            &ldquo;{scene.onScreenText}&rdquo;
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Voiceover Script Card */}
            <div className="rounded-xl border border-[#DFD5C3] bg-[#FBF9F5] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE2D3] pb-4">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1D1715]">
                    Voiceover Script
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5A4E49]">
                    Estimated read time: 18 seconds · Warm, measured luxury cadence
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyVoiceover}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D8CCB8] bg-[#F6F1E7] px-3 py-1.5 text-xs font-medium text-[#1D1715] hover:bg-[#EDE4D4] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedScript ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#176B50]" aria-hidden="true" />
                      <span>Copied Script</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Voiceover</span>
                    </>
                  )}
                </button>
              </div>

              <blockquote className="mt-4 font-serif text-xl italic leading-relaxed text-[#2C221E]">
                &ldquo;{FULL_VOICEOVER_SCRIPT}&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
