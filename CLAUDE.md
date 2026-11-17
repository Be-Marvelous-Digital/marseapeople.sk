# Claude Code Instructions

## Stack

Monorepo with npm workspaces: `packages/contracts` (shared types and zod schemas), `backend` (REST API), `frontend` (React app).

- **Framework**: React (functional components and hooks only, no class components)
- **Language**: TypeScript with strict mode enabled, everywhere
- **Styling**: LESS with design tokens from `frontend/src/global.less`, nesting and BEM
- **Data**: REST API (`/api/*`) through `frontend/src/services/*.service.ts`; request schemas and response types from `@unite/contracts`
- **State**: local `useState` by default; Redux Toolkit (`frontend/src/store`) only for state shared across views (session)
- **Backend**: Node 22, Express 5, Drizzle ORM on PostgreSQL 16, zod validation, pino logging
- **Runtime**: one Docker image (api + nginx), `docker-compose.yml` with PostgreSQL; CI/CD in `.github/workflows/ci.yml`

## Commands

Run these before handing work over:

```sh
npm run typecheck      # tsc in every workspace
npm run lint           # eslint .
npm run format:check   # prettier --check .
npm run cleanup        # format + lint:fix + typecheck in one go
npm test               # backend tests against PostgreSQL (TEST_DATABASE_URL)
npm run db:generate -w backend   # after any change in backend/src/db/schema – commit the migration
```

Local run: `npm run build -w packages/contracts`, then `npm run dev` (API on :4000, Vite on :5173 with `/api` proxied).
Checkov: `pip install checkov==3.3.30 && checkov --config-file .checkov.yaml`.

---

## Project Structure

```text
packages/contracts/src/
  api/                ← request schemas (zod) and response types, one file per API area
  brand.ts            ← brand.json document schema, catalog of credit items
  packages.ts         ← Unite packages, limits and TTLs shared by both sides
  format.ts, typography.ts

backend/src/
  db/schema/          ← Drizzle tables (accounts, manuals, billing, misc)
  auth/session.ts     ← sessions, roles, impersonation, CSRF, client access
  http/               ← errors, crypto helpers, origin check
  modules/<area>/     ← routes.ts (Router) + *.service.ts per API area
backend/test/         ← vitest + supertest, real PostgreSQL
backend/drizzle/      ← generated migrations, never edit by hand

frontend/src/
  components/
    feature-name/
      component-name/
        component-name.tsx
        component-name.less
        component-name.helpers.ts
  views/              ← routed pages (one folder per page); *-routes.tsx register them
  hooks/
    useSomething.ts   ← shared custom hooks
  helpers/            ← shared pure helpers (dates, formatting, ...)
  content/            ← static texts of the public site
  store/slices/       ← Redux Toolkit slices
  services/           ← REST clients (api.ts + one *.service.ts per API area)
  styles/             ← base.less, fonts.less, tokens/ (imported by global.less)
```

### Naming conventions

- Files and folders: `kebab-case` (`anomaly-details/anomaly-details.tsx`)
- Hooks: `useXxx.ts` in `camelCase`
- Components: `PascalCase`
- Helper functions and variables: `camelCase`
- LESS variables: `@kebab-case`
- CSS classes: BEM `block__element--modifier`, named after what the element **is**, not how it looks

### Exports

- New components use named exports. Do not convert existing default exports unless the file is being changed anyway.

```ts
// ✅ correct
export const UserCard = () => { ... }

// ❌ avoid
export default function UserCard() { ... }
```

---

## Component Architecture

- A component does **one thing**. If you describe it with "and", split it.
- Extract a JSX block into its own component when it is repeated or could reasonably be reused.
- Keep `.tsx` files under ~150 lines. If a file grows past that, flag it and propose a split before adding more code.
- Move logic out of the component body: data and effects into a custom hook, pure logic into `*.helpers.ts`.
- Interactive elements are `<button>` or `<a>`/`<Link>`, never clickable `<div>`, `<li>` or `<img>`. Give them a visible `:focus-visible` style.

---

## TypeScript Rules

- Type props explicitly with an `interface`; never use `any`.
- Use `type` for unions, mapped types and utility types.
- Never suppress errors with `// @ts-ignore`; fix the root cause.
- Do not use optional chaining as a workaround for a missing type guard.
- Import types with a top-level `import type`, never with an inline `import('...')` type reference.
- Write declarative, functional code. Use array methods (`map`, `filter`, `flatMap`, `reduce`, `some`, `Array.from`) instead of `for`/`while` loops, side-effecting `forEach` or manual `push`.

```ts
// ❌ avoid
interface MyProps {
  data: import('./my-helpers').MyType;
}

// ✅ correct
import type { MyType } from './my-helpers';

interface MyProps {
  data: MyType;
}
```

---

## React Best Practices

### Hooks

- Never call hooks conditionally or inside loops.
- `useEffect` always has an explicit dependency array.
- Prefer derived state and event handlers over `useEffect`.
- Effect dependencies must be stable. An array or object rebuilt on every render (`.slice()`, `.map()`, `{...}`) makes the effect, and any animation it starts, run on every render. Depend on primitives or memoized values instead.

### Performance

- Use `useMemo` for expensive computations, or when the value is a dependency of another hook.
- Use `useCallback` only when a stable reference actually matters: the callback is passed to a `React.memo` child, or it is a dependency of another hook. Otherwise a plain function or an inline handler is fine.
- Use `React.memo` on pure presentational components that receive stable props.

### State

- Keep state as local as possible; lift it only when needed.
- Prefer several focused `useState` calls over one large object, unless the state is logically coupled.
- Never mutate state directly.

---

## Data and Backend

