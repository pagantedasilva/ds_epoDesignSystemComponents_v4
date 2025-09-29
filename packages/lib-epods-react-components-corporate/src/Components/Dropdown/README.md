# Dropdown

## Design

For the UX design behind the `Dropdown` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=2005-9947&p=f&m=dev).

## Features

The `Dropdown` component opens when the built-in input is clicked. It supports grouped and ungrouped options. Example:

```typescript
const options = {
  __ungrouped: [{ id: 'Black', label: 'Black', color: '#000000' }],
  Blueish: [
    { id: 'AliceBlue', label: 'AliceBlue', color: '#F0F8FF' },
    { id: 'Aqua', label: 'Aqua', color: '#00FFFF' },
    { id: 'Aquamarine', label: 'Aquamarine', color: '#7FFFD4' },
  ],
  Whiteish: [
    { id: 'AntiqueWhite', label: 'AntiqueWhite', color: '#FAEBD7' },
    { id: 'Azure', label: 'Azure', color: '#F0FFFF' },
    { id: 'Beige', label: 'Beige', color: '#F5F5DC' },
  ],
};
```

The component also supports different `type` values that modify its appearance and behavior.

## Props

Below are the primary props available for the `Dropdown` component:

| Property   | Type                                                                                                             | Default  | Description                                                     |
| ---------- | ---------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------- |
| `size`     | `dense`, `regular`                                                                                               | required | Determines the spacing of the dropdown items.                   |
| `type`     | `simple`, `selectable`, `icon`                                                                                   | required | Defines the visual style and interaction model of the dropdown. |
| `options`  | [Options](https://github.com/uber/baseweb/blob/v13.0.0/src/select/types.ts#L36)                                  | optional | Sets the options to be displayed in the dropdown.               |
| `value`    | [Value](https://github.com/uber/baseweb/blob/v13.0.0/src/select/types.ts#L30)                                    | optional | Sets the currently selected dropdown item value.                |
| `onChange` | (params: [OnChangeParams](https://github.com/uber/baseweb/blob/v13.0.0/src/select/types.ts#L38-L42) ) => unknown | optional | Callback fired when the selected value is changed.              |
