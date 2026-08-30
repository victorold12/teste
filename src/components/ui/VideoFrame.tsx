"use client";

import { useRef, useState } from "react";
import type { ShowcaseItem } from "@/config/showcases";
import { cx } from "@/lib/utils";

/**
 * O vídeo só é baixado quando a pessoa aperta o play (`preload="none"`).
 * Até lá, o que aparece é o poster — nenhum byte de vídeo é gasto no carregamento.
 */
export function VideoFrame({ item, className }: { item: ShowcaseItem; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <figure className={cx("group bg-ink-2", className)}>
      <video
        ref={ref}
        src={item.src}
        poster={item.poster}
        preload="none"
        playsInline
        controls={started}
        onPlay={() => setStarted(true)}
        aria-label={item.alt}
        className="h-full w-full object-cover"
      />

      {!started && (
        <button
          type="button"
          onClick={() => {
            setStarted(true);
            void ref.current?.play();
          }}
          className="absolute inset-0 flex items-center justify-center bg-ink/25 transition-colors duration-200 hover:bg-ink/10"
        >
          <span className="sr-only">Reproduzir: {item.alt}</span>
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-bone text-ink transition-transform duration-200 ease-[var(--ease-out-strong)] group-active:scale-95 motion-safe:group-hover:scale-105">
            <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden>
              <path d="M15 9 0 17.66V.34L15 9Z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}

      {item.caption ? (
        <figcaption className="t-label pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-10 text-bone-text">
          {item.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
