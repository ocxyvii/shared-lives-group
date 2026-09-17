import Container from "./Container";
import SectionLabel from "./SectionLabel";

/** Shared interior-page header: eyebrow, title, intro. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  footnote,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  footnote?: string;
}) {
  return (
    <section className="border-b border-line">
      <Container className="grid gap-6 py-10 sm:gap-8 sm:py-12 lg:grid-cols-12 lg:items-end lg:py-20">
        <div className="lg:col-span-8">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h1 className="mt-6 max-w-[12ch] text-[clamp(2.3rem,8vw,5.5rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-ink sm:max-w-none">
            {title}
          </h1>
        </div>
        {(intro || footnote) && (
          <div className="lg:col-span-4 lg:pl-4">
            {intro && <p className="max-w-xl text-[0.98rem] leading-relaxed text-ink sm:text-[1.02rem]">{intro}</p>}
            {footnote && (
              <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted sm:text-[0.72rem]">
                {footnote}
              </p>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}