import { GeistPixelCircle } from "geist/font/pixel";
import styles from "./intro.module.css";

// Run before hydration so the intro never flashes over an already visible page.
const firstVisit = `
(() => {
  const intro = document.getElementById("atom-intro");
  if (!intro || location.hash || scrollY || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    if (sessionStorage.getItem("atom-intro")) return;
    sessionStorage.setItem("atom-intro", "seen");
  } catch { return; }

  const fade = intro.animate([{opacity: 1}, {opacity: 1, offset: .6}, {opacity: 0}], 800);
  intro.firstElementChild.animate([{opacity: .45}, {opacity: 1}], 420);
  const events = new AbortController();
  for (const type of ["scroll", "pointerdown", "keydown"]) {
    window.addEventListener(type, () => fade.cancel(), {passive: true, signal: events.signal});
  }
  fade.onfinish = fade.oncancel = () => events.abort();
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
