# @robertoattanasio/icons

My own marks as SVG components that follow `currentColor`. Private package on GitHub Packages.

## Docs

- [README.md](./README.md): install, links to the docs.
- [docs/](./docs/): one file per icon, plus [scripts.md](./docs/scripts.md) and [release.md](./docs/release.md).

Read the relevant doc before changing the package. When the package changes, update its doc in the same change.

## Structure

```
src/
  index.ts
  components/<name_snake_case>/<name_snake_case>.tsx
  components/<name_snake_case>/type.ts
docs/
  <name-kebab-case>.md
```

## Conventions

- One icon per folder, named `Icon<Mark>`.
- `type.ts` exports `Icon<Mark>OwnProps` (`title`) and `Icon<Mark>Props` (SVG props without the own ones, plus the own ones).
- Every icon renders an `<svg>` with `viewBox` cropped to the mark, `width={32}`, `role="img"`, `aria-label={title}`, `fill="currentColor"`, then `{...rest}`.
- `title` defaults to the name of the mark.
- Every icon and both its types are exported by name from `src/index.ts`.
- Relative imports end in `.js`.
- React is a peer dependency. No other dependencies.
- No comments in the code unless asked.

## Adding an icon

1. `src/components/icon_<mark>/icon_<mark>.tsx` and `type.ts`, copied from an existing icon.
2. Export it, and its types, from `src/index.ts`.
3. `docs/icon-<mark>.md`, same layout as the others.
4. Link it under API in `README.md`.
5. `npm run ts:check`.
