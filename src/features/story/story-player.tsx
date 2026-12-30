"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AudioLines,
  BookOpen,
  Captions,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Headphones,
  Minus,
  Moon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Sun,
  Timer,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  getSceneDuration,
  getStorySceneIndex,
  rainStory,
  speakers,
  type StoryMode,
} from "@/lib/rain-story";
import { StoryVisual } from "./story-visual";
import { useStoryPlayer } from "./use-story-player";
import "./story-player.css";

const { scenes, duration, recording } = rainStory;
const storageKey = "flukebook:story:rain:v1";
const modes = [
  { id: "read", label: "Read", description: "อ่าน", icon: BookOpen },
  { id: "cinema", label: "Cinema", description: "ดู", icon: Clapperboard },
  { id: "audio", label: "Audio", description: "ฟัง", icon: Headphones },
] as const;
const speeds = [0.75, 1, 1.25, 1.5, 1.75, 2];
const themes = [
  { id: "ivory", label: "ไอวอรี", color: "#faf7ec" },
  { id: "sepia", label: "ซีเปีย", color: "#e8d4af" },
  { id: "night", label: "กลางคืน", color: "#26352f" },
] as const;
type Theme = (typeof themes)[number]["id"];

function timeLabel(seconds: number) {
  const elapsed = Math.floor(seconds);
  return `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, "0")}`;
}

