# AGENTS.md

## Deployment — READ FIRST

- **Production is Netlify.** `kapeesh.dev` is hosted on Netlify (DNS also on Netlify DNS). Pushing to the `professional` branch triggers the Netlify production deploy.
- A Vercel project (`kapeesh-dev-next-rebuild.vercel.app`) also builds from this repo. It is **not** production. Never treat a green Vercel deploy as proof that prod works.
- After every push, verify the real site: `curl -s -o /dev/null -w '%{http_code}' https://kapeesh.dev/` (also `/portfolio`, `/testimonials`, `/about`) must all return 200.

## Netlify constraints (Next.js 12)

- Netlify functions run on Node 24, which rejects the callback-style handlers the legacy Next.js 12 runtime generates. **Any page that needs a server function crashes with a 502.**
- Therefore every page must be fully static:
  - `getStaticProps` without `revalidate` (no ISR).
  - No `getServerSideProps`, no API routes (`pages/api`), no middleware.
  - `next/image` must use `unoptimized` or a custom `loader` (the default loader hits the image function).
- Before pushing, run `npx next build` and confirm every route is `○` (Static) or `●` (SSG) with no ISR revalidate time, and no `λ` (Server) routes.
- Upgrading off Next.js 12 / the legacy Netlify runtime would lift these limits; do that as a deliberate project, not as a side effect.

## Content (Contentful)

- Homepage bio (`bio`), portfolio (`portfolio`), client logos (`clientLogo`) and testimonials come from Contentful, space `4z5u4af2oj93`.
- Because pages are static, Contentful changes only go live after a Netlify redeploy.
- `.env.local` holds the read-only delivery token (`NEXT_PUBLIC_CONTENTFUL_*`). Never put a management token (`CFPAT-…`) in env files or commits.

## Local dev

- `npm install --legacy-peer-deps` (react-reveal peer conflict with React 18).
- `npx next dev -p 3001` (port 3000 is often taken by another local app).

## Git

- Push over SSH: `git@github.com:kappy904/kapeesh.dev-next-rebuild.git` (the HTTPS remote has no credentials).
