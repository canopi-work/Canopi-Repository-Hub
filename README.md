# Canopi Repository Hub

Internal team repository for Canopi's policies, SOPs, projects, meeting notes, resources, and shared task board.

## Technology

- Static HTML, CSS, and vanilla JavaScript
- Supabase Authentication, Postgres, Realtime, and Storage
- GitHub Pages (or another static host)

There is no Node.js build step or package manager in the current application. Keep the site deployable as static files.

## Repository layout

```text
.
├── index.html             # Static site entry point
├── src/
│   ├── app.js             # Application routes and feature behavior
│   ├── auth.js            # Supabase sign-in and session handling
│   ├── config.js          # Public Supabase project configuration
│   └── styles.css         # Application styles
├── public/
│   ├── assets/            # Logos and icons
│   ├── files/             # Downloadable team templates
│   └── favicon.ico
├── supabase/
│   ├── schema.sql         # Database tables, functions, policies, realtime
│   └── slack_alerts.sql   # Optional scheduled Slack task alerts
└── docs/
    ├── architecture.md
    └── setup.md
```

## Local development

Open `index.html` through a local static web server. The application loads Supabase JS from its CDN and reads the project URL and anon key from `src/config.js`.

Do not put service-role keys, webhook URLs, passwords, or other secrets in client-side files. Supabase row-level security and Storage policies must enforce access.

## Deployment

The repository is designed for a static host. Keep `index.html` at the repository root and ensure the host publishes the repository root (not only the `public/` directory). Update the cache-busting version strings in `index.html` when publishing changes to scripts or styles.

## Setup and maintenance

See [Supabase and application setup](docs/setup.md) and [Architecture notes](docs/architecture.md).
