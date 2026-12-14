"use client";

import { useEffect, useRef } from "react";
import { GeistPixelCircle } from "geist/font/pixel";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const stack = footer?.parentElement;

    if (!footer || !stack) {
      return;
    }

    const updateFooterSpace = () => {
      stack.style.setProperty(
        "--simple-site-footer-space",
        `${footer.getBoundingClientRect().height}px`,
      );
    };

    updateFooterSpace();
    const observer = new ResizeObserver(updateFooterSpace);
    observer.observe(footer);

    return () => {
      observer.disconnect();
      stack.style.removeProperty("--simple-site-footer-space");
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="simple-site-footer simple-site-footer-reveal"
    >
      <div className="simple-site-footer-inner">
        <div className={`${GeistPixelCircle.className} simple-site-footer-wordmark`}>atom ctrl</div>
      </div>
    </footer>
  );
}
