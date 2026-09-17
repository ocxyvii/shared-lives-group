"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

export type VisualVariant = "blue" | "pink" | "warm" | "paper";

const washes: Record<VisualVariant, string> = {
  blue: "linear-gradient(135deg, rgba(85,205,252,0.22), rgba(247,168,184,0.08) 58%, rgba(250,249,246,0) 100%), var(--color-paper)",
  pink: "linear-gradient(135deg, rgba(247,168,184,0.20), rgba(85,205,252,0.08) 60%, rgba(250,249,246,0) 100%), var(--color-paper)",
  warm: "linear-gradient(160deg, rgba(247,168,184,0.14), rgba(250,249,246,0) 55%), linear-gradient(20deg, rgba(85,205,252,0.10), rgba(250,249,246,0) 60%), var(--color-muted)",
  paper: "var(--color-paper)",
};

/**
 * Visual handles both real photography and placeholders.
 *
 * When `src` is supplied it renders an optimised <Image>. Until the
 * organisation supplies approved photography, it renders an intentional,
 * clearly-marked placeholder composition so the layout still feels designed.
 * To add a real photo later, pass `src` + `alt` — nothing else changes.
 */
export default function Visual({
  src,
  alt = "",
  aspect = "4 / 5",
  aspectClass,
  variant = "blue",
  slot,
  caption,
  className = "",
  priority = false,
  rounded = false,
  sizes = "(max-width: 768px) 100vw, 60vw",
  objectPosition,
  fit = "cover",
}: {
  src?: string | null;
  alt?: string;
  aspect?: string;
  /** Responsive aspect utilities (e.g. `aspect-[3/2] lg:aspect-[4/5]`).
   *  When set, it replaces the fixed `aspect` ratio. */
  aspectClass?: string;
  variant?: VisualVariant;
  slot?: string;
  caption?: string;
  className?: string;
  priority?: boolean;
  rounded?: boolean;
  sizes?: string;
  /** Crop focus for real photography, e.g. `center 30%`, so the subject is
   *  preserved when the aspect ratio changes between breakpoints. */
  objectPosition?: string;
  fit?: "cover" | "contain";
}) {
  const [broken, setBroken] = useState(false);

  const frame = cn(
    "media-frame relative overflow-hidden border border-border bg-surface-muted rounded-[2px]",
    rounded && "rounded-sm",
    aspectClass,
  );
  const sizeStyle = aspectClass ? undefined : { aspectRatio: aspect };

  if (src && !broken) {
    const imageClassName =
      fit === "contain"
        ? "media-image object-contain transition-transform duration-300 ease-soft group-hover:scale-[1.02]"
        : "media-image object-cover transition-transform duration-300 ease-soft group-hover:scale-[1.02]";

    return (
      <figure className={cn("group", className)}>
        <div className={frame} style={sizeStyle}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            onError={() => setBroken(true)}
            className={imageClassName}
            style={{
              objectPosition: objectPosition ?? undefined,
              objectFit: fit === "contain" ? "contain" : "cover",
            }}
          />
        </div>
        {caption && (
          <figcaption className="mt-2.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-foreground-muted">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className={cn("group", className)}>
      <div className={frame} style={{ ...sizeStyle, background: washes[variant] }}>
        {/* inner hairline frame */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-border/80 transition-transform duration-300 ease-soft group-hover:scale-[1.01]" />
        {/* corner marks */}
        {([
          "left-3 top-3 border-l border-t",
          "right-3 top-3 border-r border-t",
          "bottom-3 left-3 border-b border-l",
          "bottom-3 right-3 border-b border-r",
        ] as const).map((pos) => (
          <span key={pos} aria-hidden="true" className={cn("pointer-events-none absolute h-4 w-4 border-border/70", pos)} />
        ))}
        {slot && (
          <span className="absolute bottom-7 left-7 right-7 inline-flex flex-wrap items-center gap-x-3 border border-border bg-background/80 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-foreground-muted backdrop-blur-sm">
            <span aria-hidden="true" className="h-[6px] w-[6px] rounded-full bg-accent" />
            Photo — {slot}
          </span>
        )}
      </div>
      {caption && (
        <figcaption className={cn("mt-2.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-foreground-muted")}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

