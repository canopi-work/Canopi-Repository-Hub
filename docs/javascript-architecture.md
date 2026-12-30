# JavaScript source layout

The browser app is deliberately kept as a zero-bundler static site. Its existing runtime is one IIFE: feature areas share private state, helper functions, and initialization order. Loading the source files independently or converting them to ES modules without introducing explicit interfaces would break those dependencies.

## Source sections

Edit the relevant file under `src/app/sections/`:

| File | Responsibility |
| --- | --- |
| `00-bootstrap-and-catalog.js` | App bootstrap and core catalog data |
| `01-sharepoint-route-data.js` | SharePoint document metadata and route mapping |
| `02-shared-rendering.js` | Shared HTML/rendering helpers |
| `03-route-indexes-and-search.js` | Section routes, document lists, and search index |
| `04-static-content-pages.js` | Static knowledge-base and detail-page content |
| `05-document-library-and-viewer.js` | Supabase uploads, built-in overrides, and document viewer |
| `06-task-board.js` | Task Center, ownership, due dates, and realtime updates |
| `07-home-and-router.js` | Home dashboard and hash-based router |

These are ordered source sections, not standalone modules. Their order is intentional and is defined once in `scripts/build-app.js`.

## Build and verify

After editing a source section:

```sh
node scripts/build-app.js
node scripts/build-app.js --check
node --check src/app/main.js
```

The first command regenerates the browser entry point. The second verifies that the committed entry point exactly matches the source sections. The third checks JavaScript syntax. Commit both the changed source section and regenerated `src/app/main.js`.

Do not edit `src/app/main.js` directly. Do not load files under `src/app/sections/` separately from `index.html`.
