# @robertoattanasio/icons

My own marks as SVG components that follow `currentColor`. Public package on npm.

## Shared rules

What every package shares is written once, in `node_modules/@robertoattanasio/tools/docs/`: [code.md](./node_modules/@robertoattanasio/tools/docs/code.md), [package.md](./node_modules/@robertoattanasio/tools/docs/package.md), [release.md](./node_modules/@robertoattanasio/tools/docs/release.md). Read them first. Below, only what is true in this package.

## Structure

```
index.ts                 the barrel
src/
  icon-<mark>.tsx        an icon
  icon-<mark>.type.ts    its props
docs/
  icon-<mark>.md
playground/              the icons on a page, light and dark: npm run playground
  components/
    icon-<mark>-demo.tsx
```

## Conventions

- One icon per file, named `Icon<Mark>`.
- `icon-<mark>.type.ts` exports `Icon<Mark>OwnProps` (`title`) and `Icon<Mark>Props` (SVG props without the own ones, plus the own ones).
- Every icon renders an `<svg>` with `viewBox="0 0 24 24"` and a margin of 2 around the mark, `width={24}`, `role="img"`, `aria-label={title}`, `fill="currentColor"`, then `{...rest}`.
- `title` defaults to the name of the mark.
- No dependencies.

## Adding an icon

1. `src/icon-<mark>.tsx` and `src/icon-<mark>.type.ts`, copied from an existing icon.
2. Export it, and its types, from `index.ts`.
3. `docs/icon-<mark>.md`, same layout as the others.
4. Link it under API in `README.md`.
5. `playground/components/icon-<mark>-demo.tsx`, rendered in `playground/playground.tsx`.
6. `npm run ts:check`.
