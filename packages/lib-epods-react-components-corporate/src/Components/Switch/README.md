# Switch

## Design

For the UX design of the `Switch` component, please refer to the [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=2477-3368&m=dev).

## Purpose

The `Switch` component allows users to toggle between two states — “on” and “off”.  
It’s typically used for settings, preferences, or feature toggles where immediate state change is desirable.

---

## Props

### `SwitchProps`

| Prop             | Type                                               | Default  | Description                                                  |
| ---------------- | -------------------------------------------------- | -------- | ------------------------------------------------------------ |
| `disabled`       | `boolean`                                          | `false`  | Renders the component in a disabled state.                   |
| `error`          | `boolean`                                          | `false`  | Displays the switch in an error state.                       |
| `labelPlacement` | `'left' \| 'right'`                                | `'left'` | Determines how to position the label relative to the toggle. |
| `children`       | `string`                                           | —        | Label text displayed next to the switch.                     |
| `autoFocus`      | `boolean`                                          | `false`  | Automatically focuses the component on mount.                |
| `required`       | `boolean`                                          | `false`  | Marks the switch as a required input.                        |
| `checked`        | `boolean`                                          | `false`  | Sets whether the switch is initially checked (on).           |
| `onChange`       | `(e: React.ChangeEvent<HTMLInputElement>) => void` | —        | Callback triggered when the switch state changes.            |

---

## Features

- Supports `left` or `right` label placement for better layout flexibility.
- Follows accessibility best practices for toggles.
- Integrates with form validation (`error`, `required`).
- Can be controlled or uncontrolled.

---

## Example

```tsx
export default function Example() {
  const [checked, setChecked] = React.useState(false);

  return (
    <Switch labelPlacement="left" checked={checked} onChange={(e) => setChecked(e.target.checked)}>
      Enable notifications
    </Switch>
  );
}
```
