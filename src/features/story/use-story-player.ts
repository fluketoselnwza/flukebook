"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  getStorySceneIndex,
  rainStory,
  type StoryMode,
} from "@/lib/rain-story";

const { duration, recording, scenes } = rainStory;

function clampPosition(value: number) {
  return Number.isFinite(value) ? Math.max(0, Math.min(value, duration)) : 0;
}

export function useStoryPlayer(mode: StoryMode, initialPosition: number) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const positionRef = useRef(initialPosition);
  const [position, setPosition] = useState(initialPosition);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [muted, setMuted] = useState(false);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [error, setError] = useState("");

  const updatePosition = useCallback((value: number) => {
    const next = clampPosition(value);
    positionRef.current = next;
    setPosition(next);
    return next;
  }, []);

  const seek = useCallback(
    (value: number) => {
      const next = updatePosition(value);
      if (audioRef.current && audioRef.current.readyState > 0)
        audioRef.current.currentTime = Math.min(
          next,
          audioRef.current.duration,
        );
    },
    [updatePosition],
  );

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setPlaying(false);
  }, []);

  const play = useCallback(async () => {
    setError("");
    if (positionRef.current >= duration - 0.15) seek(0);
    const audio = audioRef.current;
    if (!audio) {
      if (mode === "cinema") setPlaying(true);
      return;
    }

    try {
      if (audio.error) audio.load();
      await audio.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setError("เล่นเสียงไม่สำเร็จ กรุณาลองอีกครั้ง");
    }
  }, [mode, seek]);

  function skipScene(offset: number) {
    const index = getStorySceneIndex(positionRef.current) + offset;
    if (scenes[index]) seek(scenes[index].start);
  }

  const stopForTimer = useCallback(() => {
    pause();
    setDeadline(null);
  }, [pause]);

  useEffect(() => {
    if (deadline === null) return;
    const check = () => {
      if (Date.now() >= deadline) stopForTimer();
    };
    const timer = window.setTimeout(check, Math.max(0, deadline - Date.now()));
    document.addEventListener("visibilitychange", check);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [deadline, stopForTimer]);

  useEffect(() => {
    if (recording || !playing || mode !== "cinema") return;
    let frame = 0;
    let lastTime = performance.now();
    const advance = (now: number) => {
      const next = updatePosition(
        positionRef.current + ((now - lastTime) / 1000) * rate,
      );
      lastTime = now;
      if (next >= duration) pause();
      else frame = requestAnimationFrame(advance);
    };
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [mode, pause, playing, rate, updatePosition]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.playbackRate = rate;
  }, [rate]);

  useEffect(() => {
    if (!recording || mode === "read" || !("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;
    if (typeof MediaMetadata !== "undefined") {
      session.metadata = new MediaMetadata({
        title: rainStory.title,
        artist: rainStory.author,
        album: "FLUKEBOOK",
        artwork: [
          {
            src: new URL(scenes[0].image, location.origin).href,
            type: "image/webp",
          },
        ],
      });
    }
    const actions: Partial<
      Record<MediaSessionAction, MediaSessionActionHandler>
    > = {
      play: () => void play(),
      pause,
      stop: pause,
      seekbackward: ({ seekOffset }) =>
        seek(positionRef.current - (seekOffset ?? 10)),
      seekforward: ({ seekOffset }) =>
        seek(positionRef.current + (seekOffset ?? 10)),
      seekto: ({ seekTime }) => {
        if (typeof seekTime === "number") seek(seekTime);
      },
      previoustrack: () => {
        const index = getStorySceneIndex(positionRef.current);
        const current = scenes[index];
        seek(
          positionRef.current - current.start > 3
            ? current.start
            : (scenes[index - 1]?.start ?? 0),
        );
      },
      nexttrack: () => {
        const next = scenes[getStorySceneIndex(positionRef.current) + 1];
        if (next) seek(next.start);
      },
    };
    const supported: MediaSessionAction[] = [];
    for (const [name, handler] of Object.entries(actions)) {
      try {
        const action = name as MediaSessionAction;
        session.setActionHandler(action, handler);
        supported.push(action);
      } catch {
        // Browsers can expose the API with a subset of media actions.
      }
    }

    return () => {
      for (const name of supported) session.setActionHandler(name, null);
      session.metadata = null;
      session.playbackState = "none";
    };
  }, [mode, pause, play, seek]);

  useEffect(() => {
    if (!recording || mode === "read" || !("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;
    session.playbackState = playing ? "playing" : "paused";
    session.setPositionState?.({ duration, position, playbackRate: rate });
  }, [mode, playing, position, rate]);

  return {
    audioRef,
    position,
    playing,
    rate,
    setRate,
    muted,
    setMuted,
    deadline,
    setTimer: (minutes: number) =>
      setDeadline(minutes ? Date.now() + minutes * 60_000 : null),
    error,
    play,
    pause,
    seek,
    skipScene,
    onLoadedMetadata() {
      if (audioRef.current) {
        audioRef.current.currentTime = Math.min(
          positionRef.current,
          audioRef.current.duration,
        );
        audioRef.current.playbackRate = rate;
      }
    },
    onTimeUpdate() {
      if (deadline !== null && Date.now() >= deadline) stopForTimer();
      if (audioRef.current) updatePosition(audioRef.current.currentTime);
    },
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onEnded() {
      setPlaying(false);
      updatePosition(duration);
      setDeadline(null);
    },
    onMediaError: () => setError("โหลดไฟล์เสียงไม่สำเร็จ กรุณาลองอีกครั้ง"),
  };
}
