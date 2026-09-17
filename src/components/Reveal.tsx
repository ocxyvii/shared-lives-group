import type { CSSProperties, ReactNode } from "react";

/**
 * Lightweight, server-safe wrapper kept for layout consistency.
 * We intentionally avoid client-side IntersectionObserver work to keep the
 * bundle lean and ensure the page remains usable on slower connections.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const style: CSSProperties | undefined = delay ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    <div className={`reveal ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}