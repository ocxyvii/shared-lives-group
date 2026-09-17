"use client";

import { useRef, useState } from "react";
import { TextField, SelectField, TextareaField } from "@/components/Field";
import { Button } from "@/components/Button";
import { contactReasons } from "@/data/contact";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = "idle" | "validation" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    organization: "",
    reason: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const errorRef = useRef<HTMLDivElement>(null);
  const [startedAt, setStartedAt] = useState(() => Date.now());

  const set = (field: keyof typeof values) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) {
      setErrors((e) => {
        const next = { ...e };
        delete next[field];
        return next;
      });
    }
  };

  function validate() {
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) next.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(values.email.trim())) next.email = "Please enter a valid email address.";
    if (values.message.trim().length < 3) next.message = "Please write a short message.";
    return next;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus("validation");
      setSubmitError("Please complete the highlighted fields and try again.");
      errorRef.current?.focus();
      return;
    }

    setSubmitError(null);
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, elapsedMs: Date.now() - startedAt }),
      });
      if (res.ok) {
        const data = (await res.json()) as { integration?: string; message?: string };
        setStatus("success");
        setSubmitError(data.message || null);
      } else {
        let message = "We couldn't send your message. Please try again in a moment.";
        try {
          const data = (await res.json()) as { error?: string };
          if (data.error) message = data.error;
        } catch {
          /* keep default message */
        }
        setSubmitError(message);
        setStatus("error");
        errorRef.current?.focus();
      }
    } catch {
      setSubmitError("We couldn't send your message. Please try again in a moment.");
      setStatus("error");
      errorRef.current?.focus();
    }
  }

  if (status === "success") {
    return (
      <div
        className="border border-line bg-surface px-6 py-12 text-center md:px-10"
        role="status"
        aria-live="polite"
      >
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-trans-blue-deep">
          Message received
        </p>
        <h2 className="mt-5 text-[1.9rem] font-semibold tracking-tight text-ink">Thanks for reaching out.</h2>
        <p className="mx-auto mt-3 max-w-md text-[1rem] leading-relaxed text-ink-muted">
          {submitError && submitError.includes("Configure")
            ? submitError
            : "Your message has been accepted in this environment. Email delivery is not yet connected, so live delivery is pending the required email credentials."}
        </p>
        <div className="mt-8 inline-flex">
          <button
            type="button"
            onClick={() => {
              setValues({ name: "", email: "", organization: "", reason: "", message: "", website: "" });
              setStartedAt(Date.now());
              setSubmitError(null);
              setStatus("idle");
            }}
            className="group inline-flex items-center gap-1.5 rounded-md px-1 py-1 text-[0.95rem] font-medium text-ink"
          >
            Send another message
            <span aria-hidden="true" className="text-trans-blue-deep transition-transform duration-200 group-hover:translate-x-[2px]">
              →
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border border-line bg-surface px-4 py-6 sm:px-6 sm:py-9 md:px-9"
      aria-label="Contact form"
      aria-busy={status === "submitting" || status === "validation" || undefined}
    >
      <div
        ref={errorRef}
        tabIndex={-1}
        aria-live="polite"
        className={
          status === "error" || status === "validation"
            ? "mb-6 rounded-md border border-trans-pink-deep/30 bg-trans-pink/10 px-4 py-3 text-[0.92rem] text-ink"
            : "sr-only"
        }
      >
        {submitError}
      </div>

      <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
        <TextField
          id="name"
          label="Name"
          required
          autoComplete="name"
          value={values.name}
          onChange={(e) => set("name")(e.target.value)}
          error={errors.name}
        />
        <TextField
          id="email"
          label="Email"
          required
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => set("email")(e.target.value)}
          error={errors.email}
        />
        <TextField
          id="organization"
          label="Organisation"
          value={values.organization}
          onChange={(e) => set("organization")(e.target.value)}
        />
      </div>

      <div className="mt-6">
        <SelectField
          id="reason"
          label="Reason for contacting"
          options={[...contactReasons]}
          value={values.reason}
          onChange={(e) => set("reason")(e.target.value)}
        />
      </div>

      <div className="mt-6">
        <TextareaField
          id="message"
          label="Message"
          required
          placeholder="Tell us a little about what you'd like to talk about."
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
          error={errors.message}
        />
      </div>

      {/* Honeypot field — positioned off-screen, bots fill it, humans never see it.
      Kept out of the tab order and hidden from assistive tech. */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[-9999px] top-0 h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => set("website")(e.target.value)}
        />
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          loading={status === "submitting"}
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
          data-state={status}
        >
          {status === "submitting" ? "Sending…" : "Send Message"}
        </Button>
        <p className="max-w-xs text-[0.8rem] leading-relaxed text-ink-muted">
          We reply to enquiries from this address. We never share your details.
        </p>
      </div>
    </form>
  );
}