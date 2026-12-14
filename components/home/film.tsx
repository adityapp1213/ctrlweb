"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { Pause, Play, Volume2, VolumeOff } from "lucide-react";
import { attachStream } from "./stream";
import styles from "@/components/site/shell.module.css";

const poster = "/assets/videos/poster.webp";

export function Film() {
  preload(poster, { as: "image", fetchPriority: "high" });
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const needsGesture = useRef(false);
  const waitingForAudio = useRef(false);

  useEffect(() => {
    const container = frame.current!;
    const player = video.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 760px)");
    let attached = false;
    let revealed = false;
    let buffering = false;
    let bufferTimer = 0;
    let attempt = 0;
    let pending = false;
    let tick = 0;

    async function startPlayback() {
      const id = ++attempt;
      pending = true;
      try {
        await player.play().catch(error => {
          if (id !== attempt || userPaused.current) return;
          // A wheel or swipe can scroll the page without granting audio permission.
          if (error.name !== "NotAllowedError" || player.muted) throw error;
          waitingForAudio.current = true;
          player.muted = true;
          setMuted(true);
          return player.play();
        });
      } catch {
        if (id === attempt) needsGesture.current = true;
      } finally {
        if (id === attempt) pending = false;
      }
    }

    function checkBuffer() {
      if (revealed || player.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) return;
      // Slow starts get a second segment of runway before playback.
      if (!player.buffered.length || player.buffered.end(0) < (buffering ? 3 : 1)) return;
      revealed = true;
      buffering = false;
      clearTimeout(bufferTimer);
      schedule();
      window.dispatchEvent(new Event("film-ready"));
    }

    function update() {
      tick = 0;
      const { top, height, bottom } = container.getBoundingClientRect();
      if (bottom <= 0 || top >= innerHeight) {
        attempt++;
        pending = false;
        player.pause();
      } else if (attached && !buffering && player.paused && !pending && !motion.matches && !userPaused.current && !needsGesture.current) {
        void startPlayback();
      }
      // Swap the navigation and film controls as the film crosses the sticky bar.
      const bar = parseFloat(getComputedStyle(container).getPropertyValue("--bar-height"));
      container.toggleAttribute("data-past-bar", bottom <= bar);
      // The phone frame grows with its width, so use fixed viewport thresholds.
      const end = mobile.matches ? innerHeight * .36 : Math.max(0, innerHeight - height);
      const start = innerHeight * (mobile.matches ? .8 : .94);
      const inset = motion.matches ? 0 : Math.min(1, Math.max(0, (top - end) / (start - end)));
      container.style.setProperty("--inset", String(inset));
    }
    function schedule() {
      if (!tick) tick = requestAnimationFrame(update);
    }
    function restoreAudio(event: MouseEvent | KeyboardEvent) {
      if (!waitingForAudio.current || !event.isTrusted || event.defaultPrevented) return;
      if (event.target instanceof Element && event.target.closest("video, button, input, a, summary")) return;
      if (event instanceof KeyboardEvent && !["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(event.key)) return;
      waitingForAudio.current = false;
      player.muted = false;
      setMuted(false);
    }
    const readiness = ["canplay", "playing", "progress", "loadeddata", "timeupdate"];
    for (const event of readiness) player.addEventListener(event, checkBuffer);
    const detach = attachStream(player, (slowStart) => {
      attempt++;
      pending = false;
      attached = true;
      buffering = slowStart && !revealed && player.paused;
      clearTimeout(bufferTimer);
      if (buffering) {
        bufferTimer = window.setTimeout(() => {
          buffering = false;
          checkBuffer();
          schedule();
        }, 2500);
      }
      needsGesture.current = false;
      schedule();
    });
    schedule();
    window.addEventListener("click", restoreAudio);
    window.addEventListener("keydown", restoreAudio);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      attempt++;
      clearTimeout(bufferTimer);
      cancelAnimationFrame(tick);
      for (const event of readiness) player.removeEventListener(event, checkBuffer);
      detach();
      window.removeEventListener("click", restoreAudio);
      window.removeEventListener("keydown", restoreAudio);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  function toggleMute() {
    waitingForAudio.current = false;
    const player = video.current!;
    player.muted = !player.muted;
    setMuted(player.muted);
  }

  function togglePlay() {
    const player = video.current!;
    userPaused.current = !player.paused;
    if (player.paused) {
      if (waitingForAudio.current) toggleMute();
      player.play().catch(() => setPlaying(false));
    } else player.pause();
  }

  return (
    <div className={styles.frame} ref={frame}>
      <video ref={video} aria-label="Atom Ctrl film"
        poster={poster} muted={muted} loop playsInline preload="auto"
        onClick={() => video.current?.paused ? togglePlay() : toggleMute()}
        onPlaying={() => {
          needsGesture.current = false;
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)} />
      <div className={styles.controls}>
        <button aria-label={playing ? "Pause video" : "Play video"} onClick={togglePlay}>
          {playing ? <Pause /> : <Play />}
        </button>
        <button aria-label={muted ? "Unmute video" : "Mute video"} onClick={toggleMute}>
          {muted ? <VolumeOff /> : <Volume2 />}
        </button>
      </div>
    </div>
  );
}
