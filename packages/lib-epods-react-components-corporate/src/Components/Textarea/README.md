# Textarea

## Design

For the UX design behind the `Textarea` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2.0.0?node-id=4580-16144&t=B2wfK8Fbnpyv8Gzg-0).

## Features

The `Textarea` component is used to capture multi-line user text input. It supports states such as disabled, error and required. The textarea is resizable vertically by default and has no hover effect in the corporate theme. Use it together with the `FormControl` component to provide a label and a helper/hint message, as those are not part of the `Textarea` itself.

## Props

Below are the primary props available for the `Textarea` component:

## TextareaProps

| Property      | Type      | Default     | Description                                   |
| ------------- | --------- | ----------- | --------------------------------------------- |
| `disabled`    | `boolean` | `false`     | Renders the textarea in a disabled mode.      |
| `error`       | `boolean` | `false`     | Renders the textarea in an error state.       |
| `required`    | `boolean` | `false`     | Marks the textarea as required.               |
| `placeholder` | `string`  | -           | Placeholder text for the textarea.            |
| `resizable`   | `boolean` | `true`      | Allows the textarea to be resized vertically. |
| `autoFocus`   | `boolean` | `false`     | Automatically focuses the textarea on mount.  |
| `value`       | `string`  | `undefined` | The controlled value of the textarea.         |
| `name`        | `string`  | `undefined` | The `name` attribute of the textarea element. |
| `maxLength`   | `number`  | `undefined` | Maximum number of characters allowed.         |

### Events

| Event        | Type              | Description                            |
| ------------ | ----------------- | -------------------------------------- |
| `onFocus`    | `(event) => void` | Fired when the textarea gains focus.   |
| `onBlur`     | `(event) => void` | Fired when the textarea loses focus.   |
| `onChange`   | `(event) => void` | Fired when the textarea value changes. |
| `onKeyDown`  | `(event) => void` | Fired on key down event.               |
| `onKeyPress` | `(event) => void` | Fired on key press event.              |
| `onKeyUp`    | `(event) => void` | Fired on key up event.                 |
