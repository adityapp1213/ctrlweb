"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeOff } from "lucide-react";
import { joinWaitlist } from "./waitlist";
import styles from "./home.module.css";

export function WaitlistButton() {
  return (
    <button type="button" onClick={() => document.getElementById("waitlist-email")?.focus()}>
      Join waitlist
    </button>
  );
}

export function Waitlist() {
  const [label, setLabel] = useState("Join waitlist");
  return (
    <form className={styles.waitlist} onSubmit={async (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      setLabel("Joining…");
      try {
        setLabel(await joinWaitlist(data));
      } catch {
        setLabel("Try again");
      }
    }}>
      <input id="waitlist-email" name="email" type="email" required maxLength={254} autoComplete="email"
        aria-label="Email" placeholder="Email" readOnly={label === "Joining…"}
        onChange={() => setLabel("Join waitlist")} />
      <button disabled={label === "Joining…" || label === "Joined"} aria-live="polite">
        {label}
      </button>
    </form>
  );
}

export function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const needsGesture = useRef(false);

  useEffect(() => {
    const container = frame.current!;
    const player = video.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const initialY = window.scrollY;
    let hasScrolled = false;
    let autoPlaying = false;
    let tick = 0;
    function update() {
      tick = 0;
      const { top, height, bottom } = container.getBoundingClientRect();
      if (bottom <= 0 || top >= innerHeight) {
        player.pause();
        autoPlaying = false;
      } else if (hasScrolled && !autoPlaying && !motion.matches && !userPaused.current) {
        autoPlaying = true;
        if (player.paused) player.play().catch(error => {
          needsGesture.current = error.name === "NotAllowedError";
        });
      }
      // Swap the navigation and film controls as the film crosses the sticky bar.
      const bar = parseFloat(getComputedStyle(container).getPropertyValue("--bar-height"));
      container.toggleAttribute("data-past-bar", bottom <= bar);
      // On phones the shorter film reaches the bottom before its top reaches the viewport.
      const end = Math.max(0, innerHeight - height);
      const inset = motion.matches ? 0 : Math.min(1, Math.max(0, (top - end) / (innerHeight * 0.94 - end)));
      container.style.setProperty("--inset", String(inset));
    }
    function schedule() {
      if (!tick) tick = requestAnimationFrame(update);
    }
    function onScroll() {
      if (window.scrollY !== initialY) hasScrolled = true;
      schedule();
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(tick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  function toggleMute() {
    setMuted(current => !current);
  }

  function togglePlay() {
    const player = video.current!;
    userPaused.current = !player.paused;
    if (player.paused) player.play().catch(() => setPlaying(false));
    else player.pause();
  }

  return (
    <div className={styles.frame} ref={frame}>
      <video ref={video} src="/assets/videos/YouKnew.mp4" aria-label="Atom Ctrl film"
        muted={muted} loop playsInline preload="auto"
        onClick={() => needsGesture.current ? togglePlay() : toggleMute()}
        onPlay={() => {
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
