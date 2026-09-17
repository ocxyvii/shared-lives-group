import type { ReactNode } from "react";

export default function Section({
  children,
  className = "",
  id,
  "aria-labelledby": ariaLabelledby,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  "aria-labelledby"?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`section-pad ${className}`.trim()}
    >
      {children}
    </section>
  );
}