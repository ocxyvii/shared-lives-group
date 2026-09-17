"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/cn";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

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

function MobileMenu({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Lock body scroll while the menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Move focus into the menu, then trap Tab/Shift+Tab within it.
  useEffect(() => {
    if (!open) return;
    const node = ref.current;
    if (!node) return;

    const timer = window.setTimeout(() => {
      const first = node.querySelector<HTMLElement>(FOCUSABLE);
      first?.focus();
    }, 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const els = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (els.length === 0) return;
      const first = els[0];
      const last = els[els.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !node.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !node.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      id="mobile-menu"
      inert={!open}
      aria-hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className={cn(
        "fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col border-t border-border bg-background/95 backdrop-blur-md transition-opacity duration-300 ease-soft",
        open ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <nav suppressHydrationWarning className="mx-auto flex h-full w-full max-w-md flex-col justify-between overflow-y-auto px-5 pb-8 pt-4" aria-label="Mobile menu">
        <ul className="border-t border-border">
          {[nav[0], nav[1], nav[2], nav[3], nav[4]].map((item, i) => {
            const active = pathname === item.href;
            return (
              <li key={item.href} className="border-b border-border">
                <a
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className="nav-link group flex min-h-[52px] items-center justify-between py-3 transition-[color,transform] duration-200 ease-soft"
                >
                  <span
                    className={cn(
                      "font-mono text-[0.7rem] uppercase tracking-[0.18em]",
                      active ? "text-accent" : "text-foreground-muted/60",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "flex-1 pl-4 text-[1.35rem] font-semibold tracking-tight transition-colors duration-200 sm:text-[1.55rem] sm:pl-5",
                      active ? "text-foreground" : "text-foreground group-hover:text-foreground-soft",
                    )}
                  >
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "transition-transform duration-200 ease-soft group-hover:translate-x-[3px]",
                      active ? "text-accent" : "text-foreground-muted",
                    )}
                  >
                    →
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="pt-8">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground-muted">
            {site.location}
          </p>
          <p className="mt-1.5 text-[0.9rem] text-foreground-muted">
            {site.descriptor}
          </p>
        </div>
      </nav>
    </div>
  );
}

type MenuState = "closed" | "opening" | "open" | "closing";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuState, setMenuState] = useState<MenuState>("closed");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const prevFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      setMenuState("opening");
      const timer = window.setTimeout(() => setMenuState("open"), 30);
      return () => window.clearTimeout(timer);
    }

    if (menuState === "open" || menuState === "opening") {
      setMenuState("closing");
      const timer = window.setTimeout(() => setMenuState("closed"), 220);
      return () => window.clearTimeout(timer);
    }

    setMenuState("closed");
    return undefined;
  }, [open, menuState]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on Escape, return focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Remember where focus was before opening, restore it when the menu closes.
  useEffect(() => {
    if (open) {
      prevFocus.current = document.activeElement as HTMLElement | null;
    } else {
      if (prevFocus.current && document.contains(prevFocus.current)) {
        prevFocus.current.focus();
      }
      prevFocus.current = null;
    }
  }, [open]);

  return (
    <header
      suppressHydrationWarning
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || open
          ? "border-b border-border bg-background/90 shadow-[0_1px_0_rgba(23,23,23,0.02)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div suppressHydrationWarning className="container-page flex h-16 items-center justify-between">
        <Wordmark />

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
          <a
            href={nav[4].href}
            className="group hidden items-center gap-1.5 rounded-md border border-border bg-surface px-4 py-2.5 text-[0.87rem] font-medium text-foreground transition-soft hover:-translate-y-px hover:border-foreground hover:bg-surface-muted lg:inline-flex"
          >
            {nav[4].label}
            <span
              aria-hidden="true"
              className="text-accent transition-transform duration-200 ease-soft group-hover:translate-x-[2px]"
            >
              →
            </span>
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-haspopup="dialog"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-busy={menuState === "opening" || menuState === "closing" || undefined}
            data-state={menuState}
            className="-mr-1 inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-background/80 text-foreground shadow-[0_1px_0_rgba(23,23,23,0.04)] backdrop-blur-sm transition-[background-color,color,transform,opacity] duration-200 ease-soft hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 active:scale-[0.98] lg:hidden"
          >
            <span aria-hidden="true" className="relative block h-4 w-6">
              <span
                className={cn(
                  "absolute left-0 top-0 h-[2px] w-full rounded-full bg-foreground transition-transform duration-300 ease-soft",
                  open && "top-[7px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-[7px] h-[2px] w-full rounded-full bg-foreground transition-opacity duration-300 ease-soft",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-[14px] h-[2px] w-full rounded-full bg-foreground transition-transform duration-300 ease-soft",
                  open && "-top-[7px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <MobileMenu open={menuState !== "closed"} onClose={() => setOpen(false)} pathname={pathname} />
    </header>
  );
}