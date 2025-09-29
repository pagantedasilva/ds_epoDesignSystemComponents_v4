# Chip

## Design

For the UX design behind the `Chip` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=2087-1132&p=f&m=dev).

## Features

The `Chip` component is used to highlight or categorize content. It supports different sizes, themes, and optional removable behavior. Tags can be interactive or static depending on the use case.

The component also supports different `type` values that modify its appearance and behavior.

There is also a simplified version of the `Chip` component called `GhostChip`, which does not contain any logic and is used solely for displaying content.

## Props

Below are the primary props available for the `Chip` component:

## ChipProps

| Property      | Type                                                                   | Default  | Description                                                                                                                                                                          |
| ------------- | ---------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `children`    | `React.ReactNode`                                                      | optional | Content to be displayed inside the chip.                                                                                                                                             |
| `theme`       | `'light'` \| `'dark'`                                                  | optional | Sets the color theme of the chip.                                                                                                                                                    |
| `size`        | `'tiny'` \| `'small'` \| `'medium'`                                    | optional | Controls the chip's size and corresponding paddings/font sizes.                                                                                                                      |
| `isDeletable` | `boolean`                                                              | `false`  | If `true`, a delete (close) icon is shown.                                                                                                                                           |
| `iconAfter`   | `string`                                                               | optional | Renders an icon after the chip's text.                                                                                                                                               |
| `iconBefore`  | `string`                                                               | optional | Renders an icon before the chip's text.                                                                                                                                              |
| `isTruncated` | `boolean`                                                              | optional | Define if Chip conntent will be truncated after reaching maximum size of 180px.                                                                                                      |
| `isDisabled`  | `boolean`                                                              | `false`  | Disables user interaction and applies a disabled style.                                                                                                                              |
| `onClick`     | `(event: Event \| React.SyntheticEvent<HTMLButtonElement>) => unknown` | `null`   | Callback function triggered when the chip or close button is clicked. If it has isDeletable state, triggered by the close button, otherwise by the chip body.                        |
| `onKeyDown`   | `(event: Event \| React.SyntheticEvent<HTMLButtonElement>) => unknown` | `null`   | Callback function triggered when a key is pressed while the chip or close button is focused. If it has isDeletable state, triggered by the close button, otherwise by the chip body. |

## `GhostChipProps`

| Property   | Type                                | Default  | Description                              |
| ---------- | ----------------------------------- | -------- | ---------------------------------------- |
| `size`     | `'tiny'` \| `'small'` \| `'medium'` | optional | Determines the size of the ghost chip.   |
| `children` | `React.ReactNode`                   | optional | Content to be displayed inside the chip. |

## Note

The Chip component will be focusable only if it is `isDeletable` or at least one event callback was passed as a prop otherwise it will not be a `button` and can't be focusable;
