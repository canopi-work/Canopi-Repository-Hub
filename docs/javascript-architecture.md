# JavaScript source layout

The browser app remains a zero-bundler static site. Its legacy application runs inside
one IIFE, so state and helper functions share a private lexical scope. Loading fragments
as separate scripts or converting them to ES modules without explicit interfaces would
break existing behavior.

The source is organized into ordered fragments in `src/app/modules/`. Rebuild the
deployable browser entry with:

```sh
node scripts/build-app.js
```

Keep generated `src/app/main.js` committed because GitHub Pages serves it directly.
Edit fragments, rebuild, and review the generated diff. Do not load fragments separately
from `index.html`. This is a safe intermediate architecture; explicit module interfaces
and runtime extraction should be done incrementally with regression checks.
