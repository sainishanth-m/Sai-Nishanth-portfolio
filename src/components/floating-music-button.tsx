"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MusicNote,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  X,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { useMusicPlayer } from "@/components/music-player-provider";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";
import { favoriteTracks } from "@/config/spotify";
import { cn } from "@/lib/utils";

const BUTTON_SIZE = 56;
const EDGE_MARGIN = 16;
const compactWaveformHeights = [30, 50, 62, 42, 26, 44, 58, 32, 48, 60, 36, 28, 52, 40, 56, 34, 46, 28];

type Position = { x: number; y: number };

function clampPosition(x: number, y: number): Position {
  if (typeof window === "undefined") return { x, y };
  const maxX = Math.max(EDGE_MARGIN, window.innerWidth - BUTTON_SIZE - EDGE_MARGIN);
  const maxY = Math.max(EDGE_MARGIN, window.innerHeight - BUTTON_SIZE - EDGE_MARGIN);
  return {
    x: Math.min(Math.max(EDGE_MARGIN, x), maxX),
    y: Math.min(Math.max(EDGE_MARGIN, y), maxY),
  };
}

export function FloatingMusicButton() {
  const pathname = usePathname();
  const {
    spotifyStatus,
    activeTrack,
    trackIndex,
    playableSource,
    isPlayingOnSite,
    elapsed,
    togglePlay,
    nextTrack,
    prevTrack,
  } = useMusicPlayer();

  const [expanded, setExpanded] = useState(false);
  const [position, setPosition] = useState<Position | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    const setInitial = () => {
      setPosition((prev) => {
        if (prev) return clampPosition(prev.x, prev.y);
        return clampPosition(
          window.innerWidth - BUTTON_SIZE - 20,
          window.innerHeight - BUTTON_SIZE - 24,
        );
      });
    };

    setInitial();
    window.addEventListener("resize", setInitial);
    return () => window.removeEventListener("resize", setInitial);
  }, []);

  useEffect(() => {
    if (pathname === "/") {
      setExpanded(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (!expanded) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    const onPointerDownOutside = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setExpanded(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDownOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDownOutside);
    };
  }, [expanded]);

  if (pathname === "/" || !position) {
    return null;
  }

  const openLeft =
    typeof window !== "undefined" && position.x > window.innerWidth / 2;
  const openUp =
    typeof window !== "undefined" && position.y > window.innerHeight / 2;

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: position.x,
      originY: position.y,
      moved: false,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 5) {
      drag.moved = true;
      setIsDragging(true);
    }

    if (drag.moved) {
      setPosition(clampPosition(drag.originX + dx, drag.originY + dy));
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const wasMoved = drag.moved;
    dragStateRef.current = null;
    setIsDragging(false);

    if (!wasMoved) {
      setExpanded((prev) => !prev);
    }
  };

  return (
    <div
      ref={containerRef}
      style={{ left: position.x, top: position.y }}
      className={cn(
        "fixed z-50 select-none",
        !isDragging && "transition-[left,top] duration-150 ease-out",
      )}
    >
      {expanded && (
        <div
          role="dialog"
          aria-label="Music player controls"
          className={cn(
            "absolute w-72",
            openLeft ? "right-0" : "left-0",
            openUp ? "bottom-[68px]" : "top-[68px]",
          )}
        >
          <LiquidGlassCard
            glowIntensity="sm"
            shadowIntensity="md"
            borderRadius="16px"
            blurIntensity="md"
            className="w-full bg-card/90 p-3.5 shadow-[0_18px_45px_rgba(0,0,0,0.18)] backdrop-blur-xl dark:bg-card/90 dark:shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
            contentClassName="relative z-10"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-[10px] font-medium text-secondary">
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    isPlayingOnSite || spotifyStatus.isLive
                      ? "animate-pulse bg-[#1DB954]"
                      : "bg-secondary/60",
                  )}
                />
                {spotifyStatus.isLive
                  ? "Live"
                  : `Favorite · ${trackIndex + 1}/${favoriteTracks.length}`}
              </p>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={prevTrack}
                  aria-label="Previous song"
                  className="rounded p-1 text-secondary transition-colors hover:bg-muted hover:text-foreground"
                >
                  <SkipBack className="size-3.5" weight="fill" />
                </button>
                <button
                  type="button"
                  onClick={nextTrack}
                  aria-label="Next song"
                  className="rounded p-1 text-secondary transition-colors hover:bg-muted hover:text-foreground"
                >
                  <SkipForward className="size-3.5" weight="fill" />
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label="Collapse music player"
                  className="rounded p-1 text-secondary transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="size-3.5" weight="bold" />
                </button>
              </div>
            </div>

            <div className="mt-2.5 flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlay}
                disabled={!playableSource}
                aria-label={
                  isPlayingOnSite
                    ? `Pause ${activeTrack.title}`
                    : `Play ${activeTrack.title}`
                }
                className="relative size-12 shrink-0 overflow-hidden rounded-full bg-black shadow-md ring-1 ring-black/15 transition-transform hover:scale-105"
              >
                <Image
                  src="/assets/apocalypse-vinyl.png"
                  alt={`${activeTrack.title} vinyl`}
                  fill
                  sizes="48px"
                  className={cn(
                    "rounded-full object-contain",
                    isPlayingOnSite && "animate-vinyl-spin",
                  )}
                />
              </button>

              <div className="min-w-0 flex-1">
                <Link
                  href={activeTrack.songUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-sm font-semibold text-foreground hover:underline"
                >
                  {activeTrack.title}
                </Link>
                <p className="truncate text-xs text-secondary">
                  {activeTrack.artist}
                </p>
              </div>
            </div>

            {/* Signature #1DB954 green waveform bar matching the home music card */}
            <div className="mt-3 flex justify-end">
              <div
                className={cn(
                  "music-player",
                  isPlayingOnSite && "music-player--playing !w-full",
                )}
              >
                <button
                  type="button"
                  onClick={togglePlay}
                  disabled={!playableSource}
                  className="music-player-toggle"
                  aria-label={
                    isPlayingOnSite
                      ? `Pause ${activeTrack.title}`
                      : `Play ${activeTrack.title}`
                  }
                  aria-pressed={isPlayingOnSite}
                >
                  {isPlayingOnSite ? (
                    <Pause className="size-4" weight="fill" />
                  ) : (
                    <Play className="ml-0.5 size-4" weight="fill" />
                  )}
                </button>
                <div className="music-player-waveform" aria-hidden="true">
                  {compactWaveformHeights.map((height, index) => (
                    <span
                      key={index}
                      style={{
                        height: `${height}%`,
                        animationDelay: `${index * -0.13}s`,
                        animationDuration: `${0.65 + (index % 5) * 0.12}s`,
                      }}
                    />
                  ))}
                </div>
                <span className="music-player-time" aria-hidden="true">
                  {Math.floor(elapsed)}s
                </span>
              </div>
            </div>
          </LiquidGlassCard>
        </div>
      )}

      {/* iPhone AssistiveTouch-inspired floating mini button */}
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label={
          expanded
            ? "Close music controls"
            : `Open music controls (${activeTrack.title})`
        }
        aria-expanded={expanded}
        className={cn(
          "group relative flex size-14 touch-none items-center justify-center rounded-full border bg-card/85 shadow-[0_10px_28px_rgba(0,0,0,0.16)] backdrop-blur-xl transition-transform hover:scale-105 active:scale-95 dark:shadow-[0_10px_28px_rgba(0,0,0,0.45)]",
          isPlayingOnSite
            ? "border-[#1DB954]/70 ring-2 ring-[#1DB954]/25"
            : "border-border",
          isDragging && "cursor-grabbing scale-105",
          !isDragging && "cursor-grab",
        )}
      >
        {/* Outer AssistiveTouch concentric ring */}
        <span
          className={cn(
            "pointer-events-none absolute inset-1.5 rounded-full border",
            isPlayingOnSite
              ? "border-[#1DB954]/40 bg-[#1DB954]/10"
              : "border-border/70 bg-muted/40",
          )}
        />

        {/* Inner vinyl / music disc */}
        <span className="relative flex size-8 items-center justify-center overflow-hidden rounded-full bg-black ring-1 ring-black/20 dark:ring-white/20">
          <Image
            src="/assets/apocalypse-vinyl.png"
            alt=""
            fill
            sizes="32px"
            className={cn(
              "rounded-full object-contain",
              isPlayingOnSite && "animate-vinyl-spin",
            )}
          />
          {!isPlayingOnSite && (
            <MusicNote
              className="relative z-10 size-3.5 text-white/90 drop-shadow"
              weight="fill"
            />
          )}
        </span>

        {/* Live #1DB954 green playing indicator dot */}
        <span
          className={cn(
            "pointer-events-none absolute right-0.5 top-0.5 size-3 rounded-full ring-2 ring-card",
            isPlayingOnSite
              ? "animate-pulse bg-[#1DB954]"
              : "bg-muted-foreground/50",
          )}
        />
      </button>
    </div>
  );
}
