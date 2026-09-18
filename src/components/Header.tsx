"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/cn";

/* ─── Wordmark ─────────────────────────────────────────────────────────── */

function Wordmark() {
  return (
    <a
      href="/"
      className="group inline-flex max-w-[calc(100%-64px)] items-center gap-2.5 rounded-md"
      aria-label="Shared Lives Group — home"
    >
      <span
        aria-hidden="true"
        className="grid h-8 w-8 shrink-0 place-items-center rounded-sm bg-foreground font-mono text-[0.66rem] font-semibold tracking-wide text-background transition-colors duration-200 group-hover:bg-accent"
      >
        SL
      </span>
      <span className="truncate text-[0.82rem] font-semibold tracking-tight text-foreground sm:text-[0.95rem]">
        Shared Lives Group
      </span>
    </a>
  );
}

/* ─── Mobile nav dropdown ──────────────────────────────────────────────── */

function MobileDropdown({
  open,
  onClose,
  pathname,
  anchorRef,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  anchorRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const menuRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside both the anchor button and the menu
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        anchorRef.current &&
        !anchorRef.current.contains(target)
      ) {
        onClose();
      }
    };
    // Slight delay so the toggle click doesn't immediately close
    const id = window.setTimeout(() => document.addEventListener("mousedown", handler), 10);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("mousedown", handler);
    };
  }, [open, onClose, anchorRef]);

  // Escape key
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  return (
    <div
      ref={menuRef}
      id="mobile-menu"
      role="dialog"
      aria-label="Site navigation"
      aria-hidden={!open}
      className={cn(
        // Position: anchored to top-right, floats below the header bar
        "absolute right-0 top-full mt-2 w-56 origin-top-right",
        // Card styling
        "rounded-xl border border-[#ddddd8] bg-[#faf9f6] shadow-[0_8px_32px_rgba(0,0,0,0.12)]",
        // Animate in/out
        "transition-all duration-200",
        open
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-1 opacity-0",
      )}
    >
      {/* Nav links */}
      <ul className="py-1.5" role="list">
        {nav.map((item, i) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 text-[0.88rem] font-medium no-underline transition-colors duration-150",
                  active
                    ? "text-[#171717]"
                    : "text-[#6d6c66] hover:bg-[#f0efec] hover:text-[#171717]",
                )}
              >
                <span className="w-4 shrink-0 font-mono text-[0.55rem] uppercase tracking-wider opacity-40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">{item.label}</span>
                {active && (
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0a6e9b]" aria-hidden="true" />
                )}
              </a>
            </li>
          );
        })}
      </ul>

      {/* Divider + footer */}
      <div className="border-t border-[#ddddd8] px-4 py-3">
        <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-[#6d6c66]">
          {site.location}
        </p>
        <p className="mt-1 text-[0.72rem] leading-snug text-[#6d6c66]">
          {site.descriptor}
        </p>
      </div>
    </div>
  );
}

/* ─── Header ────────────────────────────────────────────────────────────── */

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  // Scroll-based header bg
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      suppressHydrationWarning
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || open
          ? "border-b border-[#ddddd8] bg-[#faf9f6]/90 shadow-[0_1px_0_rgba(23,23,23,0.04)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div suppressHydrationWarning className="container-page flex h-16 items-center justify-between">
        <Wordmark />

        {/* Desktop nav */}
        <nav suppressHydrationWarning className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {[nav[0], nav[1], nav[2], nav[3]].map((item) => {
            const active = pathname === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "nav-link link-fade relative py-1 text-[0.9rem] font-medium transition-[color,transform] duration-200 ease-soft",
                  active
                    ? "text-foreground after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-foreground"
                    : "text-foreground-muted hover:text-foreground",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div suppressHydrationWarning className="flex items-center gap-3">
          {/* Desktop CTA */}
          <a
            href={nav[4].href}
            className="group hidden items-center gap-1.5 rounded-md border border-border bg-surface px-4 py-2.5 text-[0.87rem] font-medium text-foreground transition-soft hover:-translate-y-px hover:border-foreground hover:bg-surface-muted lg:inline-flex"
          >
            {nav[4].label}
            <span aria-hidden="true" className="text-accent transition-transform duration-200 ease-soft group-hover:translate-x-[2px]">
              →
            </span>
          </a>

          {/* Mobile toggle + dropdown — relative wrapper keeps dropdown anchored */}
          <div className="relative lg:hidden">
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-haspopup="dialog"
              aria-label={open ? "Close menu" : "Open menu"}
              className="-mr-1 inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-background/80 text-foreground shadow-[0_1px_0_rgba(23,23,23,0.04)] backdrop-blur-sm transition-[background-color,color,transform,opacity] duration-200 ease-soft hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 active:scale-[0.98]"
            >
              <span aria-hidden="true" className="relative block h-4 w-6">
                <span className={cn(
                  "absolute left-0 top-0 h-[2px] w-full rounded-full bg-foreground transition-transform duration-300 ease-soft",
                  open && "top-[7px] rotate-45",
                )} />
                <span className={cn(
                  "absolute left-0 top-[7px] h-[2px] w-full rounded-full bg-foreground transition-opacity duration-300 ease-soft",
                  open && "opacity-0",
                )} />
                <span className={cn(
                  "absolute left-0 top-[14px] h-[2px] w-full rounded-full bg-foreground transition-transform duration-300 ease-soft",
                  open && "-top-[7px] -rotate-45",
                )} />
              </span>
            </button>

            <MobileDropdown
              open={open}
              onClose={() => setOpen(false)}
              pathname={pathname}
              anchorRef={toggleRef}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
