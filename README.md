# TierraTrace website

React 19 + Vite + Tailwind 4 marketing site with hash routing (`/#/...`). Every route except Home loads lazily.

- **Develop:** `npm install` then `npm run dev`, open the printed URL. (`/api/support` is a Vercel function; use `vercel dev` to test the forms.)
- **Checks:** `npm run lint` (ESLint: TypeScript and React hooks rules) · `npm run check` (dead internal links, missing `?s=` section targets, industry-list drift) · `npm run build` (type-checks, then outputs `dist/`). The same three run in CI (`.github/workflows/ci.yml`).
- **Quick look without a server:** `npm run build:preview` writes one self-contained `preview/index.html`. It is a committed build artifact, so rebuild it before sharing; it goes stale as the source changes.
- **Static files:** `public/` holds the favicon set, `robots.txt` and the default share image (`og-image.png`). There is no sitemap yet: crawlers treat every `/#/...` URL as the home page, so one needs clean URLs first.

## Routes
| Page | Route | Folder | Notes |
|---|---|---|---|
| Home | `#/` | `src/pages/home` | |
| Contact + pilot | `#/contact` | `src/pages/contact`, `src/pages/home/PilotContact.tsx` | `?s=pilot` / `?s=contact` jump to a section |
| Studio | `#/platform/studio` | `src/pages/platform/studio` | In the header menu |
| Passport | `#/platform/passport` | `src/pages/platform/passport` | In the header menu; demo QR points at `DPP_DEMO_URL` |
| Trace | `#/platform/trace` | `src/pages/platform/trace` | In the header menu |
| Carbon, Verify, Insights (product), Connect | `#/platform/{carbon,verify,insights,connect}` | `src/pages/platform/*` | Built but **not** in the header or footer; reached from "works with the rest of the platform" |
| Insights (research hub) | `#/insights`, `#/insights/:category`, `#/insights/:category/:article` | `src/pages/insights`, content in `src/data/insights` | Cited articles and regulation tracker |
| Support, Help, Docs | `#/support`, `#/help[/:slug]`, `#/docs[/:slug]` | `src/pages/support`, content in `src/data/support` | |
| Privacy, Terms | `#/privacy`, `#/terms` | `src/pages/support/LegalPage.tsx` | Drafts pending legal review |
| Image credits | `#/credits` | `src/pages/CreditsPage.tsx` | Fed by `PHOTO_CREDITS` in `src/data/siteContent.ts` |
| Newsroom | `#/newsroom` | `src/pages/NewsroomPage.tsx` | "Coming soon" placeholder, `noindex` |
| Not found | any other path | `src/pages/NotFoundPage.tsx` | `noindex` |

Shared pieces: `src/components/layout` (Nav, Footer, ScrollManager), `src/components/ui.tsx`, `src/components/Closing.tsx`
(sibling product links + pilot CTA), `src/components/product.tsx` (ProductHero, DemoCard, Segmented, FeatureGrid,
StandardsStrip), product list in `src/data/products.ts`. Per-page title, description and Open Graph tags go through
`usePageMeta` (`src/lib/usePageMeta.ts`). Links to a home section use `SmartLink`; `/route?s=id` scrolls to that section
once the lazy page has rendered.

Product copy under `src/pages/platform/*` was written from the internal PRDs below. A PRD says what should exist, not what
has shipped, so confirm each claim with the product owner before launch.

Brand: green `#31C35A`, ink `#080C0F`, Be Vietnam Pro, H1 60px / body 18px (tokens in `src/index.css`).

| Page | PRD |
|---|---|
| Passport | `docs/prd/web-core.md` §8.4, §56 |
| Trace | `docs/prd/web-core.md` §8.3, §48, §52, §53 |
| Carbon | `docs/prd/web-carbon.md` §1–3, §8, §12.7–12.19 |
| Verify | `docs/prd/web-verify.md` §1–3, §12.1, §12.7, §12.8 |
| Insights | `docs/prd/web-core.md` §58–59, `docs/plan/web-insights-build-plan.md` |
| Connect | `docs/prd/web-connect.md` §1–2, §7.3, §8.4, §18, §25–26 |

Images: every file in `src/assets/` is listed with its source and licence in `ASSET-SOURCES.md`. Add a row there and a
line to `PHOTO_CREDITS` whenever you add a third-party photo.

## Support and Trust Center

Routes: `/support`, `/help`, `/help/:slug`, `/docs`, `/docs/:slug`, `/privacy`, `/terms`. Content lives in
`src/data/support/` (help articles, documentation, legal drafts); pages in `src/pages/support/`.

### Form submissions (`/api/support`)

The Support and Contact forms post to `api/support.ts`, a Vercel Function. It validates input on the
server (`api/_lib/validate.ts`, shared with the browser), rejects foreign origins, oversized bodies,
honeypot and too-fast submissions, rate-limits per IP (best effort, per instance), and emails the request
as plain text through [Resend](https://resend.com). The browser shows success only when the function
returns a reference number.

Set these in Vercel → Project → Settings → Environment Variables (never in frontend code):

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | yes | Resend API key |
| `SUPPORT_EMAIL_TO` | yes | Inbox that receives requests (comma-separate several) |
| `SUPPORT_EMAIL_FROM` | yes | Sender on a domain verified in Resend, e.g. `TierraTrace <support@your-domain>` |
| `ALLOWED_ORIGINS` | no | Comma-separated allowed origins; defaults to `https://www.tierratrace.in,https://tierratrace.in` |
| `VITE_SUPPORT_ENDPOINT` | no | Frontend override of the endpoint URL (public; defaults to `/api/support`) |

Until the three required variables are set, the function answers `503 unavailable` and the forms tell
the visitor nothing was sent and offer a pre-filled email to info@namolabs.in instead. For production,
also add a Vercel Firewall rate-limit rule on `/api/support`.

### Legal pages

`/privacy` and `/terms` are drafts for legal review and say so on the page. Items marked “To be
confirmed” and the checklists in `src/data/support/legal.ts` must be resolved, and an effective date set,
before the draft banner is removed.
