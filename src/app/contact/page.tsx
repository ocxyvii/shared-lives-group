import type { Metadata } from "next";
import Container from "@/components/Container";
import Section from "@/components/Section";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import Visual from "@/components/Visual";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Shared Lives Group to learn more about the work, explore a partnership, or reach the team in rural Kenya.",
  alternates: { canonical: `${site.url}/contact` },
  openGraph: {
    type: "website",
    title: "Contact Shared Lives Group",
    description:
      "Reach out to Shared Lives Group to learn more about the work, explore a partnership, or contact the team in rural Kenya.",
    url: `${site.url}/contact`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Shared Lives Group",
    description:
      "Reach out to Shared Lives Group to learn more about the work, explore a partnership, or contact the team in rural Kenya.",
  },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s <span className="text-ink-muted">connect.</span>
          </>
        }
        intro="Whether you want to learn more about our work, explore a partnership, or reach the team, we would be glad to hear from you."
        footnote="We reply as soon as we can"
      />

      <Section aria-labelledby="contact-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <SectionLabel>The fastest way</SectionLabel>
              <h2 id="contact-heading" className="mt-6 text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">
                Send the team a message.
              </h2>
              <div className="mt-8">
                <Reveal>
                  <ContactForm />
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-2">
              <div className="space-y-8 sm:space-y-10">
                <Reveal delay={80}>
                  <div className="rounded-sm border border-line bg-surface p-4 sm:p-5">
                    <h3 className="font-mono text-[0.74rem] uppercase tracking-[0.18em] text-ink-muted">
                      About your message
                    </h3>
                    <p className="mt-4 text-[0.96rem] leading-relaxed text-ink">
                      We&apos;re a small youth-led organisation and read every
                      message ourselves. Please allow a few days for a reply.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={120}>
                  <div className="rounded-sm border border-line bg-surface p-4 sm:p-5">
                    <h3 className="font-mono text-[0.74rem] uppercase tracking-[0.18em] text-trans-blue-deep">
                      Privacy note
                    </h3>
                    <p className="mt-4 text-[0.96rem] leading-relaxed text-ink-muted">
                      Please do not send sensitive personal or health information
                      through this form. This form is for general enquiries only.
                      Where members need support, the team will explain the
                      confidential pathways in person or over a secure call.
                    </p>
                    <p className="mt-4 text-[0.96rem] leading-relaxed text-ink-muted">
                      We use the details you provide only to reply to your
                      message, and we never share them.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={160}>
                  <div className="rounded-sm border border-line bg-surface p-4 sm:p-5">
                    <h3 className="font-mono text-[0.74rem] uppercase tracking-[0.18em] text-ink-muted">
                      Based in rural Kenya
                    </h3>
                    <p className="mt-4 text-[0.96rem] leading-relaxed text-ink">
                      The organisation is rooted in rural Kenya and works with
                      community members across the region. Outreach, training and
                      meetings happen where the community is.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={200}>
                  <div className="rounded-sm border border-line bg-surface p-2.5 sm:p-3">
                    <Visual
                      src="/images/contact/community-meeting.png"
                      alt="Community meeting in rural Kenya"
                      aspect="4 / 3"
                      variant="warm"
                      slot="Community meeting"
                      caption="The work happens in community"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}