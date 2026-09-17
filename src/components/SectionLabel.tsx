import type { ReactNode } from "react";

/**
 * Small mono kicker used above section headings.
 * The dot uses the trans-flag inspired deep blue — a restrained use of the
 * brand accent, not a decorative gimmick.
 */
export default function SectionLabel({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <p
      id={id}
      className={`flex items-center gap-2.5 text-eyebrow text-foreground-muted ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-accent"
      />
      <span>{children}</span>
    </p>
  );
}