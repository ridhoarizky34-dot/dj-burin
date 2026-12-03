import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Disc3,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LIVE_MIXES } from '../data/epkData';

type YouTubePlayerState = -1 | 0 | 1 | 2 | 3 | 5;

interface YouTubePlayer {
  destroy(): void;
  getCurrentTime(): number;
  getDuration(): number;
  getIframe(): HTMLIFrameElement;
  isMuted(): boolean;
  mute(): void;
  pauseVideo(): void;
  playVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  unMute(): void;
}

interface YouTubePlayerEvent {
  data: YouTubePlayerState;
  target: YouTubePlayer;
}

interface YouTubeApi {
  Player: new (
    element: HTMLElement,
    options: {
      events: {
        onError: (event: { data: number }) => void;
        onReady: (event: { target: YouTubePlayer }) => void;
        onStateChange: (event: YouTubePlayerEvent) => void;
      };
      height?: string;
      playerVars?: Record<string, number | string>;
      videoId: string;
      width?: string;
    },
  ) => YouTubePlayer;
}

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let youtubeApiPromise: Promise<YouTubeApi> | null = null;

function loadYouTubeApi(): Promise<YouTubeApi> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (youtubeApiPromise) return youtubeApiPromise;

  youtubeApiPromise = new Promise((resolve, reject) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      if (window.YT) {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube player API did not initialize.'));
      }
    };

    let script = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
    script.onerror = () => reject(new Error('Could not load the YouTube player.'));
  });

  return youtubeApiPromise;
}

function formatDuration(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.floor(totalSeconds % 60);
  return [hrs, mins, secs]
    .map((val) => (val < 10 ? `0${val}` : String(val)))
    .join(':');
}

const mix = LIVE_MIXES[0];
const youtubeVideoId = 'SGBmea0F-7M';

