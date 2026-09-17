import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "text" | "icon";
type DeprecatedVariant = "outline"; // alias for "secondary" while pages are absorbed

function resolveVariant(variant: Variant | DeprecatedVariant): Variant {
  return variant === "outline" ? "secondary" : variant;
}

const base =
  "group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm font-medium transition-[background-color,border-color,color,transform,opacity] duration-200 ease-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-55";

const variants: Record<Variant, string> = {
  primary:
    "bg-foreground px-5 py-2.5 text-[0.92rem] tracking-[-0.01em] text-background hover:-translate-y-px hover:bg-foreground-soft active:bg-foreground-soft",
  secondary:
    "border border-border bg-surface px-5 py-2.5 text-[0.92rem] tracking-[-0.01em] text-foreground hover:-translate-y-px hover:border-foreground active:border-foreground active:bg-surface-muted",
  text: "px-1 py-1 text-[0.96rem] text-foreground underline decoration-accent underline-offset-8 hover:decoration-accent-hover active:decoration-accent-hover",
  icon: "h-10 w-10 shrink-0 border border-border bg-surface text-foreground hover:border-foreground hover:bg-surface-muted active:bg-surface-muted",
};

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={cn("h-[0.9em] w-[0.9em] transition-transform duration-200 ease-soft group-hover:translate-x-[2px]", className)}
      fill="none"
    >
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Spinner({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={cn("h-[0.95em] w-[0.95em] animate-spin", className)}
      fill="none"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

type AsLinkProps = {
  children: ReactNode;
  variant?: Variant | DeprecatedVariant;
  loading?: boolean;
  className?: string;
} & ComponentProps<typeof Link>;

type AsButtonProps = {
  children: ReactNode;
  variant?: Variant | DeprecatedVariant;
  loading?: boolean;
  className?: string;
} & ComponentProps<"button">;

export function ButtonLink({ children, variant = "primary", loading = false, className = "", ...rest }: AsLinkProps) {
  const v = resolveVariant(variant);
  const isLoading = loading;
  return (
    <Link
      {...rest}
      aria-busy={isLoading || undefined}
      aria-disabled={isLoading || undefined}
      data-state={isLoading ? "loading" : "idle"}
      className={cn(base, variants[v], isLoading && "pointer-events-none opacity-55", className)}
    >
      {isLoading && <Spinner />}
      {children}
      {!isLoading && (v === "primary" || v === "secondary") && <Arrow />}
    </Link>
  );
}

export function Button({ children, variant = "primary", loading = false, className = "", ...rest }: AsButtonProps) {
  const v = resolveVariant(variant);
  const isLoading = loading;
  return (
    <button
      {...rest}
      disabled={rest.disabled || isLoading}
      aria-busy={isLoading || undefined}
      data-state={isLoading ? "loading" : rest.disabled ? "disabled" : "idle"}
      className={cn(base, variants[v], className)}
    >
      {isLoading && <Spinner />}
      {children}
      {!isLoading && (v === "primary" || v === "secondary") && <Arrow />}
    </button>
  );
}