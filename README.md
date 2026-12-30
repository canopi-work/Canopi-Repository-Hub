# Canopi Repository Hub

Internal team repository for Canopi's policies, SOPs, projects, meeting notes, resources, and shared task board.

## Technology

- Static HTML, CSS, and vanilla JavaScript
- Supabase Authentication, Postgres, Realtime, and Storage
- GitHub Pages or another static host; no framework or runtime bundler is required

## Repository layout

```text
.
├── index.html
├── README.md
├── src/
│   ├── app/
│   │   ├── main.js              # Generated browser entry point
│   │   └── sections/            # Ordered source sections; see JS architecture
│   ├── auth/auth.js             # Supabase sign-in and session handling
│   ├── config/supabase.js       # Public Supabase browser configuration
│   ├── styles.css               # CSS entry point
│   └── styles/                  # Base, layout, home, content, viewer, and task styles
├── scripts/
│   └── build-app.js             # Build/check the app entry point
├── public/
│   ├── assets/                  # Brand assets and icons
│   ├── files/                   # Existing downloadable templates
│   └── favicon.ico
├── supabase/
│   ├── schema.sql
│   └── slack_alerts.sql
└── docs/
    ├── architecture.md
    ├── javascript-architecture.md
    └── setup.md
```

## Local development

Serve the repository root with a static web server and open `index.html`. The app loads Supabase JS from its CDN.

When changing app JavaScript, edit the relevant source section under `src/app/sections/`, then run:

```sh
node scripts/build-app.js
node scripts/build-app.js --check
node --check src/app/main.js
```

Do not edit the generated `src/app/main.js` directly. The section files are concatenated in the explicit order defined by the build script so they retain the original shared application scope.

Never commit service-role keys, passwords, webhook URLs, or other secrets. Supabase RLS and Storage policies must enforce data access.

## Deployment

Publish the repository root as a static site. Keep `index.html` at the root. Update cache-busting version strings in `index.html` when publishing changes to scripts or styles.

See [setup](docs/setup.md), [architecture](docs/architecture.md), and [JavaScript architecture](docs/javascript-architecture.md).