export function MixesSection() {
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showCues, setShowCues] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [playerError, setPlayerError] = useState<string | null>(null);

  useEffect(() => {
    let disposed = false;

    loadYouTubeApi()
      .then((api) => {
        const container = playerContainerRef.current;
        if (disposed || !container) return;

        playerRef.current = new api.Player(container, {
          videoId: youtubeVideoId,
          playerVars: {
            controls: 0,
            enablejsapi: 1,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: ({ target }) => {
              const iframe = target.getIframe();
              iframe.title = 'YouTube audio player';
              iframe.style.width = '100%';
              iframe.style.height = '100%';
              iframe.style.minHeight = '200px';
              iframe.style.aspectRatio = '16 / 9';
              setIsReady(true);
              const videoDuration = target.getDuration();
              if (Number.isFinite(videoDuration) && videoDuration > 0) {
                setDuration(videoDuration);
              }
            },
            onStateChange: ({ data, target }) => {
              setIsPlaying(data === 1);
              if (data === 0) setCurrentTime(0);
              const videoDuration = target.getDuration();
              if (Number.isFinite(videoDuration) && videoDuration > 0) {
                setDuration(videoDuration);
              }
            },
            onError: ({ data }) => {
              setPlayerError(`YouTube gagal memutar video (kode ${data}).`);
            },
          },
        });
      })
      .catch((error: unknown) => {
        if (!disposed) {
          setPlayerError(
            error instanceof Error
              ? error.message
              : 'YouTube player gagal dimuat.',
          );
        }
      });

    return () => {
      disposed = true;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      const time = player.getCurrentTime();
      const videoDuration = player.getDuration();
      if (Number.isFinite(time)) setCurrentTime(time);
      if (Number.isFinite(videoDuration) && videoDuration > 0) {
        setDuration(videoDuration);
      }
    }, 500);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const handleTogglePlay = () => {
    const player = playerRef.current;
    if (!player || !isReady) return;
    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  };

  const handleSeek = (clientX: number, rect: DOMRect) => {
    if (!duration || !playerRef.current) return;
    const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const time = pct * duration;
    setCurrentTime(time);
    playerRef.current.seekTo(time, true);
  };

  const handleKeySeek = (deltaSeconds: number) => {
    const player = playerRef.current;
    if (!player || !duration) return;
    const time = Math.max(0, Math.min(duration, currentTime + deltaSeconds));
    setCurrentTime(time);
    player.seekTo(time, true);
  };

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player) return;
    const nextMuted = !player.isMuted();
    if (nextMuted) {
      player.mute();
    } else {
      player.unMute();
    }
    setIsMuted(nextMuted);
  };

  return (
    <section id="mixes" className="py-16 md:py-20 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 md:px-12 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] leading-4 uppercase text-primary tracking-[0.18em]">
              Audio Mixes &amp; Live Sets
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.015em] text-on-surface text-balance">
              Recorded Live From the Booth
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            aria-pressed={isMuted}
            disabled={!isReady}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[6px] bg-surface-container border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary font-mono text-[11px] uppercase tracking-[0.06em] transition-colors duration-150 self-start sm:self-auto whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-error" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4 text-primary" aria-hidden="true" />
            )}
            <span>{isMuted ? 'Audio Muted' : 'Audio Output On'}</span>
          </button>
        </div>

        <article className="bg-surface-container border border-outline-variant rounded-[12px] p-6 flex flex-col gap-6 w-full max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            {!imgFailed ? (
              <img
                src={mix.artworkUrl}
                alt={mix.artworkAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-24 h-24 rounded-[6px] object-cover object-top border border-outline-variant shrink-0"
              />
            ) : (
              <div
                aria-hidden="true"
                className="w-24 h-24 rounded-[6px] border border-outline-variant bg-gradient-to-br from-surface-container-highest to-primary-container flex items-center justify-center shrink-0"
              >
                <Disc3 className="w-9 h-9 text-primary" />
              </div>
            )}

            <div className="flex-1 flex flex-col gap-1.5 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] leading-4 uppercase text-primary tracking-[0.06em]">
                  {mix.locationLabel}
                </span>
                <span className="font-mono text-[11px] leading-4 text-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
                  {mix.bpm} BPM
                </span>
              </div>
              <h3 className="font-title text-[18px] leading-[26px] font-semibold text-on-surface">
                {mix.title}
              </h3>
              <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                {mix.description}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="overflow-hidden rounded-[6px] border border-outline-variant bg-surface-container-low">
              <div
                ref={playerContainerRef}
                className="w-full aspect-video min-h-[200px]"
              />
            </div>

            <div className="bg-surface-container-low border border-outline-variant rounded-[6px] p-4 flex flex-col gap-2">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  disabled={!isReady}
                  aria-label={`${isPlaying ? 'Pause' : 'Play'} ${mix.title}`}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary shrink-0 transition-colors duration-150 hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  )}
                </button>

                <div className="flex-1 flex flex-col gap-1.5">
                  <div
                    role="slider"
                    tabIndex={isReady ? 0 : -1}
                    aria-label={`Seek position for ${mix.title}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progressPct)}
                    onClick={(event) =>
                      handleSeek(
                        event.clientX,
                        event.currentTarget.getBoundingClientRect(),
                      )
                    }
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowRight') {
                        event.preventDefault();
                        handleKeySeek(5);
                      } else if (event.key === 'ArrowLeft') {
                        event.preventDefault();
                        handleKeySeek(-5);
                      }
                    }}
                    className="w-full h-2.5 rounded-full bg-surface-container-highest overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-150"
                      style={{ width: `${progressPct.toFixed(2)}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] leading-4 text-on-surface-variant tabular-nums">
                      {formatDuration(currentTime)}
                    </span>
                    <span className="font-mono text-[11px] leading-4 text-on-surface-variant tabular-nums">
                      {formatDuration(duration)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {playerError && (
              <p role="alert" className="font-body text-[13px] text-error">
                {playerError}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setShowCues((shown) => !shown)}
              aria-expanded={showCues}
              className="inline-flex items-center justify-between text-left font-mono text-[11px] uppercase tracking-[0.06em] text-on-surface-variant hover:text-primary py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <span>{mix.signalChain}</span>
              <span className="inline-flex items-center gap-1 shrink-0 ml-2 text-primary">
                <span>{showCues ? 'Hide IDs' : 'Track IDs'}</span>
                {showCues ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </span>
            </button>

            {showCues && (
              <ul className="border-t border-outline-variant pt-2.5 flex flex-col gap-2">
                {mix.cues.map((cue) => (
                  <li
                    key={cue.time}
                    className="flex items-baseline justify-between gap-3 text-[12px] leading-5"
                  >
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span className="font-mono text-[11px] text-primary tabular-nums shrink-0">
                        {cue.time}
                      </span>
                      <span className="font-body text-on-surface truncate">
                        {cue.artist} — {cue.title}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-on-surface-variant shrink-0">
                      {cue.label}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
