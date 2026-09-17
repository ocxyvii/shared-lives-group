/**
 * Verified impact statements. Only what the organisation has confirmed is
 * used here.
 *
 * `figure` is deliberately expressed in words ("Over a dozen", "Dozens"), not
 * precise numbers. `statement` is the associated, verifiable claim. Causal
 * language is avoided — "following" states sequence, not cause.
 */
export interface ImpactItem {
  figure: string;
  statement: string;
}

export const impactItems: ImpactItem[] = [
  {
    figure: "A wider peer network",
    statement: "Peer educators trained on rights education and psychosocial support.",
  },
  {
    figure: "A growing number",
    statement: "Community members connected to health services through outreach campaigns.",
  },
  {
    figure: "A measurable increase",
    statement: "In community members accessing care following supportive partnerships with local health facilities.",
  },
  {
    figure: "Practical skills in motion",
    statement: "Community members trained in income-generating skills.",
  },
];

export const impactAreas = [
  {
    title: "Health access",
    summary:
      "Outreach campaigns and strong, supportive partnerships with local health facilities are getting more community members into care.",
    points: [
      "Referral pathways to friendly and confidential services",
      "Outreach that meets people where they are",
      "Supportive relationships with local facilities",
    ],
  },
  {
    title: "Economic empowerment",
    summary:
      "Members are learning practical income-generating skills — crochet, tailoring and beadwork — and selling their work at local and tourist markets.",
    points: [
      "Hands-on training and peer coaching",
      "Products sold at local and tourist markets",
      "Income that supports independence and dignity",
    ],
  },
  {
    title: "Rights & advocacy",
    summary:
      "Peer educators trained in rights education and psychosocial support are strengthening awareness and standing with community members.",
    points: [
      "Rights education delivered by peers",
      "Campaigns against discrimination",
      "Referrals for legal aid and psychosocial support",
    ],
  },
];