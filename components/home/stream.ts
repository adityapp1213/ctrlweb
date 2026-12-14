const playlist = "/assets/videos/stream/film.m3u8";
const original = "/assets/videos/YouKnew.mp4";

export function attachStream(player: HTMLVideoElement, onSource: () => void, onBuffer: () => void) {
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
    onSource();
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
      // Keep fetching through the end of this 40-second film while it plays.
      client = new Hls({ maxBufferLength: 45, startFragPrefetch: true });
      client.on(Hls.Events.FRAG_BUFFERED, onBuffer);
      client.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) playOriginal();
      });
      client.attachMedia(player);
      client.loadSource(playlist);
    }
    onSource();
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
