# @robertoattanasio/icons

My own marks as SVG components that follow `currentColor`.

Private package, published on GitHub Packages.

## Install

The `@robertoattanasio` scope is served by GitHub Packages. Set it once per machine in `~/.npmrc`, with a GitHub token that has the `read:packages` scope:

```ini
@robertoattanasio:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=<token>
```

Then install it:

```sh
npm install @robertoattanasio/icons
```

## Usage

```tsx
import { IconR } from "@robertoattanasio/icons";

<IconR width={48} className="text-primary" />;
```

Every icon takes the props of an `<svg>` and a `title`, used as its accessible name.

| Icon          | Mark        |
| ------------- | ----------- |
| `IconMargo`   | margo-ui    |
| `IconR`       | my monogram |
| `IconStealer` | stealer     |

## Scripts

| Script                  | Description                             |
| ----------------------- | --------------------------------------- |
| `npm run dev`           | Recompile on every change               |
| `npm run build`         | Compile `src` into `dist`               |
| `npm run ts:check`      | Type-check the package                  |
| `npm run build:release` | Check, build, publish and push the tags |

## Releasing

```sh
npx changeset
npx changeset version
git commit -am "Release x.y.z"
npm run build:release
```

`npx changeset` describes the change, `npx changeset version` applies it to the version and the changelog.

Publishing needs the token in `~/.npmrc` to have the `write:packages` scope.
