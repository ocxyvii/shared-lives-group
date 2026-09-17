/**
 * Core site identity and configuration.
 *
 * NOTE: The production domain below is a placeholder. Replace it with the
 * verified production URL before launch. Only verified contact details should
 * be added here — none are populated until the organisation confirms them.
 */

export const site = {
  name: "Shared Lives Group",
  type: "Youth-led Community Based Organization (CBO)",
  descriptor: "Youth-led Community Based Organization (CBO)",
  location: "Rural Kenya",
  tagline: "Youth-led Community Based Organization (CBO) based in rural Kenya.",
  description:
    "Shared Lives Group is a youth-led Community Based Organization (CBO) in rural Kenya working with intersex, transgender and gender non-conforming communities, key populations and young people who are often left out. Our work focuses on health access, rights education, economic empowerment, advocacy and legal support.",
  // TODO(REPLACE): set the production domain before going live.
  url: "https://sharedlivesgroup.org",
  email: "" as string, // Placeholder: add verified contact email when confirmed.
  phone: "" as string, // Placeholder: add verified contact phone when confirmed.
  socials: [] as { label: string; href: string }[], // Placeholder: verified social links only.
  founded: "2023", // Placeholder: confirm founding year with the organisation.
} as const;

export const nav = [
  { label: "About Us", href: "/about" },
  { label: "What We Do", href: "/what-we-do" },
  { label: "Impact", href: "/impact" },
  { label: "The Team", href: "/team" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Legal / policy links for the footer.
 * `href: null` means the page does not exist yet, so the footer renders a
 * clearly-marked placeholder token instead of a broken link. When a real page
 * is published, add its path here and it becomes a working link automatically.
 */
export const legal: { label: string; token: string; href: string | null }[] = [
  { label: "Privacy policy", token: "[PRIVACY POLICY]", href: null },
  { label: "Accessibility statement", token: "[ACCESSIBILITY STATEMENT]", href: null },
];

export const heroEyebrow = "Youth-led • Community Based Organization (CBO) • Rural Kenya";

/**
 * Hero copy.
 *
 * `heroHeadline` is the editorial statement of the organisation's identity —
 * three words carried across three lines. `heroSupport` is the organisation's
 * own description, kept verbatim: it answers who, where, who-with and what.
 */
export const heroHeadline = ["Community.", "Dignity.", "Opportunity."];

export const heroSupport =
  "We are a youth-led Community Based Organization (CBO) based in rural Kenya, working with intersex, transgender and gender non-conforming communities and key populations who are often left out. Our work focuses on health access, economic empowerment, and standing up for people’s rights.";

export const focusAreas = [
  "Health access",
  "Rights education",
  "Economic empowerment",
  "Advocacy",
  "Legal support",
  "Psychosocial support",
] as const;