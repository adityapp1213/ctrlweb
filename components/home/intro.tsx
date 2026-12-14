import { streamRoot } from "./stream";
import { GeistPixelCircle } from "geist/font/pixel";
import styles from "./intro.module.css";

// Run before hydration so the intro never flashes over an already visible page.
const firstVisit = `
(() => {
  // Start the first media requests while the player code is still arriving.
  if (window.MediaSource?.isTypeSupported('video/mp4; codecs="avc1.640028, mp4a.40.2"')) {
    for (const file of ["film.m3u8", "init.mp4", "film0.m4s", "film1.m4s"]) {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "fetch";
      link.crossOrigin = "anonymous";
      link.href = "${streamRoot}/" + file;
      document.head.appendChild(link);
    }
  }
  const intro = document.getElementById("atom-intro");
  if (!intro || location.hash || scrollY || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    if (sessionStorage.getItem("atom-intro")) return;
    sessionStorage.setItem("atom-intro", "seen");
  } catch { return; }

  const hold = intro.animate([{opacity: 1}, {opacity: 1}], {duration: 1000, iterations: Infinity});
  intro.firstElementChild.animate([{opacity: .45}, {opacity: 1}], 420);
  const events = new AbortController();
  // Never trap visitors behind the intro on a failed or very slow connection.
  const timeout = setTimeout(reveal, 12000);
  function reveal() {
    clearTimeout(timeout);
    events.abort();
    hold.cancel();
    intro.animate([{opacity: 1}, {opacity: 0}], 240);
  }
  for (const type of ["film-ready", "scroll", "pointerdown", "keydown"]) {
    window.addEventListener(type, reveal, {passive: true, signal: events.signal});
  }
})();
`;

export function Intro() {
  return (
    <>
      <div id="atom-intro" className={styles.intro} aria-hidden="true">
        <span className={GeistPixelCircle.className}>atom</span>
      </div>
      <script dangerouslySetInnerHTML={{ __html: firstVisit }} />
    </>
  );
}
