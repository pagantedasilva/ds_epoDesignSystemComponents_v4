# IconButton

## Design

For the UX design behind the `IconButton` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=43-42300&p=f&m=dev).

## Features

The `IconButton` component functions similarly to the `Button` component, with the key difference being that it does not include label text or the `iconBefore` and `iconAfter` props.

## Props

Most props are inherited from the parent `Button` component. Below are the primary props for the `IconButton`:

| Property | Type                                                                          | Default  | Description                                                            |
| -------- | ----------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------- |
| `icon`   | `string`                                                                      | required | Accepts an icon name as a string and renders it using `<MIcon />`.     |
| `size`   | `tiny`, `small`, `medium`, `large`                                            | optional | Sets the size of the `IconButton` based on the provided value.         |
| `shape`  | `circular`, `rounded`, `first`, `last`                                        | optional | Sets the shape of the `IconButton` based on the provided value.        |
| `theme`  | `primary`, `secondary`, `tertiary`, `minimal`, `inverted`, `minimal-inverted` | optional | Sets the visual theme of the `IconButton` based on the provided value. |
