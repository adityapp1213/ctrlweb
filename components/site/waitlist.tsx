"use client";

import { useState } from "react";
import { joinWaitlist } from "@/lib/waitlist";
import styles from "./shell.module.css";

export function WaitlistButton() {
  return (
    <button type="button" onClick={() => document.getElementById("waitlist-email")?.focus()}>
      Join waitlist
    </button>
  );
}

export function Waitlist() {
  const [label, setLabel] = useState("Join waitlist");
  return (
    <form className={styles.waitlist} onSubmit={async (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      setLabel("Joining…");
      try {
        setLabel(await joinWaitlist(data));
      } catch {
        setLabel("Try again");
      }
    }}>
      <input id="waitlist-email" name="email" type="email" required maxLength={254} autoComplete="email"
        aria-label="Email" placeholder="Email" readOnly={label === "Joining…"}
        onChange={() => setLabel("Join waitlist")} />
      <button disabled={label === "Joining…" || label === "Joined"} aria-live="polite">
        {label}
      </button>
    </form>
  );
}
