"use client";

import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const control =
  "min-h-[44px] w-full rounded-md border border-border bg-surface px-4 py-3 text-[0.98rem] leading-6 text-foreground placeholder:text-foreground-muted/70 transition-[border-color,box-shadow,background-color,opacity] duration-200 ease-soft hover:border-foreground/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 disabled:cursor-not-allowed disabled:opacity-60 active:border-accent";

function feedbackId(id: string, kind: "error" | "hint" | "success") {
  return `${id}-${kind}`;
}

function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-[0.9rem] font-medium text-foreground">
      {children}
      {required && (
        <span aria-hidden="true" className="ml-1 text-accent">
          *
        </span>
      )}
    </label>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-[0.85rem] font-medium text-danger">
      {children}
    </p>
  );
}

function SuccessText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-[0.85rem] font-medium text-success">
      {children}
    </p>
  );
}

type Feedback = {
  error?: string;
  hint?: string;
  success?: string;
};

function feedbackProps(id: string, { error, hint, success }: Feedback) {
  if (error) return { describedBy: feedbackId(id, "error"), invalid: true };
  if (hint) return { describedBy: feedbackId(id, "hint") };
  if (success) return { describedBy: feedbackId(id, "success") };
  return {};
}

function Feedback({ id, error, hint, success }: Feedback & { id: string }) {
  return (
    <>
      {error && <ErrorText id={feedbackId(id, "error")}>{error}</ErrorText>}
      {!error && hint && (
        <p id={feedbackId(id, "hint")} className="mt-1.5 text-[0.82rem] text-foreground-muted">
          {hint}
        </p>
      )}
      {!error && success && <SuccessText id={feedbackId(id, "success")}>{success}</SuccessText>}
    </>
  );
}

export function TextField({
  id,
  label,
  required,
  error,
  hint,
  success,
  ...rest
}: { id: string; label: string; required?: boolean } & Feedback & ComponentProps<"input">) {
  const fb = feedbackProps(id, { error, hint, success });
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <input
        {...rest}
        id={id}
        aria-required={required}
        aria-invalid={fb.invalid || undefined}
        aria-describedby={fb.describedBy || undefined}
        className={cn(control, error && "border-danger", success && !error && "border-success")}
      />
      <Feedback id={id} error={error} hint={hint} success={success} />
    </div>
  );
}

export function SelectField({
  id,
  label,
  required,
  error,
  hint,
  options,
  ...rest
}: { id: string; label: string; required?: boolean; options: string[] } & Omit<
  ComponentProps<"select">,
  "children"
> &
  Feedback) {
  const fb = feedbackProps(id, { error, hint });
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <div className="relative">
        <select
          {...rest}
          id={id}
          aria-required={required}
          aria-invalid={fb.invalid || undefined}
          aria-describedby={fb.describedBy || undefined}
          className={cn(control, "appearance-none pr-10", error && "border-danger")}
        >
          <option value="">Select a reason</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 8"
          fill="none"
          className="pointer-events-none absolute right-4 top-1/2 h-2.5 w-2.5 -translate-y-1/2 text-foreground-muted"
        >
          <path d="M1 1.5 6 6.5l5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <Feedback id={id} error={error} hint={hint} />
    </div>
  );
}

export function TextareaField({
  id,
  label,
  required,
  error,
  hint,
  success,
  ...rest
}: { id: string; label: string; required?: boolean } & Feedback & ComponentProps<"textarea">) {
  const fb = feedbackProps(id, { error, hint, success });
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <textarea
        {...rest}
        id={id}
        rows={5}
        aria-required={required}
        aria-invalid={fb.invalid || undefined}
        aria-describedby={fb.describedBy || undefined}
        className={cn(control, "resize-y", error && "border-danger", success && !error && "border-success")}
      />
      <Feedback id={id} error={error} hint={hint} success={success} />
    </div>
  );
}