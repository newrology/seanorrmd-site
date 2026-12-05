"use client";

import { useState } from "react";
import Link from "next/link";

type State = "idle" | "sending" | "sent" | "error";

/**
 * Essays by email. Posts to /api/contact (kind "subscribe"), which emails the
 * address to Sean so he can add it to his list. No third-party script loads.
 */
export function NewsletterSignup({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "subscribe",
          email: form.get("email"),
          consent: form.get("consent") === "on",
          website: form.get("website"),
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setState("error");
        setError(body.error ?? "Sign-up didn't go through. Please try again.");
        return;
      }
      setState("sent");
    } catch {
      setState("error");
      setError("Sign-up didn't go through. Please try again.");
    }
  }

  if (state === "sent") {
    return (
      <p role="status" className={`text-sm ${dark ? "text-cream" : "text-navy"}`}>
        Thank you. You&apos;re on the list for new essays.
      </p>
    );
  }

  const input = dark
    ? "border-cream/25 bg-navy-light text-cream placeholder-cream/40"
    : "border-navy/15 bg-white text-navy placeholder-navy/35";

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <label htmlFor={`signup-email-${tone}`} className={`block text-sm font-medium ${dark ? "text-cream" : "text-navy"}`}>
        Get new essays by email
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id={`signup-email-${tone}`}
          type="email"
          name="email"
          required
          maxLength={200}
          autoComplete="email"
          placeholder="you@example.com"
          className={`block w-full rounded-full border px-4 py-2.5 text-sm transition-colors focus:border-gold focus:ring-0 ${input}`}
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="shrink-0 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-navy transition-colors hover:bg-gold-light disabled:cursor-progress disabled:opacity-60"
        >
          Sign up
        </button>
      </div>
      <label className={`mt-3 flex items-start gap-2 text-xs leading-relaxed ${dark ? "text-cream/70" : "text-navy/70"}`}>
        <input type="checkbox" name="consent" required className="mt-0.5" />
        <span>
          Email me new essays from Dr. Orr. I can unsubscribe anytime. See the{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            privacy notice
          </Link>
          .
        </span>
      </label>
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`signup-website-${tone}`}>Website</label>
        <input type="text" id={`signup-website-${tone}`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state === "error" && (
        <p role="status" aria-live="polite" className={`mt-2 text-sm ${dark ? "text-gold-light" : "text-red-700"}`}>
          {error}
        </p>
      )}
    </form>
  );
}
