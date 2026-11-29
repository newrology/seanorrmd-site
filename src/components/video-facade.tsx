"use client";

import { useState } from "react";

/**
 * Click-to-play YouTube player. Nothing loads from YouTube until the visitor
 * presses play; the video then loads in YouTube's privacy-enhanced mode
 * (youtube-nocookie.com), as described in the privacy notice.
 */
export function VideoFacade({ youtubeId, title }: { youtubeId: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-navy">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="band-dark group relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-xl p-6 text-center text-cream"
      aria-label={`Play video: ${title}`}
    >
      <span
        aria-hidden="true"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-navy transition-transform group-hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
      <span className="mt-5 max-w-md font-serif text-xl leading-snug">{title}</span>
      <span className="mt-2 text-xs text-cream/75">Plays from YouTube</span>
    </button>
  );
}
