Use OpenSpec.

## Project Direction

- The current site must move toward modular React/Next implementation.
- No feature work should start without selecting and applying the relevant Superpowers workflow and agent skills first.
- Every completed atomic edit should be committed before starting the next independent task.
- Do not add new product features directly inside legacy/static HTML files under `apps/web/site/` unless it is an urgent temporary production fix.
- Always implement website changes in the modular React/Next code first. Do not edit the legacy/static HTML path as the normal solution.
- Prefer building or updating focused React modules/components under `apps/web/src/features`, `apps/web/src/components`, or route-level Next files.
- If a legacy HTML patch is unavoidable, document it as temporary, keep it small, and create/follow a Superpowers-backed agent-skills task to migrate that behavior into modular React.
- For homepage work, the target structure is section-based React modules: hero, problems, quick help, partners, portfolio, services, offers, products, articles, FAQ, and contact.
- Avoid expanding runtime DOM patch scripts. Treat existing runtime scripts as migration debt to remove once the related section is converted to React.

## Project Operations Reference

Last verified: **2026-07-08**. Update this section whenever the demo domain, VPS path, runtime service, reverse-proxy route, package manager, or deployment procedure changes.

### Repository and Runtime

- VPS checkout: `/home/amr/devspace-src/SWEED-Website`
- Default branch: `main`; verify the active branch before committing, pulling, or pushing.
- Git remote: `github-sweed:amrpyt/Sweed-Website.git`
- GitHub access uses an existing VPS deploy-key configuration. Never print, copy, replace, or commit private keys, tokens, credentials, or `.env` values.
- Package manager: Bun. The repository declares `bun@1.3.7` and uses `bun.lock`; do not replace it with npm, pnpm, or Yarn unless the project owner explicitly requests a migration.
- On the VPS, use Bun through `/home/amr/.bun/bin` when it is not already available in `PATH`.
- The deployable Next.js application is `apps/web`.

### Public Environment

- The site runs on Vercel: `https://sweed-website.vercel.app`
- T14-5 B11: the old VPS at `sweed-demo.coderaai.com` is down and is no longer
  part of this project. The systemd unit, the Caddy route and port 3010 that
  used to be documented here are gone with it.
- Until launch the site is closed to search engines (A5). `SITE_LAUNCHED` must
  stay unset or `false`; setting it to `true` is the owner's call, not an
  agent's.

### Standard Validation

Run commands from the repository root unless a command explicitly changes
directory.

```bash
# Install only when dependencies are missing or the lockfile changed.
bun install --frozen-lockfile

# Required before every push.
bun run check
bun run build
```

Deployment is Vercel's own build from the pushed branch. Never report success
from a build result alone; open the deployed URL and check the pages you
changed.

### Browser and Regression Testing

- Playwright configuration: `apps/web/playwright.config.ts`
- Local test base URL: `http://localhost:3000`
- The Playwright config picks up a system Chromium when `PLAYWRIGHT_CHROMIUM_PATH` is set.
- Run focused tests for the changed feature, then the relevant public-site smoke suite when shared navigation or homepage behavior changes.

Example:

```bash
cd apps/web
PLAYWRIGHT_BASE_URL=http://localhost:3000 \
  bun x playwright test tests/smoke/staggered-menu.spec.ts -c playwright.config.ts
```

For visual or interaction bugs, do not rely only on computed styles or test attributes. Capture and inspect screenshots at representative desktop and mobile viewport sizes.

### Git and Delivery Rules

- Commit completed atomic changes before starting an independent task, as stated above.
- Do not push to GitHub unless the user explicitly asks for a push.
- Before declaring a task complete, run `git status --short --branch` and report whether the branch is ahead of `origin/main`.
- Do not store generated screenshots, temporary review assets, service credentials, or VPS-only secrets in the repository.
- When sharing the demo with the user, use the canonical URL above and mention that a hard refresh may be required after CSS or JavaScript deployments.

<!-- convex-ai-start -->

This project uses [Convex](https://convex.dev) as its backend.

When working on Convex code, **always read
`apps/web/convex/_generated/ai/guidelines.md` first** for important guidelines on
how to correctly use Convex APIs and patterns. The file contains rules that
override what you may have learned about Convex from training data.

Convex agent skills for common tasks can be installed by running
`npx convex ai-files install`.

<!-- convex-ai-end -->
