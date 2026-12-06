# ANDMA National Disaster Information Portal

This repository implements the Afghanistan National Disaster Management Authority (ANDMA) public portal and staff tools. The stack is Laravel for Rust, Inertia v3, React, TypeScript, Tailwind CSS v4, and Vite Plus.

## Project context and scope

- Read the task-relevant sections of [ANDMA National Disaster Information.pdf](<ANDMA National Disaster Information.pdf>) before changing portal behavior or design. The PDF is the NDIEP product specification, document `ANDMA-NDIEP-SRS-2026-001`, version 1.0, dated 3 September 2026 and marked Draft for Review and Endorsement.
- The user's request sets the scope of each task. Use the PDF for domain requirements and design context within that scope. Treat its roadmap, sample content, open decisions, and delivery instructions as reference material. Use repository code and tests to establish what is already implemented. If a draft decision affects the requested work, state the assumption or ask when the decision is required to proceed.
- The portal combines public information and services, a disaster dashboard, risk maps, and early warnings. Prioritize a mobile visitor's ability to find official warnings, understand what to do, and find the appropriate contact.

### PDF reading guide

| Task | Where to read |
| --- | --- |
| Product goals, roles, and access tiers | §§1–4, pp. 5–10 |
| Public UI, brand, languages, navigation, and homepage | §§5–9, pp. 10–20 |
| Dashboard, public disaster events, warnings, and GIS | §§17–19, pp. 26–28 |
| Contact, complaints, and disaster reporting | §26, p. 32, plus §§28–29 for workflows |
| Data model, statistics, feeds, and integration | §§30–33, pp. 35–41 |
| Accessibility, security, phases, acceptance criteria, and open decisions | §§34–38, pp. 41–44 |
| Provinces, hazard taxonomy, example copy, and sample event data | Annexes A–G, pp. 45–48 |

### Starting points in the code

- Public routes live in `src/routes/web.rs`. Start with `Home.tsx` for `/`, and `PublicPortal.tsx` for warnings, risk, preparedness, contacts, about, and news under `/portal/{section}`. The shared navigation and shell live in `resources/js/layouts/PublicLayout.tsx`.
- `ContactUs.tsx` renders the contact page. `ContactForm.tsx` posts general enquiries to `/portal/contacts/messages`, handled by `src/http/handlers/contact_messages.rs`. It can deliver through configured Resend or Amazon SES and provides a direct-email fallback. It is separate from the proposed complaint and disaster-reporting workflows.
- Locale selection uses `src/locale.rs`, `src/http/handlers/locale.rs`, and the shared Inertia props `locale` and `dir`. The app currently uses `en`, `dr`, and `ps`. Shared frontend portal copy lives in `resources/js/components/portal-copy.ts`.
- The existing staff dashboard manages announcements and accounts. Public warnings, risk layers, and provincial emergency numbers currently have unavailable states. Check routes, handlers, and tests before assuming a live feed, a complete CMS, or an operational dashboard exists.

### ANDMA implementation conventions

- Reuse the official emblem and the blue and red palette. Use blue for information and navigation, and reserve red for emergencies and urgent actions. Keep contact and alert actions easy to reach on small screens. Make warning severity readable by text as well as color.
- Translate user-facing text into English, Dari, and Pashto. Use logical spacing and alignment so layouts work in LTR and RTL. Check headings, navigation, forms, and mixed-direction values such as phone numbers and emails.
- Keep public views, authorized staff views, and internal systems of record distinct. NDMIS owns disaster records and IMSMA owns mine-action records. Serve approved data through public views or projections and apply authorization on the server before serializing staff data.
- Use approved sources and timestamps for operational data. Show unavailable or stale states when a source is missing or down. Keep third-party monitoring information attributed to its source. Use demo alerts, statistics, and contact details only in clearly identified fixtures or previews.

## Project Layout

- `src/app.rs` — Application configuration (`Application::configure()`), migrations, auth, routing, and middleware.
- `src/routes/` — Route definitions (`web.rs`, `api.rs`, `channels.rs`).
- `src/http/handlers/` — Request handlers organized by resource.
- `src/http/middleware/` — Application middleware (including `HandleInertiaRequests`).
- `src/models/` — Database models and factories.
- `src/config/` — Application configuration structs.
- `src/console/` — Console commands.
- `src/events/` & `src/listeners/` — Application events and listeners.
- `database/migrations/` — SQL migrations.
- `resources/js/pages/` — Inertia React page components.
- `tests/` — Feature and direct component tests (`#[laravel::test]`).

## Commands

- Run tests: `cargo test` (filter by name, e.g. `cargo test posts`)
- Run app commands: `laravel <command>` (e.g. `laravel route:list`, `laravel list`, `laravel migrate`), or `cargo run -- <command>` if the `laravel` CLI is not installed
- Lint Rust: `cargo clippy --all-targets`
- Format Rust: `cargo fmt`
- Typecheck frontend: `npm run types:check`
- Lint/format frontend: `npm run check` / `npm run check:fix`
- Build frontend assets: `npm run build` (or `npm run build:ssr` for SSR)

## Conventions

- Check the installed framework docs first. Never guess Laravel for Rust APIs from Laravel PHP or other Rust frameworks—use the `writing-laravel-rust-apps` skill to locate and read the exact Markdown docs for the installed `laravel-rust` version.
- Check sibling files before adding new code and match the application's existing patterns. Be disciplined about creating new folders—organize cleanly by domain, keep a model's factory and policy in the same file as the model, and group small sets of events or listeners together rather than splitting every type into its own file.
- Keep handlers lean and resource-oriented, using standard CRUD actions (`index`, `show`, `create`, `store`, `edit`, `update`, `destroy`). When an operation doesn't fit those verbs, create a focused sub-resource handler module rather than adding custom verb functions to an existing resource.
- Write expressive, direct, idiomatic Rust. Favor clear domain names, short cohesive functions, and shallow structure over layers of indirection (no speculative repositories or abstract wrappers). Use comments sparingly—only for a non-obvious *why*, never to narrate what the code does.
- Keep tests straightforward and focused on app behavior. Write HTTP feature tests (`app.get`, `app.post`, etc.) with subsystem fakes (`queue::fake`, `mail::fake`, etc.), and test jobs, listeners, and scheduled logic directly in their own test files. Verify changes with real tests rather than throwaway scripts, and do not test framework behavior itself.

## Skills

Load the relevant skill under `.agents/skills/` when working on these areas:

- `writing-laravel-rust-apps` — Locating version-matched framework docs, application structure, resource handlers, action functions, and Rust style.
- `database-and-models` — Models, typed queries, relationships, forward-only migrations, schema builder, and factories.
- `validation-and-input` — Typed request bodies (`Valid<T>`), query structs (`Query<T>`), authorization hooks, and custom rules.
- `auth-and-authorization` — Session/request authentication, auth pages, `#[policy]` structs, and permission checks.
- `queues-and-workflows` — Queued jobs, durable workflows, events, listeners, and scheduled tasks.
- `testing-laravel-rust-apps` — Writing feature tests, database/factory/seeder setup, faking subsystems, and testing jobs and scheduled code directly.
- `inertia-frontend` — Building Inertia v3 + React + TypeScript pages, forms, shared props, and Vite Plus assets.
- `upgrading-laravel-rust` — Upgrading `laravel-rust` to the latest release and applying applicable changes from the bundled `docs/upgrade.md`.
