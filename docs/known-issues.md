# Openbook baseline: planted accessibility issues (answer key)

Tag: `post-01-baseline`. Every item below is intentional. Later posts fix them in groups.
WCAG references are for orientation only. Verify each against the current WCAG text before publishing.

| ID | Where | Flaw | Likely WCAG criterion (verify) | Fixed in post |
|----|-------|------|-------------------------------|---------------|
| A01 | app.html | No landmarks (header, nav, main) | 1.3.1, 2.4.1 | 2 |
| A02 | app.html | No skip link | 2.4.1 | 2 |
| A03 | app.html | Nav items are clickable divs (not focusable, no role) | 2.1.1, 4.1.2 | 2 |
| A04 | app.html | Icon buttons have no accessible name | 4.1.2, 1.1.1 | 2 |
| A05 | accounts.html, login.html | Heading levels skip (h1 to h4); login uses h3 only | 1.3.1, 2.4.6 | 2 |
| A06 | login.html, transfer.html | Inputs rely on placeholders, no labels | 1.3.1, 3.3.2 | 3 |
| A07 | login.html | Password field is type="text" | Best practice | 3 |
| A08 | login.html, transfer.html | Submit controls are divs (Enter key does nothing) | 2.1.1, 4.1.2 | 3 |
| A09 | login.html | Error is a red "!" only | 1.4.1, 3.3.1 | 3 |
| A10 | transfer.html | Invalid state is a red border only; no text, no aria-invalid | 1.4.1, 3.3.1 | 3 |
| A11 | styles.scss | Focus outline removed globally | 2.4.7 | 4 |
| A12 | app.routes.ts, index.html | Page title never changes; focus not moved on navigation | 2.4.2 | 4 |
| A13 | transfer.html | Toast not announced to screen readers | 4.1.3 | 5 |
| A14 | accounts.html | Table built from divs, no table semantics | 1.3.1 | 7 |
| A15 | accounts.html | Sortable header is a div: no keyboard access, no aria-sort | 2.1.1, 4.1.2 | 7 |
| A16 | accounts.html | Credits/debits shown by color only | 1.4.1 | 7 |
| A17 | styles.scss | Low-contrast text (.muted, .nav-item, placeholders, icons) | 1.4.3, 1.4.11 | 8 |
| A18 | styles.scss | No reduced-motion handling; fixed px sizing (check zoom/reflow) | 1.4.4, 1.4.10 | 8 |
| A19 | index.html | `<html>` has no `lang` attribute | 3.1.1 | 2 |

## Status

- **Fixed in Post 2 (tag `post-02-after`):** A01, A02, A03, A04, A05, A19.
- Remaining items are fixed in the posts named in the table above.
- Note: the bell and gear buttons are now named but have no behavior yet. They are placeholders until a later post.
