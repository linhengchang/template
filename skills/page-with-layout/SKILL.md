---
name: page-with-layout
description: Use when adding or updating a new business page that should render inside the default AppLayout, including route registration, optional menu entry, lazy loading, and page-level structure in this project.
---

# Page With Layout

Use this skill when the task is to create a page that should render inside the default shell layout:

- top header
- left menu
- right content area
- footer

In this project that means the page belongs under the `/` route tree and renders inside `AppLayout`.

## Files To Inspect First

- `src/router/routes.tsx`
- `src/layouts/AppLayout.tsx`
- existing examples under `src/pages`

## Required Workflow

1. Create the page under `src/pages/<page-name>/`.
2. Export the page as the default component.
3. Register it in `src/router/routes.tsx` using `lazy(...)`.
4. Add it as a child route under the `/` route tree so it renders inside `AppLayout`.
5. If the page should appear in the left menu, update the menu config in `src/layouts/AppLayout.tsx`.
6. Keep the page focused on page composition. Pull reusable UI out to `src/components` when it is likely to be reused.
7. Validate with:
   - `npm run typecheck`
   - `npm run build`

## Page Conventions

- Use `src/pages/<feature>/<FeaturePage>.tsx` for non-trivial pages.
- Prefer route-level lazy loading.
- If the page contains heavy UI blocks such as `Table`, `DatePicker`, `Upload`, `Modal`, or charting, consider interaction-driven or section-level lazy loading.
- Keep layout assumptions aligned with `AppLayout`; do not duplicate top-level shell code inside the page.

## Routing Rule

- Pages that belong to the normal authenticated app should stay inside the guarded `/` route branch.
- The page should not create its own full-screen shell if it is intended to live inside the app layout.

## Do Not

- Do not place layout pages under `src/components`.
- Do not add a standalone top-level route unless the user explicitly says the page should not use the layout.
- Do not forget menu sync when the page needs navigation exposure.
