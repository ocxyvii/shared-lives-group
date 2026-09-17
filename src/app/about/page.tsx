import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import Section from "@/components/Section";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import Visual from "@/components/Visual";
import PageHero from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { site, nav } from "@/data/site";
import { values } from "@/data/values";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Learn about Shared Lives Group, a youth-led Community Based Organization (CBO) supporting communities in rural Kenya with peer-led health, rights and economic empowerment work.",
  alternates: { canonical: `${site.url}/about` },
  openGraph: {
    type: "website",
    title: "About Shared Lives Group | Youth-led community organisation",
    description:
      "A youth-led community organisation rooted in rural Kenya, working with intersex, transgender and gender non-conforming communities, key populations and young people.",
    url: `${site.url}/about`,
  },
  twitter: {
    card: "summary_large_image",
    title: "About Shared Lives Group | Youth-led community organisation",
    description:
      "A youth-led community organisation rooted in rural Kenya, working with intersex, transgender and gender non-conforming communities, key populations and young people.",
  },
  robots: { index: true, follow: true },
};

const communities = [
  {
    title: "Intersex, transgender & gender non-conforming communities",
    text: "People whose identities are often invisible in public services and who are frequently left out of healthcare, education and income opportunities.",
  },
  {
    title: "Key populations",
    text: "Communities who bear a disproportionate weight of stigma and poor health access — and who respond well when services are peer-led and non-judgemental.",
  },
  {
    title: "Young people within these communities",
    text: "Youth face particular gaps in access to care, information and work. We build skills and support that carry young people into independent, dignified lives.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            A youth-led Community Based Organization (CBO) rooted in the communities it was{" "}
            <span className="text-ink-muted">born from.</span>
          </>
        }
        intro="Shared Lives Group is a Community Based Organization (CBO) founded and led by young people from the communities we serve."
        footnote="Community Based Organization (CBO) · Rural Kenya"
      />

      {/* Introduction */}
      <Section aria-labelledby="intro-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel>Who we are</SectionLabel>
              <Reveal>
                <h2
                  id="intro-heading"
                  className="mt-6 text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
                >
                  We exist so that people who are often left out can live fully
                  and participate in their communities.
                </h2>
              </Reveal>
            </div>
            <div className="flex flex-col justify-end lg:col-span-5">
              <div className="space-y-5">
                <p className="nar-col text-[1.02rem] leading-relaxed text-ink">
                  Young people from intersex, transgender and gender
                  non-conforming communities, key populations and young people in rural
                  Kenya came together to build support that did not exist —
                  support that is peer-led, confidential and grounded in the
                  realities of rural life.
                </p>
                <p className="nar-col text-[1.02rem] leading-relaxed text-ink-muted">
                  The organization is youth-led because the people who best
                  understand a community&apos;s needs are the people within it.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Our story */}
      <Section className="bg-muted" aria-labelledby="story-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <Visual
                  src="/images/about/community-story.png"
                  alt="Community members together in rural Kenya"
                  aspect="4 / 5"
                  variant="warm"
                  slot="Community members together"
                  caption="Built by and for community members"
                />
              </Reveal>
            </div>
            <div className="lg:col-span-7 lg:pl-8">
              <SectionLabel>Our story</SectionLabel>
              <h2
                id="story-heading"
                className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              >
                Started by young people who saw a gap — and filled it.
              </h2>
              <div className="mt-7 max-w-2xl space-y-5">
                <p className="text-[1.02rem] leading-relaxed text-ink">
                  Public services in many rural areas were not designed with
                  intersex, transgender and gender non-conforming people and key
                  populations in mind. Fear, stigma and misinformation kept
                  community members away from care, information and income.
                </p>
                <p className="text-[1.02rem] leading-relaxed text-ink">
                  Rather than wait for someone else to build a response, young
                  people from the community did — health outreach, rights
                  education, income-generating skills and advocacy, delivered
                  peer to peer.
                </p>
                <p className="font-mono text-[0.74rem] uppercase tracking-[0.18em] text-ink-muted">
                  Founding date requires confirmation from Shared Lives Group.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Our communities */}
      <Section aria-labelledby="communities-heading">
        <Container>
          <div className="mb-14 max-w-2xl">
            <SectionLabel>Our communities</SectionLabel>
            <h2
              id="communities-heading"
              className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
            >
              The people at the centre of the work.
            </h2>
          </div>
          <ul className="grid gap-10 lg:grid-cols-3 lg:gap-x-10">
            {communities.map((c, i) => (
              <li key={c.title} className="border-t border-line pt-7">
                <Reveal delay={i * 80}>
                  <p className="font-mono text-[0.74rem] uppercase tracking-[0.18em] text-trans-blue-deep">
                    0{i + 1}
                  </p>
                  <h3 className="mt-4 text-[1.3rem] font-semibold leading-snug tracking-tight text-ink">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-muted">{c.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Our approach */}
      <Section className="bg-muted" aria-labelledby="approach-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel>Our approach</SectionLabel>
              <h2
                id="approach-heading"
                className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              >
                Peer-led, practical and rooted in rural community life.
              </h2>
              <div className="mt-8 space-y-4">
                {[
                  {
                    t: "Peer-led",
                    d: "Services and education are delivered by people who share the community's context, so nothing gets lost in translation.",
                  },
                  {
                    t: "Practical",
                    d: "Outreach, referrals, skills training and income activity — support that changes daily life, not just awareness.",
                  },
                  {
                    t: "Confidential",
                    d: "We handle information with care and never expose people's identities, health or personal circumstances without consent.",
                  },
                  {
                    t: "Connected",
                    d: "We work with local health facilities, duty bearers and partners so access lasts beyond any single campaign.",
                  },
                ].map((item, i) => (
                  <Reveal key={item.t} delay={i * 60}>
                    <div className="grid gap-1 border-t border-line py-5 sm:grid-cols-12 sm:gap-6">
                      <h3 className="text-[1.05rem] font-semibold text-ink sm:col-span-3">{item.t}</h3>
                      <p className="text-[0.97rem] leading-relaxed text-ink-muted sm:col-span-9">{item.d}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <Reveal delay={120}>
                <Visual
                  src="/images/about/training-outreach.png"
                  alt="Peer-led training and outreach in the community"
                  aspect="4 / 5"
                  variant="blue"
                  slot="Training and outreach"
                  caption="Peer-led delivery in rural settings"
                />
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Our values */}
      <Section aria-labelledby="values-heading">
        <Container>
          <div className="mb-14 max-w-2xl">
            <SectionLabel>What shapes the work</SectionLabel>
            <h2
              id="values-heading"
              className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
            >
              Values we work by.
            </h2>
            <p className="mt-5 text-[1rem] leading-relaxed text-ink-muted">
              Drawn from how the organisation works: with dignity, access,
              inclusion and community leadership at the centre.
            </p>
          </div>
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {values.map((v, i) => (
              <li key={v.title} className={i % 2 === 1 ? "sm:pt-12" : ""}>
                <Reveal delay={i % 2 === 1 ? 120 : 0}>
                  <div className="border-t border-line pt-7">
                    <p className="font-mono text-[0.74rem] uppercase tracking-[0.18em] text-trans-blue-deep">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-4 text-[1.5rem] font-semibold tracking-tight text-ink">{v.title}</h3>
                    <p className="mt-3 max-w-md text-[0.97rem] leading-relaxed text-ink-muted">{v.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="bg-ink">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="flex items-center gap-3 font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-line">
                <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-trans-blue" />
                Keep exploring
              </p>
              <h2 className="mt-5 text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em] text-paper">
                See the work behind the story.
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
              <ButtonLink href="/contact" variant="outline">
                Contact the team
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}