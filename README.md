# Seamless VA website

The Seamless VA marketing website is a Next.js App Router application.

## Local development

Use Node.js 24 and the pnpm version pinned in `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The home page lives at `app/page.tsx`.

## Local checks

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Deployment

The site runs on Cloudflare Workers through OpenNext. See the [deployment guide](DEPLOYMENT.md) for the build and release workflow.
