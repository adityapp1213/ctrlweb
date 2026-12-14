"use client";

import { useEffect, useRef, useState } from "react";

export function usePanelIndex() {
  const panels = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const container = panels.current!;
    const articles = Array.from(container.querySelectorAll(":scope > article"));
    let frame = 0;
    function update() {
      frame = 0;
      const top = 112; // Match the cards' scroll-margin-top.
      const bottom = window.innerHeight;
      const bounds = container.getBoundingClientRect();
      if (bounds.top >= top - 1) {
        setActive(0);
        return;
      }
      let best = articles.length - 1;
      let mostVisible = 0;
      articles.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const visible = Math.min(rect.bottom, bottom) - Math.max(rect.top, top);
        if (visible > mostVisible) {
          best = index;
          mostVisible = visible;
        }
      });
      setActive(best);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(container);
    articles.forEach(item => observer.observe(item));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return { panels, active };
}
