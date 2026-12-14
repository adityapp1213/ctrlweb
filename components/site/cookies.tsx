"use client";

import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { useEffect, useState } from "react";
import styles from "./cookies.module.css";

type Choice = "allow" | "decline";
const key = "atom-analytics";

function preference() {
  try {
    const value = document.cookie.split("; ").find(item => item.startsWith(key + "="))?.split("=")[1];
    if (value === "allow" || value === "decline") return value;
  } catch {
    // Leave analytics off if the browser blocks cookies.
  }
  return null;
}

export function CookieSettings() {
  return (
    <button className={styles.settings} onClick={() => window.dispatchEvent(new Event("atom:preferences"))}>
      Cookie settings
    </button>
  );
}

export function CookieNotice() {
  const [choice, setChoice] = useState<Choice | null>();
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const refresh = () => setChoice(preference());
    const open = () => setEditing(true);
    refresh();
    window.addEventListener("atom:preferences", open);
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("atom:preferences", open);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  function save(value: Choice) {
    try {
      document.cookie = key + "=" + value + "; Path=/; Max-Age=15552000; SameSite=Lax" +
        (location.protocol === "https:" ? "; Secure" : "");
    } catch {
      // Keep the notice dismissible even with storage disabled.
    }
    setChoice(preference() === "allow" && value === "allow" ? "allow" : "decline");
    setEditing(false);
  }

  return (
    <>
      {choice === "allow" && <Analytics beforeSend={event => preference() === "allow" ? event : null} />}
      {(choice === null || editing) && (
        <aside className={styles.notice} aria-label="Cookie preferences">
          <p>We use a cookie to remember your choice. May we use analytics to see which pages people visit? <Link href="/cookie-policy">Cookie policy</Link></p>
          <div>
            <button onClick={() => save("decline")}>Decline</button>
            <button onClick={() => save("allow")}>Allow analytics</button>
          </div>
        </aside>
      )}
    </>
  );
}
