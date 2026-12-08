"use client";

import { useEffect, useId, useRef, useState } from "react";

type Props = {
  /** Canonical URL of the post on seanorrmd.com. */
  url: string;
  title: string;
  summary: string;
  tone?: "light" | "dark";
};

/**
 * Share Article button. Opens the device's own share sheet where the browser
 * supports it; otherwise (or if that fails) shows plain share links. Uses no
 * third-party scripts, so nothing tracks readers and no cookies are set.
 */
export function ShareArticle({ url, title, summary, tone = "light" }: Props) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  async function onShare() {
    setStatus("");
    const data = { title, text: summary, url };
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      if (!navigator.canShare || navigator.canShare(data)) {
        try {
          await navigator.share(data);
          return;
        } catch (err) {
          // The reader closed the share sheet: nothing more to do.
          if (err instanceof DOMException && err.name === "AbortError") return;
          // Any other failure falls through to the share links.
        }
      }
    }
    setOpen((o) => !o);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied");
    } catch {
      setStatus("Couldn't copy. Select the link and copy it instead.");
    }
  }

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "X", href: `https://x.com/intent/post?text=${t}&url=${u}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    {
      label: "Email",
      href: `mailto:?subject=${t}&body=${encodeURIComponent(`${summary}\n\n${url}`)}`,
    },
  ];

  const dark = tone === "dark";
  const buttonClass = dark
    ? "border-cream/30 text-cream hover:border-gold hover:text-gold"
    : "border-navy/20 text-navy hover:border-gold-deep hover:text-gold-deep";

  return (
    <div ref={wrapRef} className="relative inline-block">
      <button
        type="button"
        onClick={onShare}
        aria-expanded={open}
        aria-controls={panelId}
        className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${buttonClass}`}
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M10 13V3M6 7l4-4 4 4M4 11v5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Share article
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="share-panel absolute left-0 z-20 mt-2 w-64 rounded-xl border border-navy/10 bg-cream p-4 text-left text-navy shadow-lg"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-deep">Share this essay</p>
        <ul className="mt-3 space-y-1 text-sm">
          <li>
            <button
              type="button"
              onClick={copyLink}
              className="w-full rounded-md px-2 py-1.5 text-left font-medium transition-colors hover:bg-parchment"
            >
              Copy link
            </button>
          </li>
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.label === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="block rounded-md px-2 py-1.5 font-medium transition-colors hover:bg-parchment"
              >
                {l.label === "Email" ? "Email" : `Share on ${l.label}`}
                {l.label === "Email" ? null : <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
        <p role="status" aria-live="polite" className="mt-2 min-h-[1.25rem] text-xs text-navy/70">
          {status}
        </p>
      </div>
    </div>
  );
}
