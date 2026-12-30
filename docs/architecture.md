# Architecture

## Runtime

This is a static browser application using HTML, CSS, and vanilla JavaScript. It currently has no bundler, framework, or server runtime.

The root `index.html` loads Supabase JS, then `src/config/supabase.js`, `src/auth/auth.js`, and `src/app/main.js` in that order. These are classic scripts; preserve their load order and the app's existing closure boundaries.

## Ownership

- `src/config/supabase.js`: public Supabase URL and anon key only.
- `src/auth/auth.js`: authentication client and session lifecycle.
- `src/app/main.js`: current application runtime. It still contains several feature areas in one closure; extracting those safely is a separate code-level refactor that requires regression testing.
- `src/styles.css`: single stylesheet entry point.
- `src/styles/`: CSS grouped by base styles, layout, home, content, viewer/dialogs, and tasks.
- `public/assets/`: brand assets.
- `public/files/`: existing downloadable templates.
- `supabase/`: database schema and scheduled Slack alert SQL.
- `docs/`: repository documentation.

## Security

Static files are public to anyone who can reach their URLs. A sign-in screen does not protect built-in content or files in `public/`. Keep sensitive information in access-controlled services. The Supabase anon key is designed for browser use; RLS and Storage policies are the actual access controls. Never expose a service-role key or Slack webhook secret.

## Future app modularization

The current JavaScript app is intentionally kept intact during this structural pass to avoid breaking cross-feature references and user workflows. Next, extract feature modules behind explicit shared interfaces and add regression checks for routing, search, document viewing/uploads, task ownership, realtime updates, and reminders before retiring the legacy entry file.
