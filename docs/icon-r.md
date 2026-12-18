# IconR

The Roberto Attanasio mark.

## Signature

```ts
IconR(props: IconRProps): JSX.Element
```

| Prop      | Type                      | Default               |                                           |
| --------- | ------------------------- | --------------------- | ----------------------------------------- |
| `title`   | `string`                  | `"Roberto Attanasio"` | the accessible name (`aria-label`)        |
| `...rest` | `SVGProps<SVGSVGElement>` |                       | spread on the `<svg>`, after the defaults |

Types: `IconRProps`, `IconROwnProps`.

## Behavior

- Renders an `<svg>` with `role="img"`, `fill="currentColor"` and `width={32}`. The height follows the aspect ratio of the `viewBox`.
- Takes the color of the text around it.
- Any prop, `width` and `fill` included, overrides the default.

## Example

```tsx
<IconR width={24} style={{ color: "white" }} />
<IconR width={64} title="Home" />
```
