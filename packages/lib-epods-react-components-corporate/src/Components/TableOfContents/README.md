# TableOfContents

## Design

For the UX design behind the `TableOfContents` component, please refer to the design specifications in the Corporate UI Kit, [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/branch/BqeLd8l9X4Uhu9xcTM3lw7/Corporate-UI-Kit-2--beta-?node-id=17485-532&p=f&m=dev). The component is designed to display hierarchical navigation structures such as documentation sections or content outlines.

## Features

The `TableOfContents` component renders a keyboard-accessible tree structure that supports:

- Nested hierarchical items
- Expand / collapse behavior
- Keyboard navigation
- Focus management
- Active element highlighting
- Programmatic navigation via `activeElementId`

It is useful for documentation sidebars, page outlines, or structured navigation menus.

## Props

Below are the primary props available for the `TableOfContents` component:

| Property          | Type                       | Default  | Description                                                                                      |
| ----------------- | -------------------------- | -------- | ------------------------------------------------------------------------------------------------ |
| `items`           | `TreeNode[]`               | required | Defines the hierarchical structure of the table of contents.                                     |
| `activeElementId` | `string`                   | optional | The id of the currently active element. The component will expand its parent nodes and focus it. |
| `onNavigate`      | `(item: FlatNode) => void` | optional | Callback triggered when a navigation item is selected. Allows custom navigation logic.           |

## Example

```tsx
<TableOfContents
  items={DATA}
  activeElementId="id2"
  onNavigate={(item) => {
    console.log(item.label);
  }}
/>
```
