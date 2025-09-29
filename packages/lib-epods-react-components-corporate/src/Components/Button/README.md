# Button

## Design

For the UX design behind the `Button` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=4726-2179&m=dev).

## Features

The `Button` component is highly versatile and atomic, making it suitable for a wide range of use cases.

## Props

Below are the primary props available for the `Button` component:

| Property     | Type                                                                          | Default  | Description                                                                              |
| ------------ | ----------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------- |
| `iconBefore` | `string`                                                                      | optional | Accepts an icon name as a string and renders it before the text label using `<MIcon />`. |
| `iconAfter`  | `string`                                                                      | optional | Accepts an icon name as a string and renders it after the text label using `<MIcon />`.  |
| `size`       | `small`, `medium`, `large`                                                    | optional | Sets the size of the `Button` based on the provided value.                               |
| `shape`      | `circular`, `rounded`, `first`, `last`                                        | optional | Sets the shape of the `Button` based on the provided value.                              |
| `theme`      | `primary`, `secondary`, `tertiary`, `minimal`, `inverted`, `minimal-inverted` | optional | Sets the visual theme of the `Button` based on the provided value.                       |