export function StoryPlayer({
  initialMode,
  initialScene,
}: {
  initialMode?: StoryMode;
  initialScene?: string;
}) {
  const requestedScene = scenes.find((scene) => scene.id === initialScene);
  const [mode, setMode] = useState<StoryMode>(initialMode ?? "read");
  const [fontSize, setFontSize] = useState(20);
  const [theme, setTheme] = useState<Theme>("ivory");
  const [captions, setCaptions] = useState(true);
  const [sleepMinutes, setSleepMinutes] = useState(0);
  const [ready, setReady] = useState(false);
  const readingRef = useRef<HTMLElement>(null);
  const readRestore = useRef<number | null>(null);
  const player = useStoryPlayer(mode, requestedScene?.start ?? 0);
  const { seek, setRate, position, playing } = player;
  const sceneIndex = getStorySceneIndex(position);
  const scene = scenes[sceneIndex];
  const cue = scene.cues.find(
    (line) => position >= line.start && position < line.end,
  );
  const complete = position >= duration;

  useEffect(() => {
    let saved: {
      mode?: StoryMode;
      position?: number;
      fontSize?: number;
      theme?: Theme;
      rate?: number;
    } = {};
    try {
      saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}") || {};
    } catch {}
    const savedMode = modes.some((item) => item.id === saved.mode)
      ? saved.mode
      : undefined;
    const nextMode = initialMode ?? savedMode ?? "read";
    const nextPosition =
      requestedScene?.start ??
      (typeof saved.position === "number" && Number.isFinite(saved.position)
        ? Math.max(0, Math.min(duration, saved.position))
        : 0);
    setMode(nextMode);
    if (typeof saved.fontSize === "number" && Number.isFinite(saved.fontSize))
      setFontSize(Math.max(16, Math.min(30, saved.fontSize)));
    const savedTheme = themes.find((item) => item.id === saved.theme);
    if (savedTheme) setTheme(savedTheme.id);
    if (typeof saved.rate === "number" && speeds.includes(saved.rate))
      setRate(saved.rate);
    if (nextMode === "read" && nextPosition > 0)
      readRestore.current = nextPosition;
    seek(nextPosition);
    setReady(true);
  }, [initialMode, requestedScene, seek, setRate]);

  const savedPosition = Math.floor(position);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          mode,
          position: savedPosition,
          theme,
          fontSize,
          rate: player.rate,
        }),
      );
    } catch {}
  }, [ready, mode, savedPosition, fontSize, theme, player.rate]);

  useEffect(() => {
    if (!ready || mode !== "read" || !readingRef.current) return;
    const article = readingRef.current;
    const lines = Array.from(
      article.querySelectorAll<HTMLElement>("[data-story-cue]"),
    );
    let frame = 0;
    if (readRestore.current !== null) {
      const anchor = readRestore.current;
      readRestore.current = null;
      (
        lines.findLast((line) => Number(line.dataset.storyCue) <= anchor) ??
        article
      ).scrollIntoView({ block: "start" });
    }
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const pageEnd =
          window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 16;
        const threshold = pageEnd
          ? window.innerHeight - 48
          : window.innerHeight * 0.46;
        const line = lines.findLast(
          (item) => item.getBoundingClientRect().top <= threshold,
        );
        if (line) seek(Number(line.dataset.storyCue));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [mode, ready, sceneIndex, seek]);

  function selectMode(nextMode: StoryMode) {
    if (nextMode === mode) return;
    if (nextMode === "read") {
      player.pause();
      readRestore.current = position;
    }
    if (nextMode === "audio") {
      if (!recording) player.pause();
      if (player.muted) player.setMuted(false);
    }
    setMode(nextMode);
  }

  function selectScene(index: number) {
    const next = scenes[index];
    if (!next || index === sceneIndex) return;
    if (mode === "read") readRestore.current = next.start;
    seek(next.start);
  }

  function togglePlayback() {
    if (playing) player.pause();
    else void player.play();
  }

  const controls = (
    <div className="story-transport">
      <label className="story-scrubber">
        <span className="sr-only">ตำแหน่งเล่น</span>
        <input
          type="range"
          min={0}
          max={duration}
          step={0.1}
          value={position}
          onChange={(event) => seek(event.currentTarget.valueAsNumber)}
          aria-valuetext={`${timeLabel(position)} จาก ${timeLabel(duration)}`}
          style={
            { "--played": `${(position / duration) * 100}%` } as CSSProperties
          }
        />
      </label>
      <div className="story-timestamps">
        <span>{timeLabel(position)}</span>
        <span>{timeLabel(duration)}</span>
      </div>
      <div className="story-transport-actions">
        <button
          type="button"
          aria-label="ฉากก่อนหน้า"
          disabled={sceneIndex === 0}
          onClick={() => player.skipScene(-1)}
        >
          <SkipBack size={19} />
        </button>
        <button
          type="button"
          aria-label="ย้อนกลับ 10 วินาที"
          onClick={() => seek(position - 10)}
        >
          <RotateCcw size={20} />
          <small>10</small>
        </button>
        <button
          type="button"
          className="story-play"
          aria-label={
            playing ? "หยุดชั่วคราว" : complete ? "เล่นอีกครั้ง" : "เล่น"
          }
          onClick={togglePlayback}
        >
          {playing ? (
            <Pause fill="currentColor" size={22} />
          ) : (
            <Play fill="currentColor" size={22} />
          )}
        </button>
        <button
          type="button"
          aria-label="ข้ามไป 10 วินาที"
          onClick={() => seek(position + 10)}
        >
          <RotateCw size={20} />
          <small>10</small>
        </button>
        <button
          type="button"
          aria-label="ฉากถัดไป"
          disabled={sceneIndex === scenes.length - 1}
          onClick={() => player.skipScene(1)}
        >
          <SkipForward size={19} />
        </button>
      </div>
      {player.error && (
        <p className="story-media-error" role="alert">
          {player.error}
        </p>
      )}
    </div>
  );

  return (
    <div className="story-experience" data-theme={theme} data-mode={mode}>
      <header className="story-header">
        <div className="story-width story-header-inner">
          <Link className="story-back" href="/novels/rain">
            <ChevronLeft size={19} />
            รายละเอียดนิยาย
          </Link>
          <Link className="story-brand" href="/">
            <BookOpen size={23} strokeWidth={1.5} />
            FLUKEBOOK
          </Link>
        </div>
      </header>

      <main className="story-width story-main">
        <section className="story-heading" aria-labelledby="story-title">
          <div className="story-series">นิยาย · เรื่องสั้น</div>
          <h1 id="story-title">{rainStory.title}</h1>
          <p>โดย {rainStory.author}</p>
        </section>
        <div
          className="story-mode-picker"
          role="group"
          aria-label="เลือกโหมดนิยาย"
        >
          {modes.map(({ id, label, description, icon: Icon }) => (
            <button
              type="button"
              key={id}
              aria-pressed={mode === id}
              onClick={() => selectMode(id)}
            >
              <Icon size={18} />
              <span>
                {label} <small>{description}</small>
              </span>
            </button>
          ))}
        </div>
        {recording && (
          <audio
            ref={player.audioRef}
            src={recording.src}
            preload={mode === "read" ? "none" : "metadata"}
            muted={player.muted}
            onLoadedMetadata={player.onLoadedMetadata}
            onTimeUpdate={player.onTimeUpdate}
            onPlay={player.onPlay}
            onPause={player.onPause}
            onEnded={player.onEnded}
            onError={player.onMediaError}
          />
        )}

        <div className="story-grid">
          <div className="story-content">
            {mode === "read" && (
              <>
                <StoryVisual scene={scene} />
                <article
                  className="story-paper"
                  ref={readingRef}
                  style={{ "--reading-size": `${fontSize}px` } as CSSProperties}
                  aria-labelledby="read-scene-heading"
                >
                  <p className="story-scene-overline">
                    ฉากที่ {sceneIndex + 1} จาก {scenes.length}
                  </p>
                  <h2 id="read-scene-heading">{scene.title}</h2>
                  <div className="story-prose">
                    {scene.cues.map((line) => (
                      <p key={line.start} data-story-cue={line.start}>
                        {line.speaker === "narrator" ? (
                          line.text
                        ) : (
                          <>
                            <strong>{speakers[line.speaker]}</strong>{" "}
                            <q>{line.text}</q>
                          </>
                        )}
                      </p>
                    ))}
                  </div>
                  <nav
                    className="story-read-navigation"
                    aria-label="เปลี่ยนฉากอ่าน"
                  >
                    <button
                      type="button"
                      disabled={sceneIndex === 0}
                      onClick={() => selectScene(sceneIndex - 1)}
                    >
                      <ChevronLeft size={18} /> ฉากก่อนหน้า
                    </button>
                    {sceneIndex < scenes.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => selectScene(sceneIndex + 1)}
                      >
                        ฉากถัดไป <ChevronRight size={18} />
                      </button>
                    ) : (
                      <span>จบเรื่อง</span>
                    )}
                  </nav>
                </article>
              </>
            )}

            {mode === "cinema" && (
              <section className="story-cinema" aria-label="ฉากภาพเคลื่อนไหว">
                <StoryVisual
                  scene={scene}
                  cinema
                  playing={playing}
                  caption={cue}
                  showCaption={captions}
                  time={position - scene.start}
                />
                <div className="story-cinema-info">
                  <div>
                    <p className="story-scene-overline">
                      ฉากที่ {sceneIndex + 1} จาก {scenes.length}
                    </p>
                    <h2>{scene.title}</h2>
                  </div>
                  <div className="story-cinema-toggles">
                    <button
                      type="button"
                      aria-pressed={captions}
                      aria-label="คำบรรยาย"
                      onClick={() => setCaptions(!captions)}
                    >
                      <Captions size={21} />
                    </button>
                    {recording && (
                      <button
                        type="button"
                        aria-pressed={player.muted}
                        aria-label={player.muted ? "เปิดเสียง" : "ปิดเสียง"}
                        onClick={() => player.setMuted(!player.muted)}
                      >
                        {player.muted ? (
                          <VolumeX size={21} />
                        ) : (
                          <Volume2 size={21} />
                        )}
                      </button>
                    )}
                  </div>
                </div>
                {controls}
                {recording && !recording.narration && (
                  <p className="story-media-note">
                    เสียงประกอบฉากพร้อมเล่น ส่วนเสียงพากย์ยังไม่พร้อม
                  </p>
                )}
              </section>
            )}

            {mode === "audio" && (
              <section className="story-audio" aria-labelledby="now-playing">
                <div className="story-audio-hero">
                  <Image
                    src={scene.image}
                    fill
                    sizes="(max-width: 940px) 100vw, 820px"
                    alt=""
                  />
                  <div className="story-audio-cover">
                    <Image src={scenes[0].image} fill sizes="150px" alt="" />
                    <AudioLines size={23} />
                  </div>
                  <p className="story-scene-overline">
                    ฉากที่ {sceneIndex + 1} จาก {scenes.length}
                  </p>
                  <h2 id="now-playing">{scene.title}</h2>
                  <p>{rainStory.title}</p>
                </div>
                {recording ? (
                  controls
                ) : (
                  <p className="story-media-error" role="status">
                    ยังไม่มีไฟล์เสียงสำหรับเรื่องนี้
                  </p>
                )}
                {recording && (
                  <div className="story-audio-settings">
                    <label>
                      ความเร็วเสียง
                      <select
                        value={player.rate}
                        onChange={(event) =>
                          player.setRate(Number(event.target.value))
                        }
                      >
                        {speeds.map((speed) => (
                          <option key={speed} value={speed}>
                            {speed}×
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <Timer size={17} /> ตั้งเวลาปิด
                      <select
                        value={player.deadline === null ? 0 : sleepMinutes}
                        onChange={(event) => {
                          const minutes = Number(event.target.value);
                          setSleepMinutes(minutes);
                          player.setTimer(minutes);
                        }}
                      >
                        <option value={0}>ปิด</option>
                        {[1, 5, 15, 30, 60].map((minutes) => (
                          <option key={minutes} value={minutes}>
                            {minutes} นาที
                          </option>
                        ))}
                      </select>
                    </label>
                    <p>
                      {recording.narration
                        ? "เสียงเล่นผ่านลำโพงหรือ Bluetooth ที่เชื่อมกับอุปกรณ์"
                        : "ไฟล์เสียงนี้มีดนตรีและเสียงบรรยากาศ เสียงบรรยายภาษาไทยยังไม่พร้อม"}
                    </p>
                  </div>
                )}
              </section>
            )}
          </div>

          <aside className="story-sidebar" aria-label="สารบัญและการตั้งค่า">
            <div className="story-sidebar-heading">
              <h2>ฉากในเรื่อง</h2>
              <span>{scenes.length} ฉาก</span>
            </div>
            <ol className="story-scenes">
              {scenes.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={index === sceneIndex ? "step" : undefined}
                    onClick={() => selectScene(index)}
                  >
                    <span className="story-thumbnail">
                      <Image src={item.image} fill sizes="68px" alt="" />
                    </span>
                    <span className="story-scene-copy">
                      <small>
                        ฉาก {String(index + 1).padStart(2, "0")} ·{" "}
                        {timeLabel(getSceneDuration(index))}
                      </small>
                      <strong>{item.title}</strong>
                    </span>
                    <ChevronRight size={16} />
                  </button>
                </li>
              ))}
            </ol>
            {mode === "read" && (
              <div className="story-reading-settings">
                <h2>
                  <Sun size={17} /> ตั้งค่าการอ่าน
                </h2>
                <div className="story-setting-row">
                  <span>ขนาดตัวอักษร</span>
                  <div className="story-font-size">
                    <button
                      type="button"
                      aria-label="ลดขนาดตัวอักษร"
                      disabled={fontSize <= 16}
                      onClick={() => setFontSize(Math.max(16, fontSize - 2))}
                    >
                      <Minus size={16} />
                    </button>
                    <output aria-label="ขนาดตัวอักษร">{fontSize}</output>
                    <button
                      type="button"
                      aria-label="เพิ่มขนาดตัวอักษร"
                      disabled={fontSize >= 30}
                      onClick={() => setFontSize(Math.min(30, fontSize + 2))}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <div className="story-setting-row">
                  <span>พื้นหลัง</span>
                  <div
                    className="story-theme-picker"
                    role="group"
                    aria-label="สีพื้นหลัง"
                  >
                    {themes.map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        aria-pressed={theme === item.id}
                        aria-label={item.label}
                        title={item.label}
                        style={{ background: item.color }}
                        onClick={() => setTheme(item.id)}
                      >
                        {item.id === "night" && <Moon size={14} />}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="story-position-note">
                  บันทึกตำแหน่งอ่านในอุปกรณ์นี้
                </p>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
