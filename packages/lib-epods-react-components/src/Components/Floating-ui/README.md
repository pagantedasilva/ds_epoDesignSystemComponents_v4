## Overview

The **Floating UI** library makes it easy to position and control floating elements in your React applications. Design System builds on this foundation, providing ready-to-use components that handle positioning, screen‐space adjustments, and custom styling.

For full details on the underlying library, see the [official Floating UI React documentation](https://floating-ui.com/docs/react).

---

## Components

| Component                | Description                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| **FloatingDropdownMenu** | A static “three-dots” dropdown menu with context-aware positioning and extensive style overrides.   |
| **FloatingContextMenu**  | A right-click context menu that opens within a specified area, auto-positioned to fit the viewport. |
| **FloatingListMenu**     | A standalone list menu (currently under development).                                               |

---

## Usage

### 1. FloatingDropdownMenu

Use this component to render a dropdown menu anchored to any button or element.

#### Required Props

- `items: IMenuItem[]`  
  Array of items (and nested sub-items) to display in the menu.
- `buttonComponent: string | React.ReactNode`  
  The element that triggers the menu (e.g. a `<Button>` with icons).
- `onClick: (item: IMenuItem) => void`  
  Callback that receives the selected item when clicked.

#### Example

```tsx
import { FloatingDropdownMenu } from '@epo/epods-react-components/lib/Components/Floating-ui';
import { Button } from '@epo/epods-react-components';

export const DropdownButton = () => {
  const items = generateNestedList(itemsPerLevel, numberOfItems, exampleContentGenerator);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className={css(cardClass)}>
        <h3>Floating Dropdown Menu</h3>

        <FloatingDropdownMenu
          items={items}
          buttonComponent={
            <Button iconBefore="mode_edit" iconAfter="keyboard_arrow_down" size="default" aria-label="Edit" />
          }
          onClick={(selectedItem) => {
            console.log('Selected:', selectedItem);
          }}
        />
      </div>
    </div>
  );
};
```

---

### 2. FloatingContextMenu

Render a context menu that appears on right-click within a container.

#### Required Props

- `items: IMenuItem[]`  
  Array of items (and nested sub-items) to display.
- `onClick: (item: IMenuItem) => void`  
  Callback for item selection.
- `menuProps: BindMenuProps`  
  Positioning and style props from the `useContextMenu` hook.
- `closeContextMenu: () => void`  
  Function to close the menu (managed by the hook).

> **Note:** You must use the Design System’s `useContextMenu` hook— or implement your own state management—to control the menu’s open/close state.

#### Example

```tsx
import { FloatingContextMenu, useContextMenu } from '@epo/epods-react-components/lib/Components/Floating-ui';

export const ContextMenu = () => {
  const [css] = useStyletron();
  const items = generateNestedList(itemsPerLevel, numberOfItems, exampleContentGenerator);

  // Provides `menuProps`, an `onContextMenu` handler, and `closeContextMenu`
  const { menuProps, onContextMenu, closeContextMenu } = useContextMenu();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className={css(cardClass)} onContextMenu={onContextMenu}>
        <h3>Floating Context Menu</h3>
        <p>Right-click inside this card to open the menu.</p>

        <FloatingContextMenu
          items={items}
          onClick={(selectedItem) => {
            console.log('Selected:', selectedItem);
          }}
          menuProps={menuProps}
          closeContextMenu={closeContextMenu}
        />
      </div>
    </div>
  );
};
```

---

### 3. FloatingListMenu

A basic standalone list menu component. Ideal for cases where you need a simple, floating list without an external trigger.

#### Required Props

- `items: MenuItem[]`  
  Array of items (and nested sub-items) to display.
- `onClick: (item: MenuItem) => void`  
  Callback for item selection.

#### Example

```tsx
import { FloatingListMenu } from '@epo/epods-react-components/lib/Components/Floating-ui';

export const ListMenu = () => {
  const [css] = useStyletron();
  const items = generateNestedList(itemsPerLevel, numberOfItems, exampleContentGenerator);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className={css(cardClass)}>
        <h3>Floating List Menu</h3>

        <FloatingListMenu
          items={items}
          onClick={(selectedItem) => {
            console.log('Selected:', selectedItem);
          }}
        />
      </div>
    </div>
  );
};
```

---

> **For more examples**, check out the Design System storybook:  
> [Floating UI Patterns](https://pages.git.epo.org/design-system/ds_epoDesignSystemComponents_v4/?path=/story/experimental-floatingui-patterns--context-menu)
