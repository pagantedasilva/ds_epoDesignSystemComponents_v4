# Input

## Design

For the UX design behind the `Input` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=2130-1601&p=f&m=dev).

## Features

The `Input` component is used to capture user text input. It supports various states such as disabled, error, positive or autoComplete. Inputs can be used as standalone fields or within forms and layouts.

## Props

Below are the primary props available for the `Input` component:

## InputProps

| Property           | Type                                          | Default     | Description                                                        |
| ------------------ | --------------------------------------------- | ----------- | ------------------------------------------------------------------ |
| `disabled`         | `boolean`                                     | `false`     | Renders the input in a disabled mode.                              |
| `disableFocusRing` | `boolean`                                     | `false`     | Disables the focus ring (useful for complex composite components). |
| `placeholder`      | `string`                                      | -           | Placeholder text for the input.                                    |
| `positive`         | `boolean`                                     | `false`     | Renders the input in a positive (success) state.                   |
| `error`            | `boolean`                                     | `false`     | Renders the input in an error state.                               |
| `type`             | `'text' \| 'number' \| 'password' \| 'color'` | `'text'`    | Sets the `type` attribute for the input element.                   |
| `clearOnEscape`    | `boolean`                                     | `false`     | Clears the input when the Escape key is pressed.                   |
| `pattern`          | `string`                                      | `undefined` | Regex pattern for validation on form submission.                   |
| `required`         | `boolean`                                     | `false`     | Marks the input as required.                                       |
| `autoComplete`     | `string`                                      | `'off'`     | Suggests whether the browser should offer auto-completion.         |
| `autoFocus`        | `boolean`                                     | `false`     | Automatically focuses the input on mount.                          |
| `max`              | `number`                                      | `undefined` | Maximum value (for `type="number"`).                               |
| `maxLength`        | `number`                                      | `undefined` | Maximum number of characters allowed.                              |
| `min`              | `number`                                      | `undefined` | Minimum value (for `type="number"`).                               |

### Events

| Event        | Type              | Description                         |
| ------------ | ----------------- | ----------------------------------- |
| `onFocus`    | `(event) => void` | Fired when the input gains focus.   |
| `onBlur`     | `(event) => void` | Fired when the input loses focus.   |
| `onChange`   | `(event) => void` | Fired when the input value changes. |
| `onKeyDown`  | `(event) => void` | Fired on key down event.            |
| `onKeyPress` | `(event) => void` | Fired on key press event.           |
| `onKeyUp`    | `(event) => void` | Fired on key up event.              |
