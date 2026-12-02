# AGENTS.md — Correa Website Development

## Project

Correa.com.au is an Australian AI education and professional learning website serving schools, vocational education providers, universities and individual education professionals.

The website will progressively support course discovery, institutional enquiries, appointment bookings, course enrolments, payments, learner access and content management.

## Technology Stack

- Astro
- TypeScript with strict type checking
- Tailwind CSS
- React components only where meaningful interactivity is required
- Cloudflare Workers
- npm
- Git and GitHub

Do not change the approved technology stack without explicit approval.

## Development Principles

- Use a modular monolith architecture.
- Prioritise simplicity, maintainability, performance and security.
- Keep presentation, business logic, data and external integrations appropriately separated.
- Use reusable components instead of duplicating code.
- Prefer static rendering where possible and server-side rendering where required.
- Prefer Astro-rendered HTML, Tailwind CSS and native browser controls for frontend work. Add client-side scripting only when a required interaction needs it or when it substantially reduces implementation or maintenance effort. Keep it small and local, and document the reason for introducing it.
- Prefer Astro-rendered HTML, Tailwind CSS and native browser controls for frontend work. Add client-side scripting only when a required interaction needs it or when it substantially reduces implementation or maintenance effort. Keep it small and local, and document the reason for introducing it.
- Avoid premature abstraction and unnecessary dependencies.
- Do not implement future functionality before it is requested.
- Preserve compatibility with the Cloudflare Workers runtime.

## Scope Control

- Only implement the currently assigned task.
- Inspect existing code before making changes.
- Do not modify unrelated functionality.
- Do not remove existing working features without approval.
- Do not perform major architectural changes without approval.
- Do not invent business information, course prices, dates, testimonials or credentials.
- Clearly distinguish placeholders from genuine business information.
- Do not simulate successful backend operations when no backend integration exists.

## Design Requirements

- Professional, academic, modern and approachable.
- Responsive across desktop, tablet and mobile.
- Consistent typography, spacing and reusable design components.
- Use WCAG 2.2 Level AA as the proposed accessibility implementation target.
- Avoid unnecessary animations, excessive gradients, novelty AI imagery and visual clutter.
- Prioritise clarity, readability and usability.
- Keep branding configurable because final brand assets have not been approved.

## Security Requirements

- Never expose sensitive credentials to the frontend.
- Never commit secrets or API keys to Git.
- Perform sensitive operations and validation on the backend.
- Treat all external input as untrusted.
- Use secure environment variables for sensitive configuration.
- Do not connect live external services without approval.
- Do not deploy to production without approval.
- Keep development, staging and production environments separate.

## Documentation

Maintain the following documentation:

- README.md — installation, development and maintenance instructions.
- docs/PROJECT.md — business objectives and project context.
- docs/ARCHITECTURE.md — approved architecture and technical decisions.
- docs/ROADMAP.md — development phases and progress.

Only update documentation when relevant to the current task.

## Task Completion

Before completing a task:

1. Check that the requested functionality has been implemented.
2. Run relevant type checks, tests and production build checks.
3. Check for unintended changes.
4. Review relevant accessibility and security considerations.
5. Update relevant documentation.

At completion, report:

- What was implemented.
- Files created or modified.
- Checks and tests performed.
- Any remaining issues or limitations.
- Any decisions requiring approval.

Never claim functionality has been tested if testing has not actually been performed.
