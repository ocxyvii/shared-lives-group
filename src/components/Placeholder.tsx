import type { ReactNode } from "react";

/**
 * Clearly-marked token for information the organisation has not yet confirmed.
 * Renders as bracketed mono text so it reads as an intentional placeholder,
 * never as real content. Replace with verified values in `src/data` when
 * supplied (e.g. `[EMAIL]` → a real address becomes a working mailto link).
 */
export default function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-[0.78rem] uppercase tracking-[0.12em] text-foreground-muted/70">
      {children}
    </span>
  );
}