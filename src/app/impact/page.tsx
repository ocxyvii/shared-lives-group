import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import Section from "@/components/Section";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import Visual from "@/components/Visual";
import PageHero from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { site } from "@/data/site";
import { impactItems, impactAreas } from "@/data/impact";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "Read the verified impact of Shared Lives Group in rural Kenya, including peer education, health access and income-generating skills work.",
  alternates: { canonical: `${site.url}/impact` },
  openGraph: {
    type: "website",
    title: "Impact | Shared Lives Group",
    description:
      "Verified community outcomes from Shared Lives Group's work in health access, peer education and economic empowerment in rural Kenya.",
    url: `${site.url}/impact`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Impact | Shared Lives Group",
    description:
      "Verified community outcomes from Shared Lives Group's work in health access, peer education and economic empowerment in rural Kenya.",
  },
  robots: { index: true, follow: true },
};

function ImpactMetric({ figure, statement, tone = "default" }: { figure: string; statement: string; tone?: "default" | "alt" }) {
  return (
    <div className={`border-t border-line pt-7 ${tone === "alt" ? "md:pt-16" : ""}`}>
      <p className="text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
        {figure}
      </p>
      <p className="mt-3 text-[1.08rem] font-medium text-ink">{statement}</p>
    </div>
  );
}

function ImpactStory({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <article className="border-t border-line pt-7">
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">{eyebrow}</p>
      <h3 className="mt-4 text-[1.45rem] font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mt-3 text-[0.97rem] leading-relaxed text-ink-muted">{body}</p>
    </article>
  );
}

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Impact"
        title={
          <>
            The work is practical.{" "}
            <span className="text-ink-muted">The change is personal.</span>
          </>
        }
        intro="We report what we can verify. Every figure on this page has been confirmed by the organisation — where numbers are unconfirmed, we say so rather than invent them. Any future enhancement requires confirmation from Shared Lives Group."
        footnote="Verified figures only"
      />

      <Section aria-labelledby="impact-introduction-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel>Impact introduction</SectionLabel>
              <h2
                id="impact-introduction-heading"
                className="mt-6 text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              >
                The organisation measures progress by whether people can access services, build livelihoods and participate with dignity.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="text-[1.02rem] leading-relaxed text-ink-muted">
                What is included here is only what has been confirmed by the organisation. Where further evidence is not yet available, it is left out rather than guessed at.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="outcomes-heading">
        <Container>
          <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>Key outcomes</SectionLabel>
              <h2
                id="outcomes-heading"
                className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              >
                What the work has changed so far.
              </h2>
            </div>
          </div>

          <ul className="grid gap-y-12 md:grid-cols-2 md:gap-x-10 lg:gap-x-14">
            {impactItems.map((item, i) => (
              <li key={item.statement} className={i % 2 === 1 ? "md:pt-14" : ""}>
                <Reveal delay={i % 2 === 1 ? 120 : 0}>
                  <ImpactMetric figure={item.figure} statement={item.statement} tone={i % 2 === 1 ? "alt" : "default"} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="bg-muted" aria-labelledby="beyond-heading">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <Reveal>
                <Visual
                  src="/images/impact/community-support.png"
                  alt="Community support and impact in rural Kenya"
                  aspect="4 / 5"
                  variant="blue"
                  slot="Community support"
                  caption="Impact beyond the numbers"
                />
              </Reveal>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-10">
              <SectionLabel>Beyond numbers</SectionLabel>
              <h2
                id="beyond-heading"
                className="mt-6 text-[clamp(2.1rem,4.2vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              >
                Impact is not only a statistic.
              </h2>
              <p className="nar-col mt-6 text-[1.02rem] leading-relaxed text-ink-muted">
                The real measure is whether people can access care, understand their rights, build livelihoods and participate in their communities with dignity.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="area-detail-heading">
        <Container>
          <div className="mb-14 max-w-2xl">
            <SectionLabel>By area</SectionLabel>
            <h2
              id="area-detail-heading"
              className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
            >
              The change, area by area.
            </h2>
          </div>

          <ul className="space-y-2">
            {impactAreas.map((area, i) => (
              <li key={area.title}>
                <Reveal delay={i * 60}>
                  <div className="grid gap-6 border-t border-line py-9 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-3">
                      <p className="font-mono text-[0.82rem] tracking-[0.14em] text-trans-blue-deep">
                        0{i + 1}
                      </p>
                      <h3 className="mt-3 text-[1.5rem] font-semibold tracking-tight text-ink">
                        {area.title}
                      </h3>
                    </div>
                    <div className="lg:col-span-5">
                      <p className="text-[1rem] leading-relaxed text-ink">{area.summary}</p>
                    </div>
                    <div className="lg:col-span-4">
                      <ul className="space-y-2.5">
                        {area.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink-muted"
                          >
                            <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-trans-blue-deep" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section aria-labelledby="stories-available-heading">
        <Container>
          <div className="mb-12 max-w-2xl">
            <SectionLabel>Stories when available</SectionLabel>
            <h2
              id="stories-available-heading"
              className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
            >
              Real stories will be added when the organisation provides them.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <ImpactStory
              eyebrow="Story slot"
              title="Placeholder story"
              body="No case study, beneficiary quote or narrative has been supplied yet. When approved material is available, this section can become a feature with full editorial treatment."
            />
            <ImpactStory
              eyebrow="Story slot"
              title="Placeholder story"
              body="This section is intentionally left empty of invented detail so the page remains accurate and evidence-led."
            />
            <ImpactStory
              eyebrow="Story slot"
              title="Placeholder story"
              body="If real stories are later shared, they can be added without redesigning the structure."
            />
          </div>
        </Container>
      </Section>

      <Section className="bg-muted" aria-labelledby="future-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel>Future direction</SectionLabel>
              <h2
                id="future-heading"
                className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              >
                No future goals have been supplied yet.
              </h2>
              <p className="nar-col mt-6 text-[1.02rem] leading-relaxed text-ink">
                When the organisation confirms specific plans, targets or milestones, this section can be updated with verified direction and evidence.
              </p>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={120}>
                <Visual
                  src="/images/impact/future-direction.png"
                  alt="Community planning and future direction"
                  aspect="4 / 5"
                  variant="warm"
                  slot="Planning with the community"
                  caption="Future direction will be added when confirmed"
                />
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-ink">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="flex items-center gap-3 font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-line">
                <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-trans-blue" />
                Continue reading
              </p>
              <h2 className="mt-5 text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em] text-paper">
                Learn more about the work itself.
              </h2>
            </div>
            <div className="flex flex-wrap gap-4 md:shrink-0">
              <Link
                href="/what-we-do"
                className="group inline-flex items-center gap-2 rounded-md bg-paper px-6 py-3 text-[0.95rem] font-semibold text-ink transition-[transform,background-color] duration-200 hover:-translate-y-[1px] hover:bg-white"
              >
                What we do
                <span aria-hidden="true" className="text-trans-blue-deep transition-transform duration-200 group-hover:translate-x-[2px]">
                  →
                </span>
              </Link>
              <ButtonLink href="/about" variant="outline">
                About us
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}