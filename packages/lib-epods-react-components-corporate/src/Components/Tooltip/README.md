# ToolTip

## Design

For the UX design behind the `ToolTip` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=2139-3825&p=f&m=dev).

## Features

The `ToolTip` component is used to provide contextual information or guidance related to a specific UI element. It supports customizable placement, accessibility enhancements like focus lock and return focus, and flexible content rendering.

## Props

Below are the primary props available for the `ToolTip` component:

| Name                | Type                                               | Default | Description                                                    |
| ------------------- | -------------------------------------------------- | ------- | -------------------------------------------------------------- |
| `placement`         | `"top" \| "bottom" \| "left" \| "right" \| "auto"` | `auto`  | Controls how to position the popover relative to the target.   |
| `content`           | `ReactNode`                                        | —       | The content of the tooltip.                                    |
| `renderAll`         | `boolean`                                          | `false` | Renders all content for SEO purposes regardless of visibility. |
| `onMouseEnterDelay` | `number`                                           | —       | Delay in milliseconds before tooltip appears on hover.         |
| `onMouseLeaveDelay` | `number`                                           | —       | Delay in milliseconds before tooltip disappears after hover.   |

## Events

| Event     | Type        | Description                             |
| --------- | ----------- | --------------------------------------- |
| `onBlur`  | `() => any` | Called when the tooltip loses focus.    |
| `onFocus` | `() => any` | Called when the tooltip receives focus. |
| `onOpen`  | `() => any` | Called when the tooltip is opened.      |
| `onClose` | `() => any` | Called when the tooltip is closed.      |
