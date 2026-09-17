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
import { programs } from "@/data/programs";
import { craft } from "@/data/craft";

export const metadata: Metadata = {
  title: "What we do",
  description:
    "Shared Lives Group delivers peer-led health access, rights education, economic empowerment and advocacy support in rural Kenya.",
  alternates: { canonical: `${site.url}/what-we-do` },
  openGraph: {
    type: "website",
    title: "What we do | Shared Lives Group",
    description:
      "Explore Shared Lives Group's health access, rights education, economic empowerment and advocacy programmes in rural Kenya.",
    url: `${site.url}/what-we-do`,
  },
  twitter: {
    card: "summary_large_image",
    title: "What we do | Shared Lives Group",
    description:
      "Explore Shared Lives Group's health access, rights education, economic empowerment and advocacy programmes in rural Kenya.",
  },
  robots: { index: true, follow: true },
};

const outcomes: Record<string, string> = {
  "health-access":
    "A measurable increase in community members accessing care, after establishing supportive partnerships with local health facilities.",
  "economic-empowerment":
    "Dozens of members trained in income-generating skills, with products reaching local and tourist markets.",
  "advocacy-legal-support":
    "Over a dozen peer educators trained in rights education and psychosocial support.",
};

const programVisuals = {
  "health-access": {
    src: "/images/what-we-do/health-access.png",
    variant: "blue" as const,
    slot: "Health outreach",
    caption: "Connecting members to care",
  },
  "economic-empowerment": {
    src: "/images/what-we-do/economic-empowerment.png",
    variant: "warm" as const,
    slot: "Skills training",
    caption: "Crochet, tailoring and beadwork",
  },
  "advocacy-legal-support": {
    src: "/images/what-we-do/advocacy-legal-support.png",
    variant: "pink" as const,
    slot: "Rights education",
    caption: "Peer-led advocacy and support",
  },
};

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title={
          <>
            Three connected programmes, shaped by the community itself. 
            <span className="text-ink-muted">Not by distance.</span>
          </>
        }
        intro="Every programme exists to close a specific gap: in health, in income and in rights. The work is practical, community-rooted and delivered peer to peer."
        footnote="Health · Income · Rights"
      />

      <Section className="pb-0">
        <Container>
          <div className="grid gap-6 border-t border-line pt-8 sm:gap-8 lg:grid-cols-3">
            {programs.map((program) => (
              <Reveal key={program.slug}>
                <div className="h-full border-t border-line pt-5 first:border-t-0 sm:first:border-t sm:first:pt-5 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0 lg:first:border-l-0">
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">
                    {program.number}
                  </p>
                  <h2 className="mt-4 text-[1.5rem] font-semibold tracking-tight text-ink">
                    {program.title}
                  </h2>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-muted">
                    {program.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {programs.map((program, index) => {
        const visual = programVisuals[program.slug as keyof typeof programVisuals];
        const isEven = index % 2 === 0;

        return (
          <Section
            key={program.slug}
            id={program.slug}
            className={index === 1 ? "bg-muted" : undefined}
            aria-labelledby={`${program.slug}-heading`}
          >
            <Container>
              <div className="grid items-center gap-12 lg:grid-cols-12">
                <div className={isEven ? "lg:col-span-5" : "lg:col-span-5 lg:order-2"}>
                  <Reveal>
                    <Visual
                      src={visual.src}
                      alt={`${program.title} in rural Kenya`}
                      aspect="4 / 5"
                      variant={visual.variant}
                      slot={visual.slot}
                      caption={visual.caption}
                    />
                  </Reveal>
                </div>

                <div className={isEven ? "lg:col-span-7 lg:pl-8" : "lg:col-span-7 lg:order-1 lg:pr-8"}>
                  <SectionLabel>
                    {program.number} — {program.title}
                  </SectionLabel>
                  <h2
                    id={`${program.slug}-heading`}
                    className="mt-6 text-[clamp(2.1rem,4.2vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink"
                  >
                    {program.description}
                  </h2>

                  <div className="mt-8 grid gap-8 md:grid-cols-2">
                    <div>
                      <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">
                        Purpose
                      </p>
                      <p className="mt-3 text-[1.02rem] leading-relaxed text-ink">
                        {program.description}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">
                        Community relevance
                      </p>
                      <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-muted">
                        {program.benefits[0]}
                        {program.slug === "health-access" &&
                          " Many community members are left out of care or fear accessing it."}
                        {program.slug === "economic-empowerment" &&
                          " Income opens doors when practical skills are within reach."}
                        {program.slug === "advocacy-legal-support" &&
                          " Rights protection matters where stigma and discrimination still shape everyday life."}
                      </p>
                    </div>
                  </div>

                  <div className="mt-10 border-t border-line pt-6">
                    <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">
                      Description
                    </p>
                    <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-ink-muted">
                      {program.detail}
                    </p>
                  </div>

                  <div className="mt-10 grid gap-8 md:grid-cols-2">
                    <div>
                      <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">
                        Activities
                      </p>
                      <ul className="mt-4 space-y-3">
                        {program.activities.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-[0.96rem] leading-relaxed text-ink">
                            <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-trans-blue-deep" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">
                        Community relevance
                      </p>
                      <ul className="mt-4 space-y-3">
                        {program.benefits.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-[0.96rem] leading-relaxed text-ink-muted">
                            <span aria-hidden="true" className="mt-[0.6em] inline-block h-[6px] w-[6px] border border-trans-blue-deep" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-10 border-t border-line pt-6">
                    <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">
                      Verified outcomes
                    </p>
                    <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-ink">
                      {outcomes[program.slug] ?? "[ADDITIONAL PROGRAM INFORMATION]"}
                    </p>
                  </div>

                  <div className="mt-10 border border-dashed border-line bg-paper p-4">
                    <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">
                      Additional information
                    </p>
                    <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-muted">
                      [ADDITIONAL PROGRAM INFORMATION]
                    </p>
                  </div>

                  <div className="mt-10">
                    <ButtonLink href="/contact" variant="text">
                      Ask about {program.title}
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </Container>
          </Section>
        );
      })}

      <Section className="bg-ink" aria-labelledby="what-we-do-cta-heading">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="flex items-center gap-3 font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-line">
                <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-trans-blue" />
                Continue reading
              </p>
              <h2
                id="what-we-do-cta-heading"
                className="mt-5 text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em] text-paper"
              >
                Learn more about the people and priorities behind the work.
              </h2>
            </div>
            <div className="flex flex-wrap gap-4 md:shrink-0">
              <ButtonLink href="/impact" variant="outline">
                See the impact
              </ButtonLink>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-md bg-paper px-6 py-3 text-[0.95rem] font-semibold text-ink transition-[transform,background-color] duration-200 hover:-translate-y-[1px] hover:bg-white"
              >
                About us
                <span aria-hidden="true" className="text-trans-blue-deep transition-transform duration-200 group-hover:translate-x-[2px]">
                  →
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
