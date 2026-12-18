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

- Renders an `<svg>` with `role="img"`, `fill="currentColor"` and `width={32}`. The height follows the aspect ratio of the `viewBox`.
- Takes the color of the text around it.
- Any prop, `width` and `fill` included, overrides the default.

## Example

```tsx
<IconMargo width={24} style={{ color: "white" }} />
<IconMargo width={64} title="Margo UI documentation" />
```
