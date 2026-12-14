"use client";

import { Volume2 } from "lucide-react";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function Pronunciation() {
  const supported = useSyncExternalStore(subscribe, () => "speechSynthesis" in window, () => false);
  if (!supported) return null;

  function pronounce() {
    const word = new SpeechSynthesisUtterance("deicida");
    word.lang = "es-MX";
    word.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(word);
  }

  return (
    <button type="button" aria-label="Hear Deicida in Spanish" onClick={pronounce}>
      <Volume2 size={24} aria-hidden="true" />
    </button>
  );
}
