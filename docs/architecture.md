# Architecture notes

## Runtime model

Canopi Repository Hub is currently a static, browser-rendered application. It does not use React, Next.js, a bundler, or a server-side runtime.

The root `index.html` is the entry point. It loads the Supabase JavaScript UMD bundle, then the application configuration, authentication layer, and application code in dependency order.

## Responsibility boundaries

- `src/config.js`: public Supabase URL and anon key, plus client-side feature configuration. Never place privileged credentials here.
- `src/auth.js`: creates the Supabase client, manages sign-in/password flows, and exposes the authenticated client to the application.
- `src/app.js`: application routing, content catalogs, uploads and document viewing, search, task board, and home dashboard.
- `src/styles.css`: shared design tokens, layout, components, and responsive styling.
- `public/assets/`: static brand assets.
- `public/files/`: downloadable templates linked by the app.
- `supabase/schema.sql`: database schema, functions, RLS policies, and realtime setup.
- `supabase/slack_alerts.sql`: optional scheduled Slack notifications.
- `docs/`: setup and architecture documentation.

## Important deployment and security notes

The site is static, so anything bundled in `src/` or `public/` can be fetched by a visitor who knows its URL. The sign-in screen is not a security boundary for built-in page content or downloadable templates. Keep sensitive company information in properly permissioned Supabase-backed storage or another access-controlled system.

The Supabase anon key is intended for browser use. Access must be controlled by Row Level Security and Storage policies. Never commit the service-role key or Slack webhook secret.

## Future modularization

The existing application behavior is still concentrated in `src/app.js`. This structural pass groups files by responsibility without changing the runtime model or introducing a build tool. A later code-level refactor can extract task-board, document-library, search, and navigation modules behind explicit interfaces, with regression checks between each extraction.
