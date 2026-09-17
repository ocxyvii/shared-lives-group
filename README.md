# Shared Lives Group — Website

Official website for **Shared Lives Group**, a youth-led community-based
organisation (CBO) in rural Kenya working with intersex, transgender and
gender non-conforming communities, key populations and youth.

Stack: Next.js (App Router), React, TypeScript, Tailwind CSS v4.
Fonts: Geist (self-hosted via `next/font`).

## Development

```bash
npm install
npm run dev       # http://localhost:3000
npm run lint
npm run build
```

## Routes

| Route          | Page                     |
| -------------- | ------------------------ |
| `/`            | Home                     |
| `/about`       | About Us                 |
| `/what-we-do`  | What We Do               |
| `/impact`      | Impact                   |
| `/team`        | The Team                 |
| `/contact`     | Contact (working form)   |

`/sitemap.xml`, `/robots.txt` and a JSON-LD `Organization` block are provided.

## Contact form

Submissions POST to `/api/contact`, where the server validates input and
filters spam. To actually deliver email, configure a delivery provider:

1. Copy `.env.example` to `.env.local`.
2. Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (Resend is supported out of the
   box; no SDK dependency).

Without these variables the API returns an error in production so messages are
never silently dropped. Field-level and server errors are handled on the page,
and submitted data is preserved if delivery fails.

## Content & photographs

Real photography has not been supplied yet. The site uses intentional,
clearly-labelled placeholder compositions wherever a photograph will live.

- **Photos** — pass `src` + `alt` to `<Visual />` (see
  `src/components/Visual.tsx`) and it renders an optimised `<Image>`.
- **Team profiles** — add members to `src/data/team.ts`; the Team page renders
  from that data automatically.
- **Impact figures** — `src/data/impact.ts`; only verified figures are shown.
- **Programmes & values** — `src/data/programs.ts`, `src/data/values.ts`.

### Before launch

- Set the production domain in `src/data/site.ts` (`url`).
- Confirm founding date in `src/data/site.ts` and the About page.
- Add verified contact details and social links to `src/data/site.ts`.
- Replace placeholder photographs, with consent for any identifiable people.
- Add confirmed team profiles to `src/data/team.ts`.# shared-lives-group