- Every endpoint has its request schema and response type in `@unite/contracts`. The backend validates with `parse(schema, req.body)`; the frontend types its service functions with the same types. Never duplicate an API type by hand.
- Errors are `{ error, message, fields? }` with a Slovak `message` meant for the user. Throw `HttpError` (or `badRequest`, `notFound`, ...) from `backend/src/http/errors.ts`.
- Every write from the browser carries `X-CSRF-Token` (from `/api/auth/me`, set by `services/api.ts`). Public endpoints rely on the same-origin check.
- Money is integer cents, credits are integers. Format with `formatEur`, `formatCredits`, `formatDate` from `@unite/contracts`.
- Slovak typography (non-breaking spaces) goes through `typo()` / `typoHtml()` from `@unite/contracts` for rendered text.
- Tokens (invites, resets, sessions) are stored only as SHA-256. Passwords and access codes are bcrypt.
- Schema changes ship with a migration from `npm run db:generate -w backend`. Migrations must stay backward compatible with the previous image, because `deploy/deploy.sh` rolls back the image, not the database.
- Client files live in `STORAGE_DIR/clients/<slug>/`; in production nginx serves them after the API checks access (`X-Accel-Redirect`).

---

## Helper Files

- Move a function to `*.helpers.ts` when it is longer than ~20 lines or holds business logic (formatting, calculations, transformations, API mapping). Shared helpers go to `src/helpers/`, grouped by domain.
- Export helpers as named `function` declarations, not arrow functions assigned to `const`, so they show up correctly in stack traces.
- Helpers are pure: no side effects, independently testable.

---

## LESS / Styling Rules

### Use tokens from `global.less`

- Never hardcode colors, font families, font sizes, border radii or z-index values. Reference a token from `src/global.less`.
- If a value is needed more than once and has no token, add one to `global.less`.
- Use `rem`, never `px`. The only exception are the `@bp-*` breakpoint tokens.

```less
// ❌ avoid
.card {
  background: #ffffff;
  font-family: 'Exo', sans-serif;
  border-radius: 8px;
}

// ✅ correct
.card {
  background: @table-bg;
  font-family: @primary-font;
  border-radius: @border-radius;
}
```

### Nesting and BEM

- Use nesting. Flat selectors are only allowed for global resets and third-party overrides.
- Nest pseudo-classes, pseudo-elements, modifiers and child elements inside their block; use `&` for modifiers and states.

```less
.status-card {
  border: 0.0625rem solid @border-color;
  border-radius: @border-radius;

  &:hover {
    border-color: @table-border-hover;
  }

  &--active {
    border-color: @primary-color;
  }

  &__title {
    color: @primary-text-color;
    font-weight: 600;
  }
}
```

### Responsive design

- Every component must work on tablet and mobile. Use the `@bp-xl`, `@bp-lg`, `@bp-md` and `@bp-sm` breakpoint tokens in media queries.

---

## SEO, Performance and Web Quality

Applies to the **public site** (pages in `PAGE_SEO` of `frontend/src/config/seo.ts`). Consoles, builder, auth pages, manuals (`/m/`) and `/api/` are private: `noindex, nofollow`, disallowed in `robots.txt`, absent from the sitemap. Optimise them for speed and accessibility, not for search.

- **Every change to a public page must keep Lighthouse at 90+ for Performance, Accessibility, Best Practices and SEO** (mobile profile). Check with Lighthouse or PageSpeed before handing over a public page change.
- **Core Web Vitals:** LCP < 2.5 s, INP < 200 ms, CLS < 0.1. Reserve space for images and video (`width`/`height` or `aspect-ratio`), no layout shifts from fonts or late content.
- **Images:** WebP/AVIF, sized for their slot, `loading="lazy"` below the fold, `fetchpriority="high"` on the LCP image, meaningful `alt` (empty `alt` only for decoration).
- **JS and CSS:** routes are lazy-loaded; keep heavy code (animations, audit, manual) out of the initial bundle. No render-blocking third-party scripts.
- **Fonts:** self-hosted `woff2`, `font-display: swap`, subset with `unicode-range`, preload only the fonts used above the fold.
- **Metadata:** a new public route gets an entry in `PAGE_SEO` (unique title ≤ 60 chars, description 120–160 chars, priority). The prerender (`scripts/prerender-heads.ts`) writes its HTML head (canonical, Open Graph, Twitter, JSON-LD) and adds it to `sitemap.xml`.
- **A new private route** goes to `PRIVATE_PATHS` and to both groups in `frontend/public/robots.txt`.
- **Content:** one `<h1>` per page, logical heading order, semantic landmarks, descriptive link texts, Slovak `lang`. Keep `llms.txt` in sync when the offer or key pages change.
- **Structured data:** JSON-LD for Organization and relevant page types (FAQ, Product/Offer, BreadcrumbList); validate with the Rich Results Test.
- **Best practices:** HTTPS only, security headers from `deploy/nginx/security-headers.conf` (CSP without inline scripts), no console errors, no deprecated APIs, correct image aspect ratios.

---

## Comments

- Keep comments to a minimum. Add a short one-line comment only where the code is genuinely non-obvious.
- No multi-line explanatory blocks, no rationale essays, no "why not X" narration.
- Never add a comment that restates what the code says.
- Delete commented-out dead code instead of keeping it.

---

## What to Avoid

- Class components and `any`
- Hardcoded colors, fonts, spacing or `px` values
- Inline styles (use LESS classes)
- `for`/`while` loops and other imperative code (use declarative array methods)
- Direct DOM manipulation outside of refs
- Nested ternaries in JSX (extract a variable or subcomponent)
- Hand edits in `backend/drizzle/`
- Secrets in the repository (`.env` files are gitignored; `brand-guide/` is the legacy export with live secrets and is never committed)
