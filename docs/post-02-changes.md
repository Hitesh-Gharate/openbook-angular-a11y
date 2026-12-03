# Post 2 changes: semantic HTML and page structure

Files changed (compared with `post-01-baseline`):

| File | Change | Issue |
|------|--------|-------|
| src/index.html | Added `lang="en"` | A19 |
| src/app/app.html | Skip link; `<header>`, `<nav aria-label="Main">`, `<main>`; nav divs became `<a routerLink>`; icon buttons got `aria-label` and `type="button"`; SVGs marked `aria-hidden` | A01, A02, A03, A04 |
| src/app/app.ts | Imports `RouterLink`, `RouterLinkActive`; removed `go()`; added `skipToMain()` | A02, A03 |
| src/app/login/login.html | `h3` became `h1` | A05 |
| src/app/accounts/accounts.html | `h4` became `h2` | A05 |
| src/styles.scss | Link, active-link and skip-link styles; `h2` and card `h1` sizes | support |
| docs/known-issues.md | Added A19; added status section | docs |

Not fixed here (on purpose): form labels and submit buttons (Post 3), focus outline and page titles (Post 4), toast (Post 5), table (Post 7), contrast (Post 8).
