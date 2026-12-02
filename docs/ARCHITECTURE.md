# Architecture

The site is a modular monolith using Astro, strict TypeScript, Tailwind CSS through its Vite plugin, npm, Git and the official Astro Cloudflare Workers adapter. It uses Astro components and native disclosure for mobile navigation.

| Location | Responsibility |
| --- | --- |
| `src/pages/` | Static homepage and generated public shell routes |
| `src/layouts/` | Document metadata and shared page structure |
| `src/components/site/` | Header and footer |
| `src/components/ui/` | Shared action links and cards |
| `src/components/training/` | Training content presentation |
| `src/content/` | Typed page copy, navigation and training content |
| `src/styles/` | Tailwind theme tokens and shared styles |
| `docs/` | Project scope, architecture and progress |

Public pages are prerendered. Typed course records use stable course codes, related-course codes and controlled audience and delivery tags. A CMS can supply records in this format without changing public course URLs or templates. The catalogue, homepage and strand pages render the same course cards. Native browser disclosures handle mobile navigation and FAQs.

A small client script runs only on the catalogue to search and filter the rendered cards in place. The static catalogue remains browseable if JavaScript is unavailable. Search and filter values stay in the browser. The content preview includes a shared `noindex` directive.

Future on-demand endpoints can live in `src/pages/api/` and explicitly opt out of prerendering. Add shared server logic, types and utilities when there are actual callers. Wrangler defines the Worker name and compatibility date. The adapter generates build output configuration and the session KV binding is disabled.

The foundation has no backend integrations or data-entry forms. Environment files and local Worker state are Git-ignored. Future live environments and credentials require separate configuration and approval.
