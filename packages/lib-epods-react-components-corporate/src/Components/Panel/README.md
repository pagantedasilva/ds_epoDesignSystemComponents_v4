# Panel

## Design

For the UX design of the `Panel` component, please refer to the [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=6609-2274&t=4b7JRAEJeMBHkPh3-0).

## Purpose

The `Panel` component is used as part of an `Accordion` to display content that can be expanded or collapsed. It supports a header, icon, content settings.

---

## Props

### `PanelProps`

| Prop                | Type                          | Default           | Description                                          |
| ------------------- | ----------------------------- | ----------------- | ---------------------------------------------------- |
| `headerIcon`        | `string`                      | `'devices_other'` | Icon displayed in the panel header.                  |
| `title`             | `React.ReactNode`             | `'Panel header'`  | Panel header title.                                  |
| `hideSectionBorder` | `boolean`                     | `'false'`         | Determines hide panel section borders or not.        |
| `children`          | `React.ReactNode`             | —                 | Content displayed inside the panel.                  |
| `size`              | `'default'` \| `'compact'`    | `'default'`       | Panel size.                                          |
| `onChange`          | `(expanded: boolean) => void` | —                 | Callback triggered when the expansion state changes. |

---

## Features

- The panel can also be controlled by an external `Accordion` component.

---

## Example

```tsx
<Panel
  title="Details"
  headerIcon="info"
  size="compact"
  rounded="rounded"
>
  <Text>This is the panel content</Text>
</Panel>

## Related Components

**Accordion** — a container for a group of panels.

**StatefulPanel** — a counterpart of `Panel` that manages its own expanded/collapsed state.

```
