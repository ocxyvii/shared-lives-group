import Link from "next/link";
import Container from "./Container";
import Placeholder from "./Placeholder";
import { nav, site, legal } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  const contactRows: { label: string; token: string; value: string; href: string | null }[] = [
    {
      label: "Email",
      token: "[EMAIL]",
      value: site.email,
      href: site.email ? `mailto:${site.email}` : null,
    },
    {
      label: "Phone",
      token: "[PHONE]",
      value: site.phone,
      href: site.phone ? `tel:${site.phone.replace(/\s+/g, "")}` : null,
    },
    { label: "Location", token: "[LOCATION]", value: "", href: null },
  ];

  return (
    <footer className="border-t border-border bg-surface-muted">
      <Container className="pt-14 pb-8 sm:pt-16 sm:pb-10 lg:pt-20">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <p className="text-[clamp(1.5rem,4vw,2.1rem)] font-semibold leading-tight tracking-[-0.03em] text-foreground">
              {site.name}
            </p>
            <p className="mt-4 max-w-sm text-[0.96rem] leading-relaxed text-foreground-muted sm:text-body-lg">
              {site.tagline}
            </p>
          </div>

          {/* Navigation */}
          <nav className="lg:col-span-3" aria-label="Footer">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-foreground-muted">
              Explore
            </p>
            <ul className="mt-5 space-y-2 sm:space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-fade inline-flex min-h-11 items-center text-body-sm font-medium text-foreground-muted hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-foreground-muted">
              Get in touch
            </p>
            <dl className="mt-5 space-y-5 sm:space-y-6">
              {contactRows.map((row) => (
                <div key={row.label}>
                  <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-foreground-muted/70">
                    {row.label}
                  </dt>
                  <dd className="mt-1.5 text-body-sm">
                    {row.href ? (
                      <a
                        href={row.href}
                        className="link-fade inline-flex min-h-11 items-center font-medium text-foreground underline decoration-accent underline-offset-4 hover:decoration-accent-hover"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <Placeholder>{row.token}</Placeholder>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            {site.socials.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {site.socials.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="link-fade inline-flex min-h-11 items-center text-body-sm font-medium text-foreground-muted hover:text-foreground"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-5 border-t border-border pt-7 sm:mt-16 sm:flex-row sm:items-center sm:justify-between lg:mt-20">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-foreground-muted">
            © {year} {site.name}
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {legal.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <Link
                    href={item.href}
                    className="link-fade inline-flex min-h-11 items-center text-body-sm font-medium text-foreground-muted hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <Placeholder>{item.token}</Placeholder>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}