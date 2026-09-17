import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import Section from "@/components/Section";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import Visual from "@/components/Visual";
import { ButtonLink } from "@/components/Button";
import { nav, site, heroEyebrow, heroHeadline, heroSupport, focusAreas } from "@/data/site";
import { programs } from "@/data/programs";
import { impactItems } from "@/data/impact";
import { craft } from "@/data/craft";

export const metadata: Metadata = {
  title: "Youth-led community organisation in rural Kenya",
  description:
    "Shared Lives Group is a youth-led community organisation in rural Kenya supporting intersex, transgender and gender non-conforming communities, key populations and young people with health access, rights education and economic empowerment.",
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    title: "Shared Lives Group | Youth-led community organisation in rural Kenya",
    description:
      "A youth-led community organisation in rural Kenya focused on health access, rights education, economic empowerment and advocacy for communities that are often left out.",
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "Shared Lives Group | Youth-led community organisation in rural Kenya",
    description:
      "A youth-led community organisation in rural Kenya focused on health access, rights education, economic empowerment and advocacy for communities that are often left out.",
  },
  robots: { index: true, follow: true },
};

export default function HomePage() {
  return (
    <>
      {/* ─────────────────────────────── HERO ─────────────────────────────── */}
      <section className="relative">
        <Container className="pt-10 sm:pt-12 lg:pt-16">
          <div className="grid grid-cols-1 gap-y-9 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-6">
            {/* Eyebrow — who we are */}
            <div className="flex items-center gap-5 lg:col-span-7 lg:col-start-1 lg:row-start-1">
              <p className="text-eyebrow text-foreground-muted">{heroEyebrow}</p>
              <span aria-hidden="true" className="hidden h-px flex-1 bg-border sm:block" />
            </div>

            {/* Headline — the organisation, in three words */}
            <h1 className="text-[clamp(2.6rem,6.5vw,6rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-foreground lg:col-span-7 lg:col-start-1 lg:row-start-2">
              {heroHeadline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            {/* Image — a wide band on mobile, a portrait column on desktop */}
            <div className="lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1 lg:self-start lg:pt-4">
              <Visual
                src="/images/home/hero-community.png"
                alt="Community outreach in rural Kenya"
                aspectClass="aspect-[3/2] sm:aspect-[16/9] lg:aspect-[4/5]"
                variant="blue"
                slot="Community outreach"
                caption="Shared Lives Group in the community"
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            {/* Supporting text — the organisation's own description */}
            <p className="container-reading text-body-lg text-foreground lg:col-span-7 lg:col-start-1 lg:row-start-3 lg:mt-2">
              {heroSupport}
            </p>

            {/* Actions */}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-4 lg:col-span-7 lg:col-start-1 lg:row-start-4 lg:mt-4">
              <ButtonLink href="/what-we-do" className="w-full sm:w-auto">
                Our Work
              </ButtonLink>
              <ButtonLink href="/about" variant="secondary" className="w-full sm:w-auto">
                Who We Are
              </ButtonLink>
            </div>
          </div>
        </Container>

        <Container>
          <ul className="mt-14 grid gap-x-10 gap-y-3 border-t border-border py-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {focusAreas.map((area) => (
              <li key={area} className="flex items-center gap-2.5 text-eyebrow tracking-[0.16em] text-foreground-muted">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                {area}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ─────────────────────────── WHO WE ARE ─────────────────────────── */}
      <Section aria-labelledby="who-we-are-heading">
        <Container>
          <div className="flex items-center gap-5">
            <SectionLabel>Who we are</SectionLabel>
            <span aria-hidden="true" className="hidden h-px flex-1 bg-border sm:block" />
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-12 lg:mt-20 lg:grid-cols-12">
            <h2
              id="who-we-are-heading"
              className="text-h2 text-balance text-foreground lg:col-span-6"
            >
              We are a community based organisation founded and led by young
              people from the communities we serve.
            </h2>
            <p className="text-body-lg text-foreground-muted lg:col-span-4 lg:col-start-9 lg:pt-3">
              Our work covers health and rights education, legal support, and
              economic empowerment programs, alongside advocacy at the local and
              national level.
            </p>
          </div>

          <div aria-hidden="true" className="mt-20 flex justify-center lg:mt-28">
            <span className="h-16 w-px bg-border lg:h-24" />
          </div>
        </Container>
      </Section>

      {/* ───────────────────── VISUAL STORYTELLING ───────────────────── */}
      <section className="mb-20 lg:mb-28">
        <Visual
          src="/images/home/community-activity.png"
          alt="Community activity and outreach"
          aspectClass="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]"
          variant="pink"
          slot="Community activity"
          sizes="100vw"
          objectPosition="center 35%"
          fit="contain"
        />
      </section>

      {/* ─────────────────────────── WHAT WE DO ─────────────────────────── */}
      <Section aria-labelledby="what-we-do-heading" className="pt-0">
        <Container>
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>What we do</SectionLabel>
              <h2 id="what-we-do-heading" className="text-h2 mt-6 text-foreground">
                Three connected areas of work.
              </h2>
            </div>
            <Link
              href="/what-we-do"
              className="group hidden shrink-0 items-center gap-1.5 text-body-sm font-medium text-foreground sm:inline-flex"
            >
              See the full detail
              <span aria-hidden="true" className="text-accent transition-transform duration-200 group-hover:translate-x-[2px]">
                →
              </span>
            </Link>
          </div>

          <ul className="border-b border-border">
            {programs.map((program) => (
              <li key={program.slug}>
                <Link
                  href={`/what-we-do#${program.slug}`}
                  className="group block border-t border-border py-8 transition-colors duration-200 hover:bg-surface focus-visible:bg-surface active:bg-surface sm:grid sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-4 sm:py-10 lg:px-6"
                >
                  <div className="flex items-center justify-between gap-4 sm:contents">
                    <span className="font-mono text-[0.85rem] tracking-[0.12em] text-foreground-muted transition-colors duration-200 group-hover:text-accent group-focus-visible:text-accent sm:col-span-1 sm:col-start-1">
                      {program.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-accent transition-transform duration-200 ease-soft group-hover:translate-x-1 group-focus-visible:translate-x-1 sm:col-span-1 sm:col-start-12 sm:row-start-1 sm:justify-self-end"
                    >
                      →
                    </span>
                  </div>
                  <h3 className="mt-4 text-h3 text-foreground transition-transform duration-200 ease-soft group-hover:translate-x-1 group-focus-visible:translate-x-1 sm:col-span-4 sm:col-start-2 sm:row-start-1 sm:mt-0">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-body-sm text-foreground-muted transition-colors duration-200 group-hover:text-foreground-soft group-focus-visible:text-foreground-soft sm:col-span-6 sm:col-start-6 sm:row-start-1 sm:mt-0">
                    {program.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* ─────────────────── ECONOMIC EMPOWERMENT STORY ─────────────────── */}
      <Section className="bg-surface-muted" aria-labelledby="economic-story-heading">
        <Container>
          <div className="grid gap-x-10 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel>{craft.kicker}</SectionLabel>
              <h2
                id="economic-story-heading"
                className="mt-6 text-[clamp(2.6rem,5.5vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-foreground"
              >
                {craft.headline}
              </h2>
              <p className="container-reading mt-8 text-body-lg text-foreground-soft">
                {craft.copy}
              </p>

              <dl className="mt-14 grid gap-x-10 gap-y-9 border-t border-border pt-9 sm:grid-cols-2">
                <div>
                  <dt className="text-eyebrow text-foreground-muted">Skills training in</dt>
                  <dd className="mt-4">
                    <ul className="space-y-2">
                      {craft.training.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-body font-medium text-foreground">
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="text-eyebrow text-foreground-muted">Products sold at</dt>
                  <dd className="mt-4">
                    <ul className="space-y-2">
                      {craft.markets.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-body font-medium text-foreground">
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5 lg:pt-14">
              <Reveal delay={100}>
                <Visual
                  src="/images/home/economic-empowerment.png"
                  alt="Craft process with crochet, tailoring and beadwork"
                  aspectClass="aspect-[3/2] sm:aspect-[16/10] lg:aspect-[4/5]"
                  variant="warm"
                  slot="Craft process — crochet, tailoring and beadwork"
                  objectPosition="center 45%"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ──────────────────────── HUMAN MOMENT ──────────────────────── */}
      <Section className="section-pad pb-0" aria-label="Community photography">
        <Visual
          src="/images/home/community-gathering.png"
          alt="Community gathering in rural Kenya"
          aspect="16 / 7"
          variant="pink"
          slot="Community gathering — rural Kenya"
          caption="Our work happens in community"
          fit="contain"
        />
      </Section>
      <Section aria-labelledby="human-moment-heading">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h2
                id="human-moment-heading"
                className="text-balance text-[clamp(1.7rem,3.4vw,2.9rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground"
              >
                Change begins when people have access to support, opportunity
                and a voice.
              </h2>
              <p className="mt-5 text-eyebrow text-foreground-muted">
                Shared Lives Group
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ───────────────────────────── IMPACT ───────────────────────────── */}
      <Section aria-labelledby="impact-heading">
        <Container>
          <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-12">
            <div className="lg:col-span-4">
              <SectionLabel>Impact</SectionLabel>
              <h2 id="impact-heading" className="text-h2 mt-6 text-foreground">
                The work is practical. The change is personal.
              </h2>
              <p className="container-reading mt-8 text-body text-foreground-muted">
                We report only what we can verify — every figure here is
                confirmed by the organisation and nothing is inflated.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="border-b border-border">
                {impactItems.map((item) => (
                  <li
                    key={item.statement}
                    className="grid gap-3 border-t border-border py-9 sm:grid-cols-12 sm:items-baseline sm:gap-6 lg:py-11"
                  >
                    <p className="text-[clamp(1.8rem,3.2vw,2.7rem)] font-semibold leading-[1.05] tracking-[-0.028em] text-foreground sm:col-span-5">
                      {item.figure}
                    </p>
                    <p className="text-body text-foreground-soft sm:col-span-7">
                      {item.statement}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Link
                  href="/impact"
                  className="group inline-flex items-center gap-1.5 text-body-sm font-semibold text-foreground"
                >
                  Read the full impact story
                  <span aria-hidden="true" className="text-accent transition-transform duration-200 group-hover:translate-x-[2px]">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ────────────────────────── BEYOND NUMBERS ────────────────────────── */}
      {/* Impact is not only statistics. The core statement is proposed copy,
          presented as the organisation's own framing — never as a quotation
          and never as a beneficiary testimonial. If real stories are supplied
          later this section can become a story feature. */}
      <Section className="bg-surface-muted" aria-labelledby="beyond-numbers-heading">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <Reveal>
                <Visual
                  src="/images/home/beyond-numbers.png"
                  alt="Peer work in the community"
                  aspect="4 / 5"
                  variant="blue"
                  slot="Peer work in the community"
                  fit="contain"
                />
              </Reveal>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-10">
              <SectionLabel>Beyond numbers</SectionLabel>
              <p className="mt-6 text-body-lg font-medium text-foreground">
                Statistics show who we reach. They cannot show what changes for
                a person.
              </p>
              <h2
                id="beyond-numbers-heading"
                className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground"
              >
                The work is about whether people can access care, understand
                their rights, build livelihoods and participate in their
                communities with dignity.
              </h2>
              <p className="mt-6 text-body text-foreground-muted">
                Reach can be counted. Dignity cannot — yet dignity is the
                outcome we answer to.
              </p>
              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
                <ButtonLink href="/impact" variant="secondary">
                  See our impact
                </ButtonLink>
                <ButtonLink href="/about">Our story</ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ─────────────────────────── THE TEAM ─────────────────────────── */}
      <Section aria-labelledby="team-heading" className="bg-surface-muted">
        <Container>
          <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <SectionLabel>The team</SectionLabel>
              <h2 id="team-heading" className="text-h2 mt-6 text-foreground">
                Community-rooted leadership and support.
              </h2>
            </div>
            <Link
              href="/team"
              className="group inline-flex items-center gap-1.5 text-body-sm font-semibold text-foreground"
            >
              Meet the Team
              <span aria-hidden="true" className="text-accent transition-transform duration-200 group-hover:translate-x-[2px]">
                →
              </span>
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {[
              {
                tone: "bg-surface",
                className: "lg:col-span-5",
                role: "Leadership",
                name: "Name to be confirmed",
                copy:
                  "Short biography to be confirmed once the organisation shares approved member profiles.",
              },
              {
                tone: "bg-surface-muted",
                className: "lg:col-span-4",
                role: "Program support",
                name: "Name to be confirmed",
                copy:
                  "Community-facing role details will be added when verified member profiles are approved.",
              },
              {
                tone: "bg-surface",
                className: "lg:col-span-3",
                role: "Operations",
                name: "Name to be confirmed",
                copy:
                  "A concise profile will be published once the organisation confirms the role and background.",
              },
            ].map((member, index) => (
              <article
                key={`${member.role}-${index}`}
                className={`${member.tone} border border-border p-4 sm:p-5 ${member.className}`}
              >
                <div className="flex aspect-[4/5] items-center justify-center border border-border bg-[rgba(255,255,255,0.35)] text-center text-[0.72rem] font-medium uppercase tracking-[0.18em] text-foreground-muted">
                  Photo
                </div>
                <div className="mt-5">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-accent">
                    {member.role}
                  </p>
                  <h3 className="mt-3 text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] text-foreground">
                    {member.name}
                  </h3>
                  <p className="mt-3 text-body-sm leading-relaxed text-foreground-muted">
                    {member.copy}
                  </p>
                  <div className="mt-5 border-t border-border pt-4">
                    <Link
                      href="/team"
                      className="group inline-flex items-center gap-1.5 text-body-sm font-medium text-foreground"
                    >
                      Profile coming soon
                      <span aria-hidden="true" className="text-accent transition-transform duration-200 group-hover:translate-x-[2px]">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* ────────────────────────── CALL TO ACTION ────────────────────────── */}
      <Section className="bg-foreground pt-0" aria-labelledby="cta-heading">
        <Container>
          <div className="border-t border-border/30 pt-14 lg:pt-16">
            <div className="mx-auto max-w-3xl text-left lg:text-center">
              <p className="flex items-center gap-3 text-eyebrow text-background/60 lg:justify-center">
                <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-brand-blue" />
                {nav[4].label}
              </p>
              <h2
                id="cta-heading"
                className="mt-6 text-balance text-[clamp(2.2rem,4vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-background"
              >
                Let&apos;s connect.
              </h2>
              <p className="mt-5 text-body-lg text-background/75">
                Whether you want to learn more about our work, explore a
                partnership, or reach the team, we&apos;d be glad to hear from you.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 lg:justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 bg-background px-6 py-3 text-body-sm font-semibold text-foreground transition-[transform,background-color] duration-200 hover:-translate-y-[1px] hover:bg-surface"
                >
                  Contact Us
                  <span aria-hidden="true" className="text-accent transition-transform duration-200 group-hover:translate-x-[2px]">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
