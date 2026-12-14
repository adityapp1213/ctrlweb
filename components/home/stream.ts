export const streamRoot = "/assets/videos/stream/v2";
const playlist = streamRoot + "/film.m3u8";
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
    const source = (window as Window & { ManagedMediaSource?: typeof MediaSource }).ManagedMediaSource ?? window.MediaSource;
    if (!source?.isTypeSupported('video/mp4; codecs="avc1.640028, mp4a.40.2"')) {
      if (!player.canPlayType("application/vnd.apple.mpegurl")) return playOriginal();
      player.addEventListener("error", playOriginal, { once: true });
      player.src = playlist;
    } else {
      const { default: Hls } = await import("hls.js/light");
      if (disposed) return;
      if (!Hls.isSupported()) return playOriginal();
      // Refill below three segments, leaving one segment to fetch before
      // the lead drops below two. Cap HLS's byte-based buffer estimate too.
      client = new Hls({
        maxBufferLength: 18,
        maxMaxBufferLength: 18,
        startFragPrefetch: true,
      });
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
