# Correa website

The current Correa.com.au site is a 30-page, unindexed content preview for an Australian AI education and professional learning provider. It includes a training calendar status page, four strand detail pages and twelve course pages.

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

Course descriptions are based on the supplied requirements draft and revised copy deck. Durations, prerequisites, course formats and review dates are provisional. Session dates, prices, enquiry and booking channels, learner access, downloadable resources and formal policies are pending.

Stock photos are by fauxels on Pexels. See [workshop photo](https://www.pexels.com/photo/photo-of-people-looking-at-each-other-3184300/), [planning photo](https://www.pexels.com/photo/people-discuss-about-graphs-and-rates-3184292/) and the [Pexels licence](https://www.pexels.com/license/).

See [project context](docs/PROJECT.md), [architecture](docs/ARCHITECTURE.md) and the [roadmap](docs/ROADMAP.md).
