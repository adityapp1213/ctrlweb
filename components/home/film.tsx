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
    const intro = document.getElementById("atom-intro")!;
    let revealTimer = 0;
    let bufferTimer = 0;
    let started = performance.now();
    let attached = false;
    let revealed = false;
    let buffering = true;
    let hasScrolled = false;
    let scrollIntentUntil = 0;
    let lastY = window.scrollY;
    let attempt = 0;
    let pending = false;
    let tick = 0;

    function reveal() {
      if (revealed) return;
      revealed = true;
      clearTimeout(bufferTimer);
      revealTimer = window.setTimeout(() => {
        intro.setAttribute("data-ready", "");
      }, Math.max(0, 500 - (performance.now() - started)));
    }

    async function startPlayback() {
      const id = ++attempt;
      pending = true;
      try {
        await player.play().catch(error => {
          if (id !== attempt || userPaused.current) return;
          // A wheel or swipe can scroll the page without granting audio permission.
          if (player.muted || error.name === "NotSupportedError") throw error;
          waitingForAudio.current = true;
          player.muted = true;
          setMuted(true);
          return player.play();
        });
      } catch {
        if (id === attempt) {
          needsGesture.current = true;
          reveal();
        }
      } finally {
        if (id === attempt) pending = false;
      }
    }

    function checkBuffer() {
      if (!attached || !buffering || player.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) return;
      const position = player.currentTime;
      const target = Math.min(position + 11.9, player.duration - .1);
      for (let i = 0; i < player.buffered.length; i++) {
        if (player.buffered.start(i) <= position + .1 && player.buffered.end(i) >= target) {
          buffering = false;
          reveal();
          schedule();
          return;
        }
      }
    }

    function update() {
      tick = 0;
      const { top, height, bottom } = container.getBoundingClientRect();
      if (bottom <= 0 || top >= innerHeight || document.hidden) {
        attempt++;
        pending = false;
        player.pause();
      } else if (hasScrolled && attached && !buffering && player.paused && !pending && !userPaused.current && !needsGesture.current) {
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
    // History restoration and anchor jumps can scroll without any user input.
    function markScrollIntent(event: WheelEvent | TouchEvent | KeyboardEvent | PointerEvent) {
      if (!event.isTrusted || event.defaultPrevented || hasScrolled) return;
      if (event instanceof KeyboardEvent && !["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"].includes(event.key)) return;
      if (event instanceof PointerEvent && event.clientX < document.documentElement.clientWidth) return;
      scrollIntentUntil = performance.now() + 1000;
    }
    function onScroll() {
      if (window.scrollY !== lastY && performance.now() < scrollIntentUntil) hasScrolled = true;
      lastY = window.scrollY;
      schedule();
    }
    function restoreAudio(event: MouseEvent | KeyboardEvent) {
      if (!hasScrolled || !event.isTrusted || event.defaultPrevented || userPaused.current) return;
      if (event.target instanceof Element && event.target.closest("video, button, input, a, summary")) return;
      if (event instanceof KeyboardEvent && !["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(event.key)) return;
      if (needsGesture.current && !buffering && player.paused) {
        const { top, bottom } = container.getBoundingClientRect();
        if (bottom <= 0 || top >= innerHeight) return;
        needsGesture.current = false;
        player.muted = false;
        setMuted(false);
        void startPlayback();
        return;
      }
      if (!waitingForAudio.current) return;
      waitingForAudio.current = false;
      player.muted = false;
      setMuted(false);
    }
    const readiness = ["canplay", "playing", "progress", "loadeddata", "timeupdate"];
    for (const event of readiness) player.addEventListener(event, checkBuffer);
    function onInterrupted() {
      if (!userPaused.current && !document.hidden && !pending && !player.error) schedule();
    }
    function resetIntro() {
      clearTimeout(revealTimer);
      clearTimeout(bufferTimer);
      intro.removeAttribute("data-ready");
      started = performance.now();
      revealed = false;
      buffering = true;
      hasScrolled = false;
      scrollIntentUntil = 0;
      lastY = window.scrollY;
      needsGesture.current = false;
      // Native players may restrict preloading. Keep the site usable on errors.
      bufferTimer = window.setTimeout(() => {
        buffering = false;
        reveal();
        schedule();
      }, 20000);
    }
    function restorePage(event: PageTransitionEvent) {
      if (!event.persisted) return;
      attempt++;
      pending = false;
      player.pause();
      if (waitingForAudio.current) {
        waitingForAudio.current = false;
        player.muted = false;
        setMuted(false);
      }
      resetIntro();
      checkBuffer();
      schedule();
    }
    function resume() {
      if (!document.hidden) {
        needsGesture.current = false;
        checkBuffer();
      }
      schedule();
    }
    resetIntro();
    player.addEventListener("pause", onInterrupted);
    window.addEventListener("pageshow", restorePage);
    document.addEventListener("visibilitychange", resume);
    const detach = attachStream(player, () => {
      attempt++;
      pending = false;
      attached = true;
      checkBuffer();
      needsGesture.current = false;
      schedule();
    }, checkBuffer);
    schedule();
    window.addEventListener("click", restoreAudio);
    window.addEventListener("keydown", restoreAudio);
    const inputs = new AbortController();
    for (const type of ["wheel", "touchmove", "keydown", "pointerdown"] as const) {
      window.addEventListener(type, markScrollIntent, { passive: true, signal: inputs.signal });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      attempt++;
      clearTimeout(bufferTimer);
      clearTimeout(revealTimer);
      intro.removeAttribute("data-ready");
      inputs.abort();
      player.removeEventListener("pause", onInterrupted);
      window.removeEventListener("pageshow", restorePage);
      document.removeEventListener("visibilitychange", resume);
      cancelAnimationFrame(tick);
      for (const event of readiness) player.removeEventListener(event, checkBuffer);
      detach();
      window.removeEventListener("click", restoreAudio);
      window.removeEventListener("keydown", restoreAudio);
      window.removeEventListener("scroll", onScroll);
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
