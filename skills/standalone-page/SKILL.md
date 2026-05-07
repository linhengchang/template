---
name: standalone-page
description: Use when adding or updating a page that should not render inside the default AppLayout, such as login, callback, landing, print, fullscreen, embed, or public pages, including top-level route registration and guard decisions.
---

# Standalone Page

Use this skill when the user wants a new page that is intentionally outside the default `AppLayout`.

Typical examples:

- login
- SSO callback
- token callback
- landing page
- fullscreen workspace
- print/export page
- embedded/public page

## Files To Inspect First

- `src/router/routes.tsx`
- existing standalone pages in `src/pages/login` and `src/pages/NotFoundPage.tsx`
- `src/router/RouteGuard.tsx`

## Required Workflow

1. Create the page under `src/pages/<page-name>/` or as a top-level page file when it is extremely small.
2. Export it as the default component.
3. Register it in `src/router/routes.tsx` as a top-level route, not as a child of the `/` layout branch.
4. Decide whether it should be wrapped by `RouteGuard`:
   - `publicOnly` for pages like login
   - guarded for special authenticated standalone pages
   - unguarded only when the page is intentionally public
5. Keep the page self-contained. It should not rely on `AppLayout`.
6. If the page includes reusable UI, extract that UI into `src/components`.
7. Validate with:
   - `npm run typecheck`
   - `npm run build`

## Routing Rule

- Standalone pages must be declared as siblings of `/login`, `/`, and `*`, not nested under `/`.
- If the page is meant to be full-screen, own the full viewport in the page component itself.

## Guard Guidance

- For auth-related pages, reuse the current redirect and token-login behavior where appropriate.
- For callback pages, avoid premature redirects before required token or state handling completes.

## Do Not

- Do not add the page to `AppLayout` children.
- Do not add it to the left menu unless the user explicitly wants a navigation entry that leads to a standalone route.
- Do not copy the layout shell into the page.
