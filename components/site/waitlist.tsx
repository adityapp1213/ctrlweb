"use client";

import { useRouter } from "next/navigation";
import styles from "./shell.module.css";

export function Waitlist() {
  const router = useRouter();
  return (
    <form className={styles.waitlist} action="/waitlist" onSubmit={(event) => {
      event.preventDefault();
      const email = event.currentTarget.querySelector("input")!.value.trim();
      try {
        sessionStorage.setItem("waitlist-prefill", email);
      } catch {
        // Visitors with storage disabled can enter their address on the next page.
      }
      router.push("/waitlist");
    }}>
      <input id="waitlist-email" type="email" required maxLength={254} autoComplete="email"
        aria-label="Email" placeholder="Email" />
      <button>Join waitlist</button>
    </form>
  );
}
