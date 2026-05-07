---
name: shared-component
description: Use when adding or updating a reusable UI component under src/components in this React18 + MobX + Ant Design + Vite project, including Storybook stories, styling, and project-specific conventions.
---

# Shared Component

Use this skill when the task is to create or update a reusable component in `src/components`.

## Scope

- Create or update files only under `src/components` unless the component requires small supporting edits elsewhere.
- Prefer reusable, presentation-focused components.
- Do not put route page code into `src/components`.

## Project Rules

- Tech stack: React 18, TypeScript, Ant Design, Tailwind CSS, Less.
- Import app code with `@/`.
- Keep components compatible with Storybook.
- If the component is intended for reuse, avoid coupling it directly to router, page-local state, or page-local stores unless the user explicitly asks for it.

## Required Workflow

1. Inspect `src/components` for existing naming and story patterns.
2. Create or update the component in `src/components`.
3. If the component is reusable, add or update `*.stories.tsx` beside the component so Storybook can show it.
4. If styling is non-trivial, prefer Tailwind utility classes first; use Less only when shared styles or more complex selectors are justified.
5. If the component needs examples, expose at least one realistic story state.
6. Run validation that fits the change:
   - `npm run typecheck`
   - `npm run build-storybook` when stories were added or changed

## Component Placement

- Single component file is acceptable for small components.
- If the component grows, prefer:
  - `src/components/ComponentName.tsx`
  - `src/components/ComponentName.stories.tsx`
- If a component needs internal helpers, create a subdirectory only when the file count justifies it.

## Storybook Rule

- Storybook auto-collects `src/components/**/*.stories.tsx`.
- Keep stories independent and previewable in isolation.
- If the component needs providers, add them in the story with local decorators unless the provider is already global in `.storybook/preview.tsx`.

## Do Not

- Do not add page routes for a shared component.
- Do not mix business page fetching logic into a base component unless explicitly required.
- Do not skip the story for a reusable visual component.
