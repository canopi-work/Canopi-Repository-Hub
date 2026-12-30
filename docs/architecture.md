# Architecture

## Runtime

This is a static browser application using HTML, CSS, and vanilla JavaScript. It does not require a framework, server runtime, or bundler at deployment time. The root `index.html` loads Supabase JS, then `src/config/supabase.js`, `src/auth/auth.js`, and the generated `src/app/main.js` in that order.

## Ownership

- `src/config/supabase.js`: public Supabase URL and anon key only.
- `src/auth/auth.js`: authentication client and session lifecycle.
- `src/app/sections/`: ordered source sections for app bootstrap/catalog data, SharePoint route data, shared rendering, route/search indexes, static content, document uploads/viewer, task board, and home/router.
- `src/app/main.js`: generated browser entry point. Rebuild it with `node scripts/build-app.js`; do not edit it directly.
- `scripts/build-app.js`: deterministic source concatenation and bundle consistency check (`--check`).
- `src/styles.css`: single stylesheet entry point.
- `src/styles/`: CSS grouped by base styles, layout, home, content, viewer/dialogs, and tasks.
- `public/assets/`: brand assets.
- `public/files/`: existing downloadable templates.
- `supabase/`: database schema and scheduled Slack alert SQL.
- `docs/`: repository documentation.

## Security and data preservation

Static files are public to anyone who can reach their URLs. A sign-in screen does not protect built-in content or files in `public/`. Keep sensitive information in access-controlled services. The Supabase anon key is designed for browser use; RLS and Storage policies are the actual access controls. Never expose a service-role key or Slack webhook secret.

The repository's downloadable templates remain in `public/files/`. User-uploaded documents are stored in Supabase Storage and its `documents` table; repository restructuring must not modify or migrate those records or storage objects.

## JavaScript organization

The application still executes inside one IIFE because its features share private state and helpers. The source is divided into ordered sections, not independently loaded ES modules. The build script assembles those sections into the single browser entry file. This keeps the static deployment simple while making each feature area easier to locate and edit. Moving to independently scoped ES modules should only happen as a separate refactor with explicit interfaces and regression coverage.
