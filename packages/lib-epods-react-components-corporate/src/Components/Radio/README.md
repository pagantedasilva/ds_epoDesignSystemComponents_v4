# RadioGroup

## Design

For the UX design behind the `RadioGroup` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=2241-17128&p=f&m=dev).

## Features

The `RadioGroup` component is used to group related radio buttons and manage their state. It supports vertical or horizontal alignment, disabled and error states, and can be marked as required.

Radio buttons are passed as `children`, allowing full flexibility in how each option is rendered.

## Props

### `RadioGroupProps`

| Property    | Type                           | Default      | Description                                              |
| ----------- | ------------------------------ | ------------ | -------------------------------------------------------- |
| `disabled`  | `boolean`                      | `false`      | Renders the radio group in a disabled mode.              |
| `error`     | `boolean`                      | `false`      | Renders the component in an error state.                 |
| `required`  | `boolean`                      | `false`      | Marks the component as required.                         |
| `align`     | `'horizontal'` \| `'vertical'` | `'vertical'` | Controls the direction of radio button layout.           |
| `children`  | `React.ReactNode`              | -            | The radio buttons to be rendered inside the group.       |
| `autoFocus` | `boolean`                      | `false`      | Automatically focuses the group when mounted.            |
| `value`     | `string`                       | `undefined`  | The selected value (used for controlled input behavior). |
