# IconStealer

The Stealer mark.

## Signature

```ts
IconStealer(props: IconStealerProps): JSX.Element
```

| Prop      | Type                      | Default     |                                           |
| --------- | ------------------------- | ----------- | ----------------------------------------- |
| `title`   | `string`                  | `"Stealer"` | the accessible name (`aria-label`)        |
| `...rest` | `SVGProps<SVGSVGElement>` |             | spread on the `<svg>`, after the defaults |

Types: `IconStealerProps`, `IconStealerOwnProps`.

## Behavior

- Renders an `<svg>` with `role="img"`, `fill="currentColor"` and `width={32}`. The height follows the aspect ratio of the `viewBox`.
- Takes the color of the text around it.
- Any prop, `width` and `fill` included, overrides the default.

## Example

```tsx
<IconStealer width={24} style={{ color: "white" }} />
<IconStealer width={64} title="Download Stealer" />
```
