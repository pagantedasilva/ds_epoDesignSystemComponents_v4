# Snackbar

The `Snackbar` component is used to display brief feedback messages to the user. It supports customizable text, links, themes, auto-hide durations, focus handling, and more.

## Props

| Property           | Type                                              | Default     | Description                                                                                             |
| ------------------ | ------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------- |
| `theme`            | `'positive' \| 'info' \| 'warning' \| 'negative'` | `'info'`    | Defines the colour code for the feedback variant.                                                       |
| `autoHideDuration` | `number`                                          | `undefined` | The number of milliseconds before the Snackbar automatically dismisses. Setting `0` disables auto-hide. |
| `text`             | `string`                                          | `undefined` | Main text displayed inside the Snackbar.                                                                |
| `link`             | `{ text: string; url: string }`                   | `undefined` | Optional link displayed after the text.                                                                 |
| `multiline`        | `boolean`                                         | `false`     | Render text in multiline or not (render as truncated).                                                  |
| `autoFocus`        | `boolean`                                         | `true`      | If true, focuses the Snackbar when it appears.                                                          |
| `onClose`          | `() => void`                                      | `undefined` | Callback function called when the Snackbar closes.                                                      |
| `onFocus`          | `(event) => void`                                 | `undefined` | Callback function called when the Snackbar receives focus.                                              |
| `onMouseEnter`     | `(event) => void`                                 | `undefined` | Callback function called on mouse enter.                                                                |
| `onMouseLeave`     | `(event) => void`                                 | `undefined` | Callback function called on mouse leave.                                                                |

## Example

```tsx
<Snackbar
  theme="info"
  text="Data saved successfully"
  link={{ text: 'Undo', url: '#' }}
  autoHideDuration={5000}
  autoFocus
  onClose={() => console.log('Snackbar closed')}
>
  <span>Optional children element</span>
</Snackbar>
```
