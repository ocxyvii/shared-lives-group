/**
 * Team data.
 *
 * Only verified data should be added here. If a profile is unavailable,
 * leave it out rather than inventing details. When a photo is not supplied,
 * the page falls back to an elegant placeholder while preserving the layout.
 */
export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  photo?: string | null;
  initials?: string;
  areasOfResponsibility?: string[];
  profileUrl?: string;
}

export const teamMembers: TeamMember[] = [];

export const teamPlaceholderNote =
  "Full profiles are being prepared with members of the organisation and will be shared here. Photographs will only appear with the consent of the people in them.";