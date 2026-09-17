import type { Metadata } from "next";
import Container from "@/components/Container";
import Section from "@/components/Section";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import Visual from "@/components/Visual";
import PageHero from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { site } from "@/data/site";
import { teamMembers, teamPlaceholderNote } from "@/data/team";

export const metadata: Metadata = {
  title: "The team",
  description:
    "Meet the youth-led team behind Shared Lives Group and learn how peer educators, trainers and volunteers support communities in rural Kenya.",
  alternates: { canonical: `${site.url}/team` },
  openGraph: {
    type: "website",
    title: "The team | Shared Lives Group",
    description:
      "The youth-led team behind Shared Lives Group includes peer educators, trainers and volunteers from the communities it serves in rural Kenya.",
    url: `${site.url}/team`,
  },
  twitter: {
    card: "summary_large_image",
    title: "The team | Shared Lives Group",
    description:
      "The youth-led team behind Shared Lives Group includes peer educators, trainers and volunteers from the communities it serves in rural Kenya.",
  },
  robots: { index: true, follow: true },
};

const roles = [
  {
    title: "Peer educators",
    text: "Trained in rights education and psychosocial support, peer educators carry information and support directly into the community.",
  },
  {
    title: "Trainers",
    text: "Experienced members lead hands-on skills training in crochet, tailoring and beadwork — and coach learners to sellable quality.",
  },
  {
    title: "Volunteers & coordinators",
    text: "The day-to-day organising, outreach and advocacy is run by young people volunteering from within the community.",
  },
];

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="The team"
        title={
          <>
            Led by young people{" "}
            <span className="text-ink-muted">from the community.</span>
          </>
        }
        intro="Shared Lives Group is youth-led. The people running the work are from the communities it serves — which is exactly why the work lands."
        footnote="Youth-led · Community Based Organization (CBO) · Rural Kenya"
      />

      <Section aria-labelledby="who-leads-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel>Who leads the work</SectionLabel>
              <Reveal>
                <h2
                  id="who-leads-heading"
                  className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
                >
                  A small team doing careful work — peer educators, trainers,
                  volunteers and coordinators.
                </h2>
              </Reveal>
            </div>
            <div className="flex flex-col justify-end lg:col-span-5">
              <p className="nar-col text-[1.02rem] leading-relaxed text-ink">
                The team is deliberately small and deeply rooted. Because members come from the communities they serve, outreach is trusted, referrals are treated with care, and support does not stop at the classroom door.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-x-10">
            {roles.map((role, i) => (
              <div key={role.title} className="border-t border-line pt-7">
                <Reveal delay={i * 80}>
                  <p className="font-mono text-[0.74rem] uppercase tracking-[0.18em] text-trans-blue-deep">
                    0{i + 1}
                  </p>
                  <h3 className="mt-4 text-[1.3rem] font-semibold leading-snug tracking-tight text-ink">
                    {role.title}
                  </h3>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-muted">{role.text}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-muted" aria-labelledby="profiles-heading">
        <Container>
          <div className="mb-12 max-w-2xl">
            <SectionLabel>Profiles</SectionLabel>
            <h2
              id="profiles-heading"
              className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
            >
              Meet the people behind the work.
            </h2>
          </div>

          {teamMembers.length > 0 ? (
            <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {teamMembers.map((member) => (
                <TeamMemberCard key={member.name} member={member} />
              ))}
            </ul>
          ) : (
            <div className="grid items-center gap-10 border border-line bg-paper px-6 py-10 lg:grid-cols-12 lg:px-10">
              <div className="lg:col-span-7">
                <Visual
                  src="/images/team/team-placeholder.png"
                  alt="Team profiles coming soon"
                  aspect="16 / 9"
                  variant="warm"
                  slot="Team members — profiles coming soon"
                  caption="Profiles appear here once confirmed with consent"
                />
              </div>
              <div className="lg:col-span-5">
                <p className="font-mono text-[0.74rem] uppercase tracking-[0.18em] text-trans-blue-deep">
                  In preparation
                </p>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-ink">{teamPlaceholderNote}</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-muted">
                  Photographs of any identifiable person will only be published with that person&apos;s consent.
                </p>
              </div>
            </div>
          )}
        </Container>
      </Section>

      <Section className="bg-ink">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="flex items-center gap-3 font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-line">
                <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-trans-blue" />
                Interested in the work?
              </p>
              <h2 className="mt-5 text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em] text-paper">
                Find out how to connect or get involved.
              </h2>
            </div>
            <div className="md:shrink-0">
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