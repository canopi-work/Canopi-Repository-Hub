# Canopi Repository Hub

Internal team repository for Canopi's policies, SOPs, projects, meeting notes, resources, and shared task board.

## Technology

- Static HTML, CSS, and vanilla JavaScript
- Supabase Authentication, Postgres, Realtime, and Storage
- GitHub Pages or another static host; no build step is required

## Repository layout

```text
.
├── index.html
├── README.md
├── src/
│   ├── app/main.js             # Application entry point and current app runtime
│   ├── auth/auth.js            # Supabase sign-in and session handling
│   ├── config/supabase.js      # Public Supabase browser configuration
│   ├── styles.css              # CSS entry point
│   └── styles/                 # Base, layout, home, content, viewer, and task styles
├── public/
│   ├── assets/                 # Brand assets and icons
│   ├── files/                  # Existing downloadable templates
│   └── favicon.ico
├── supabase/
│   ├── schema.sql
│   └── slack_alerts.sql
└── docs/
    ├── architecture.md
    └── setup.md
```

## Local development

Serve the repository root with a static web server and open `index.html`. The app loads Supabase JS from its CDN.

Never commit service-role keys, passwords, webhook URLs, or other secrets. Supabase RLS and Storage policies must enforce data access.

## Deployment

Publish the repository root as a static site. Keep `index.html` at the root. Update cache-busting version strings in `index.html` when publishing changes to scripts or styles.

See [setup](docs/setup.md) and [architecture](docs/architecture.md).
