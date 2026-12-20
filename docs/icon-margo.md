# IconMargo

The Margo UI mark.

## Signature

```ts
IconMargo(props: IconMargoProps): JSX.Element
```

| Prop      | Type                      | Default      |                                           |
| --------- | ------------------------- | ------------ | ----------------------------------------- |
| `title`   | `string`                  | `"Margo UI"` | the accessible name (`aria-label`)        |
| `...rest` | `SVGProps<SVGSVGElement>` |              | spread on the `<svg>`, after the defaults |

Types: `IconMargoProps`, `IconMargoOwnProps`.

## Behavior

- Renders an `<svg>` with `role="img"`, `fill="currentColor"` and `width={24}`, on a 24×24 `viewBox` with a margin of 2 around the mark, so it sits level with the icons of a set such as Lucide.
- Takes the color of the text around it.
- Any prop, `width` and `fill` included, overrides the default.

## Example

```tsx
<IconMargo style={{ color: "white" }} />
<IconMargo width={64} title="Margo UI documentation" />
```
