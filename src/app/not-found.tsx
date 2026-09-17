import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="section-pad" aria-labelledby="not-found-heading">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[0.74rem] uppercase tracking-[0.22em] text-trans-blue-deep">
            404
          </p>

          <h1
            id="not-found-heading"
            className="mt-6 text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink"
          >
            This page seems to have
            <span className="mt-2 block">taken a different path.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-[1.02rem] leading-relaxed text-ink-muted">
            The page you were looking for may have moved, been removed, or never existed.
          </p>

          <div className="mt-9 flex justify-center">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3 text-[0.95rem] font-medium text-paper transition-[transform,background-color,color,box-shadow] duration-200 ease-soft hover:-translate-y-px hover:bg-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-offset-2 active:translate-y-px"
            >
              Back to Shared Lives Group
              <span aria-hidden="true" className="text-trans-blue transition-transform duration-200 group-hover:translate-x-[2px]">
                →
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}