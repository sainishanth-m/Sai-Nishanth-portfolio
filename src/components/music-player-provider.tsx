"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { favoriteTracks, type FavoriteTrack } from "@/config/spotify";

export type SpotifyTrackState = {
  title: string;
  artist: string;
  album: string;
  albumArt: string;
  songUrl: string;
  previewUrl: string | null;
  isPlaying: boolean;
  isLive: boolean;
  setupRequired?: boolean;
};

type MusicPlayerContextValue = {
  spotifyStatus: SpotifyTrackState;
  activeTrack: FavoriteTrack;
  trackIndex: number;
  playableSource: string | null;
  isPlayingOnSite: boolean;
  elapsed: number;
  duration: number;
  togglePlay: () => void;
  selectTrack: (nextIndex: number, autoPlay?: boolean) => void;
  nextTrack: () => void;
  prevTrack: () => void;
};

const defaultTrack = favoriteTracks[0];

const fallbackStatus: SpotifyTrackState = {
  title: defaultTrack.title,
  artist: defaultTrack.artist,
  album: defaultTrack.album,
  albumArt: defaultTrack.albumArt,
  songUrl: defaultTrack.songUrl,
  previewUrl: defaultTrack.audioSrc || null,
  isPlaying: false,
  isLive: false,
};

const MusicPlayerContext = createContext<MusicPlayerContextValue | null>(null);

export function MusicPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [spotifyStatus, setSpotifyStatus] =
    useState<SpotifyTrackState>(fallbackStatus);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlayingOnSite, setIsPlayingOnSite] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);

  const activeTrack = favoriteTracks[trackIndex] ?? defaultTrack;
  const playableSource = activeTrack.audioSrc || spotifyStatus.previewUrl;

  const selectTrack = useCallback((nextIndex: number, autoPlay?: boolean) => {
    const normalized =
      (nextIndex + favoriteTracks.length) % favoriteTracks.length;
    setTrackIndex(normalized);
    setElapsed(0);
    setDuration(0);
    if (autoPlay !== undefined) {
      setIsPlayingOnSite(autoPlay);
    }
  }, []);

  const nextTrack = useCallback(() => {
    selectTrack(trackIndex + 1);
  }, [selectTrack, trackIndex]);

  const prevTrack = useCallback(() => {
    selectTrack(trackIndex - 1);
  }, [selectTrack, trackIndex]);

  const togglePlay = useCallback(() => {
    if (!playableSource) return;
    setIsPlayingOnSite((current) => !current);
  }, [playableSource]);

  useEffect(() => {
    let mounted = true;

    async function loadSpotifyStatus() {
      try {
        const response = await fetch("/api/spotify/now-playing", {
          cache: "no-store",
        });

        if (!response.ok) return;

        const nextStatus = (await response.json()) as SpotifyTrackState;

        if (mounted) {
          setSpotifyStatus(nextStatus);
        }
      } catch {
        // Keep the static fallback if Spotify is unreachable.
      }
    }

    void loadSpotifyStatus();
    const interval = window.setInterval(() => void loadSpotifyStatus(), 20_000);

    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
  }, [playableSource]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !playableSource) return;

    if (isPlayingOnSite) {
      audio.play().catch(() => setIsPlayingOnSite(false));
    } else {
      audio.pause();
    }
  }, [isPlayingOnSite, playableSource]);

  return (
    <MusicPlayerContext.Provider
      value={{
        spotifyStatus,
        activeTrack,
        trackIndex,
        playableSource,
        isPlayingOnSite,
        elapsed,
        duration,
        togglePlay,
        selectTrack,
        nextTrack,
        prevTrack,
      }}
    >
      <audio
        ref={audioRef}
        src={playableSource ?? undefined}
        preload="none"
        onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) =>
          setDuration(
            Number.isFinite(event.currentTarget.duration)
              ? event.currentTarget.duration
              : 0,
          )
        }
        onPlay={() => setIsPlayingOnSite(true)}
        onPause={() => setIsPlayingOnSite(false)}
        onEnded={() => selectTrack(trackIndex + 1, true)}
        onError={() => setIsPlayingOnSite(false)}
      />
      {children}
    </MusicPlayerContext.Provider>
  );
}

export function useMusicPlayer() {
  const ctx = useContext(MusicPlayerContext);
  if (!ctx) {
    throw new Error("useMusicPlayer must be used inside MusicPlayerProvider");
  }
  return ctx;
}
