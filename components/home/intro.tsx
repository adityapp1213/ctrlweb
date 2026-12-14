import Script from "next/script";
import { streamRoot } from "./stream";
import { GeistPixelCircle } from "geist/font/pixel";
import styles from "./intro.module.css";

const preloadStream = `
(() => {
  // Start the first media requests while the player code is still arriving.
  if ((window.ManagedMediaSource ?? window.MediaSource)?.isTypeSupported('video/mp4; codecs="avc1.640028, mp4a.40.2"')) {
    for (const file of ["film.m3u8", "init.mp4", "film0.m4s", "film1.m4s"]) {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "fetch";
      link.crossOrigin = "anonymous";
      link.href = "${streamRoot}/" + file;
      document.head.appendChild(link);
    }
  }
})();
`;

export function Intro() {
  return (
    <>
      <div id="atom-intro" className={styles.intro} aria-hidden="true">
        <span className={GeistPixelCircle.className}>atom</span>
      </div>
      <Script id="atom-preload-stream">{preloadStream}</Script>
    </>
  );
}
