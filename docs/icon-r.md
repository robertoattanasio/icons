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

- Renders an `<svg>` with `role="img"`, `fill="currentColor"` and `width={24}`, on a 24×24 `viewBox` with a margin of 2 around the mark, so it sits level with the icons of a set such as Lucide.
- Takes the color of the text around it.
- Any prop, `width` and `fill` included, overrides the default.

## Example

```tsx
<IconR style={{ color: "white" }} />
<IconR width={64} title="Home" />
```
