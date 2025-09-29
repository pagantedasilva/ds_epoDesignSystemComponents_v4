# DropdownButton

## Overview

The `DropdownButton` component is a floating dropdown menu that triggers from a custom button component. It provides a flexible way to display menu items in a dropdown format with customizable styling and behavior.

## Design

The DropdownButton follows the same design principles as the standard Dropdown component (simple type). For detailed UX guidelines, refer to the [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=2005-9947&p=f&m=dev).

## Features

- **Custom Button Trigger**: Accepts any React component as the button trigger
- **Floating Menu**: Uses floating-ui for positioning and overflow handling
- **Auto-close**: Automatically closes when an item is selected
- **Customizable Styling**: Supports style overrides and custom themes
- **Accessibility**: Built-in focus management and keyboard navigation
- **Size Variants**: Supports `dense` and `regular` spacing options

## Props

| Property          | Type                                                       | Default     | Description                                     |
| ----------------- | ---------------------------------------------------------- | ----------- | ----------------------------------------------- |
| `buttonComponent` | `React.ReactNode \| (isOpen?: boolean) => React.ReactNode` | required    | The button component that triggers the dropdown |
| `items`           | `IMenuItem[]`                                              | required    | Array of menu items to display                  |
| `onClick`         | `(args: TOnClick) => void`                                 | required    | Callback fired when a menu item is clicked      |
| `size`            | `'dense' \| 'regular'`                                     | `'regular'` | Controls the spacing and size of menu items     |
| `overrides`       | `object`                                                   | optional    | Override default component props                |
| `stylesOverrides` | `IStylesOverrides`                                         | optional    | Override default styles                         |

> [!NOTE]
> If you want to render a custom React node or JSX element as an item in the `items` prop, pass a callback function as the `label` property. This function should return the desired element.
>
> ```tsx
> items={[
>   { label: () => <Button>Delete</Button> },
>   { label: () => <Button>Edit</Button> }
> ]}
> ```

## Basic Usage

```typescript
import { DropdownButton } from '@epo/epods-react-components-corporate';
import { Button } from '@epo/epods-react-components-corporate';

const MyDropdownButton = () => {
  return (
    <DropdownButton
      buttonComponent={
        <Button iconAfter="keyboard_arrow_down">
          Actions
        </Button>
      }
      items={[
        { label: 'Edit' },
        { label: 'Delete' },
        { label: 'Share' }
      ]}
      onClick={({ item }) => {
        console.log('Selected:', item.label);
      }}
      size="regular"
    />
  );
};
```

### Extended Props

The DropdownButton also inherits all props from [`TDropdownMenuProps`](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/00f4a034661d203b1ef6713fb1b308b2992087e8/packages/lib-epods-react-components/src/Components/Floating-ui/types.ts#L97-L106) (from the underlying FloatingDropdownMenu component), providing additional customization options for positioning, behavior, and styling.
