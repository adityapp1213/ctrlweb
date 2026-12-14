"use client";

import { useActionState, useEffect, useRef } from "react";
import Link from "next/link";
import { joinWaitlist } from "@/lib/waitlist";

export function Signup() {
  const input = useRef<HTMLInputElement>(null);
  const [result, submit, pending] = useActionState(joinWaitlist, "");
  useEffect(() => {
    try {
      const email = sessionStorage.getItem("waitlist-prefill");
      if (email && input.current) {
        input.current.defaultValue = email;
        sessionStorage.removeItem("waitlist-prefill");
      }
    } catch {
      // Storage is optional.
    }
  }, []);

  return (
    <section aria-live="polite">
      {result === "Joined" ? (
        <>
          <h1>You’re on the list.</h1>
          <p>We’ll email you when early access opens.</p>
        </>
      ) : (
        <>
          <h1>Join the waitlist</h1>
          <p>Get early access to WAM-0.1, our world action model for robotics.</p>
          <form action={submit}>
            <label htmlFor="email">Email address</label>
            <input ref={input} id="email" name="email" type="email" required
              maxLength={254} autoComplete="email" placeholder="you@example.com"
              onChange={event => { event.currentTarget.defaultValue = event.currentTarget.value; }} />
            <button disabled={pending}>{pending ? "Joining…" : "Join waitlist"}</button>
            {result && <small role="alert">{result}</small>}
            <small>We’ll email you about early access. <Link className="underline underline-offset-2" href="/privacy-policy">Privacy Policy</Link></small>
          </form>
        </>
      )}
    </section>
  );
}
