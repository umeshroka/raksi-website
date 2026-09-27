"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import styles from "./Newsletter.module.css";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setState("sending");
    setError(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data: { message?: string } = await res.json().catch(() => ({}));
        throw new Error(data.message ?? "Something went wrong.");
      }
      setState("done");
    } catch (err) {
      setState("idle");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <section className={styles.newsletter}>
      <Reveal className={styles.inner}>
        <div className={styles.eyebrow}>Next batch</div>
        <h2 className={styles.heading}>
          We bottle a few times a year.
          <br />
          We&rsquo;ll let you know when.
        </h2>
        <p className={styles.body}>
          A short note when a new batch is ready, and the occasional story from
          the valley. Nothing else.
        </p>

        {state === "done" ? (
          <p className={styles.thanks} role="status">
            Thanks — we&rsquo;ll be in touch.
          </p>
        ) : (
          <>
            <form className={styles.form} onSubmit={submit}>
              <label className="srOnly" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                className={styles.input}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                autoComplete="email"
                required
              />
              <button
                type="submit"
                className={styles.submit}
                disabled={state === "sending"}
              >
                {state === "sending" ? "Sending…" : "Notify me"}
              </button>
            </form>
            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}
          </>
        )}
      </Reveal>
    </section>
  );
}
