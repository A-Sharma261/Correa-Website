# Correa website

Phase 1 is a local website foundation for Correa.com.au. It includes a homepage and twelve public shell pages for an Australian AI education and professional learning provider.

## Local development

Use Node.js 24 or later and npm. No account, credentials or environment variables are required.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. On Windows, use `npm.cmd` in place of `npm` if PowerShell blocks the npm script shim.

```sh
npm run check
npm run build
npm run preview
```

Run the production build before starting preview. Preview runs locally using the Cloudflare tooling supplied by the Astro adapter.

## Maintenance

Edit page and training copy in `src/content/`. Adjust the provisional palette and typography in `src/styles/global.css`. The lockfile records the installed dependency versions. Review and verify dependency changes before updating it.

Course listings, pricing, bookings, institutional enquiry submission, learner access, resources and legal statements are pending. No live service is connected.

See [project context](docs/PROJECT.md), [architecture](docs/ARCHITECTURE.md) and the [roadmap](docs/ROADMAP.md).
