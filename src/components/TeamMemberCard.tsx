"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { TeamMember } from "@/data/team";

type DialogState = "closed" | "opening" | "open" | "closing";

export function TeamMemberCard({ member }: { member: TeamMember }) {
  const [isOpen, setIsOpen] = useState(false);
  const [dialogState, setDialogState] = useState<DialogState>("closed");
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (isOpen) {
      setDialogState("opening");
      const timer = window.setTimeout(() => setDialogState("open"), 20);
      return () => window.clearTimeout(timer);
    }

    if (dialogState === "open" || dialogState === "opening") {
      setDialogState("closing");
      const timer = window.setTimeout(() => setDialogState("closed"), 180);
      return () => window.clearTimeout(timer);
    }

    setDialogState("closed");
    return undefined;
  }, [isOpen, dialogState]);

  useEffect(() => {
    if (dialogState !== "open") return;

    const previous = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);
    const modal = dialogRef.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !modal) return;

      const focusable = Array.from(
        modal.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute("disabled") && element.tabIndex !== -1);

      if (!focusable.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (active === first || !modal.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !modal.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previous?.focus();
    };
  }, [dialogState]);

  const initials =
    member.initials ??
    member.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const hasProfile = !!member.bio || !!member.areasOfResponsibility?.length || !!member.profileUrl;

  return (
    <>
      <li>
        <article className="group h-full border border-line bg-paper p-4 transition-colors duration-200 hover:border-foreground/50">
          <div className="relative overflow-hidden border border-line bg-surface-muted">
            {member.photo ? (
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  loading="lazy"
                  decoding="async"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-[4/5] items-center justify-center bg-[linear-gradient(135deg,rgba(85,205,252,0.12),rgba(247,168,184,0.08),rgba(250,249,246,1))] text-center text-[0.7rem] font-medium uppercase tracking-[0.18em] text-foreground-muted">
                {initials}
              </div>
            )}
          </div>

          <div className="mt-5">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-trans-blue-deep">
              {member.role}
            </p>
            <h3 className="mt-3 text-[1.4rem] font-semibold tracking-tight text-ink">
              {member.name}
            </h3>
            {member.bio && <p className="mt-3 text-[0.94rem] leading-relaxed text-ink-muted">{member.bio}</p>}
          </div>

          {hasProfile ? (
            <div className="mt-5">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label={`View profile for ${member.name}`}
                className="group inline-flex items-center gap-1.5 text-body-sm font-medium text-foreground transition-[color,transform] duration-200 ease-soft hover:text-foreground-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-offset-2 active:translate-y-px"
              >
                View profile
                <span aria-hidden="true" className="text-accent transition-transform duration-200 group-hover:translate-x-[2px] group-focus-visible:translate-x-[2px]">
                  →
                </span>
              </button>
            </div>
          ) : (
            <p className="mt-5 text-[0.9rem] leading-relaxed text-foreground-muted" aria-live="polite">
              Profile coming soon.
            </p>
          )}
        </article>
      </li>

      {hasProfile && dialogState !== "closed" && (
        <div
          className={cn(
            "fixed inset-0 z-50 flex items-end justify-center bg-foreground/50 p-4 transition-opacity duration-200 ease-soft sm:items-center",
            dialogState === "open" || dialogState === "opening" ? "opacity-100" : "opacity-0",
          )}
          aria-hidden={dialogState !== "open" && dialogState !== "opening"}
          onClick={() => setIsOpen(false)}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            data-state={dialogState}
            className={cn(
              "w-full max-w-2xl overflow-hidden border border-border bg-paper shadow-2xl transition-transform duration-200 ease-soft",
              dialogState === "open" || dialogState === "opening" ? "translate-y-0" : "translate-y-2",
            )}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">
                Team profile
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center border border-line text-[1.2rem] text-ink"
                aria-label={`Close profile for ${member.name}`}
              >
                ×
              </button>
            </div>

            <div className="grid gap-0 sm:grid-cols-[220px_1fr]">
              <div className="border-b border-line bg-surface-muted sm:border-b-0 sm:border-r">
                {member.photo ? (
                  <div className="relative h-full min-h-[220px] w-full overflow-hidden sm:min-h-[280px]">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 35vw"
                      loading="lazy"
                      decoding="async"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-full min-h-[220px] items-center justify-center bg-[linear-gradient(135deg,rgba(85,205,252,0.12),rgba(247,168,184,0.08),rgba(250,249,246,1))] text-[0.9rem] font-medium uppercase tracking-[0.18em] text-foreground-muted sm:min-h-[280px]">
                    {initials}
                  </div>
                )}
              </div>

              <div className="p-5 sm:p-6">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-trans-blue-deep">
                  {member.role}
                </p>
                <h3 id={titleId} className="mt-3 text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
                  {member.name}
                </h3>

                {member.bio && <p className="mt-5 text-[0.98rem] leading-relaxed text-ink">{member.bio}</p>}

                {member.areasOfResponsibility?.length ? (
                  <div className="mt-6">
                    <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">
                      Areas of responsibility
                    </p>
                    <ul className="mt-3 space-y-2">
                      {member.areasOfResponsibility.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[0.96rem] leading-relaxed text-ink-muted">
                          <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-trans-blue-deep" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {member.profileUrl ? (
                  <div className="mt-6">
                    <a href={member.profileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-body-sm font-medium text-foreground underline decoration-accent underline-offset-4">
                      View profile
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
