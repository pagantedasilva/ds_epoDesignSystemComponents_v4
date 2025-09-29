# Popover

## Overview

The `Popover` component is a floating overlay that displays content in relation to a target element. It provides a flexible way to show additional information, forms, or interactive content without navigating away from the current page.

## Design

The Popover follows standard overlay design principles with proper positioning, spacing, and visual hierarchy. For detailed UX guidelines, refer to the [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=2139-4755&p=f&m=dev).

## Features

- **Flexible Positioning**: Supports 13 different placement options with automatic positioning
- **Rich Content Support**: Accepts any React component or JSX as content
- **Optional Close Icon**: Configurable close button with custom handler
- **Click Outside Handling**: Automatically closes when clicking outside the popover
- **Keyboard Support**: ESC key support for closing

## Props

| Property           | Type                                                            | Default  | Description                                                        |
| ------------------ | --------------------------------------------------------------- | -------- | ------------------------------------------------------------------ |
| `children`         | `React.ReactNode`                                               | required | The target element that triggers the popover                       |
| `content`          | `React.ReactNode \| (() => React.ReactNode)`                    | required | The content to display inside the popover                          |
| `isOpen`           | `boolean`                                                       | required | Controls the open/closed state of the popover                      |
| `placement`        | `Placement`                                                     | `'auto'` | Position of the popover relative to the target                     |
| `showCloseIcon`    | `boolean`                                                       | optional | Whether to show a close icon in the popover                        |
| `onCloseIconClick` | `(e: React.SyntheticEvent<HTMLDivElement, MouseEvent>) => void` | optional | Handler for close icon click (required when showCloseIcon is true) |
| `onClick`          | `() => void`                                                    | optional | Handler for target element click                                   |
| `onClickOutside`   | `() => void`                                                    | optional | Handler for clicks outside the popover                             |
| `onEsc`            | `() => void`                                                    | optional | Handler for ESC key press                                          |
| `mountNode`        | `HTMLElement \| null`                                           | optional | Custom mount point for the popover portal                          |
| `ignoreBoundary`   | `boolean`                                                       | optional | Whether to ignore boundary constraints                             |
| `overrides`        | `object`                                                        | optional | Override default component props                                   |

### Placement Options

The `placement` prop accepts the following values:

- `'auto'` - Automatically chooses the best position
- `'topCenter'`, `'topStart'`, `'topEnd'` - Top positions
- `'rightCenter'`, `'rightStart'`, `'rightEnd'` - Right positions
- `'bottomCenter'`, `'bottomStart'`, `'bottomEnd'` - Bottom positions
- `'leftCenter'`, `'leftStart'`, `'leftEnd'` - Left positions

## Basic Usage

```typescript
import { Popover } from '@epo/epods-react-components-corporate';
import { Button } from '@epo/epods-react-components-corporate';

const MyPopover = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Popover
      isOpen={isOpen}
      placement="bottomCenter"
      onClick={() => setIsOpen(!isOpen)}
      onClickOutside={() => setIsOpen(false)}
      onEsc={() => setIsOpen(false)}
      content={
        <div style={{ maxWidth: '250px', padding: '16px' }}>
          <h4>Popover Title</h4>
          <p>This is the popover content with some useful information.</p>
        </div>
      }
    >
      <Button iconBefore="info" theme="minimal">
        Show Info
      </Button>
    </Popover>
  );
};
```

## With Close Icon

```typescript
const MyPopoverWithClose = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Popover
      isOpen={isOpen}
      placement="topCenter"
      showCloseIcon={true}
      onCloseIconClick={() => setIsOpen(false)}
      onClick={() => setIsOpen(!isOpen)}
      onClickOutside={() => setIsOpen(false)}
      content={
        <div style={{ maxWidth: '300px', padding: '16px' }}>
          <h4>Notification Settings</h4>
          <p>Configure your notification preferences here.</p>
          <Button size="small">Save Changes</Button>
        </div>
      }
    >
      <Button iconBefore="settings">
        Settings
      </Button>
    </Popover>
  );
};
```

> [!NOTE]
> When using `showCloseIcon={true}`, you must provide an `onCloseIconClick` handler to handle the close action. The close icon will be positioned in the top-right corner of the popover content.

### Extended Props

The Popover also inherits all props from [`Popover Neutral Props`](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Components/Popover/typesStateless.ts)(the underlying Popover component), providing additional customization options for styling, behavior, and accessibility features.
