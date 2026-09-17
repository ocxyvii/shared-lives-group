export interface Program {
  number: string;
  title: string;
  description: string;
  detail: string;
  activities: string[];
  benefits: string[];
  slug: string;
}

export const programs: Program[] = [
  {
    number: "01",
    title: "Health Access",
    description: "Connecting community members to health services and support.",
    detail:
      "Many community members are left out of public health services or fear accessing them. We bridge that gap through outreach, referrals and supportive partnerships with local health facilities.",
    activities: [
      "Community outreach campaigns linking members to services",
      "Referrals to friendly, confidential health providers",
      "Working with local facilities to make services more welcoming",
      "Peer support that accompanies people through healthcare",
    ],
    benefits: [
      "Community members who are often left out of care",
      "Young people and key populations in rural areas",
      "People who need confidential, non-judgemental services",
    ],
    slug: "health-access",
  },
  {
    number: "02",
    title: "Economic Empowerment",
    description:
      "Skills training in crochet, tailoring, and beadwork, with products sold at local and tourist markets.",
    detail:
      "Income opens doors. We train members in practical skills — crochet, tailoring and beadwork — so that skills become products, products become income, and income creates possibility.",
    activities: [
      "Hands-on skills training in crochet, tailoring and beadwork",
      "Structured practice and peer coaching for learners",
      "Product finishing, pricing and quality support",
      "Links to local and tourist markets for selling work",
    ],
    benefits: [
      "Members building a sustainable income",
      "Youth gaining skills that translate into livelihoods",
      "Households with new economic opportunities",
    ],
    slug: "economic-empowerment",
  },
  {
    number: "03",
    title: "Advocacy & Legal Support",
    description:
      "Campaigns against discrimination, referrals for legal aid, and engagement with local government.",
    detail:
      "Dignity is protected when rights are understood and upheld. We educate people about their rights, campaign against discrimination and engage with local government and duty bearers.",
    activities: [
      "Rights education and peer educator training",
      "Campaigns against discrimination and stigma",
      "Referrals for confidential legal aid",
      "Engagement with local government and duty bearers",
      "Psychosocial and community support alongside the work",
    ],
    benefits: [
      "Community members facing discrimination",
      "People who need legal information and aid",
      "Community-based organisations and duty bearers",
    ],
    slug: "advocacy-legal-support",
  },
];