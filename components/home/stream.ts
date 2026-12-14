const playlist = "/assets/videos/stream/film.m3u8";
const original = "/assets/videos/YouKnew.mp4";

export function attachStream(player: HTMLVideoElement, onSource: (slowStart: boolean) => void) {
  let disposed = false;
  let fallback = false;
  let client: import("hls.js").default | undefined;

  function playOriginal() {
    if (disposed || fallback) return;
    fallback = true;
    const position = player.currentTime;
    client?.destroy();
    client = undefined;
    player.src = original;
    if (position) player.currentTime = position;
    onSource(false);
  }

  async function connect() {
    if (!window.MediaSource?.isTypeSupported('video/mp4; codecs="avc1.640028, mp4a.40.2"')) {
      if (!player.canPlayType("application/vnd.apple.mpegurl")) return playOriginal();
      player.addEventListener("error", playOriginal, { once: true });
      player.src = playlist;
    } else {
      const { default: Hls } = await import("hls.js/light");
      if (disposed) return;
      if (!Hls.isSupported()) return playOriginal();
      client = new Hls({ maxBufferLength: 30, startFragPrefetch: true });
      const started = performance.now();
      client.once(Hls.Events.FRAG_BUFFERED, () => {
        if (!disposed && !fallback) onSource(performance.now() - started > 1500);
      });
      client.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) playOriginal();
      });
      client.attachMedia(player);
      client.loadSource(playlist);
      return;
    }
    onSource(false);
  }

  void connect().catch(playOriginal);
  return () => {
    disposed = true;
    player.removeEventListener("error", playOriginal);
    client?.destroy();
    player.removeAttribute("src");
    player.load();
  };
}
