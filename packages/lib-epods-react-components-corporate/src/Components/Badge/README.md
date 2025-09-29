# Badge Component

The `Badge` component is used to display small pieces of information, such as counts or statuses. It can be styled with different themes and can also be used as a notification indicator.

## Props

| Prop             | Type                                                          | Default     | Description                                                     |
| ---------------- | ------------------------------------------------------------- | ----------- | --------------------------------------------------------------- |
| `children`       | `React.ReactNode`                                             | `undefined` | The content to be displayed inside the badge.                   |
| `theme`          | `'white' \| 'grey' \| 'blue' \| 'yellow' \| 'red' \| 'green'` | `'blue'`    | The color theme of the badge.                                   |
| `isNotification` | `boolean`                                                     | `false`     | If `true`, the badge is styled as a notification dot.           |
| `className`      | `string`                                                      | `''`        | Additional CSS classes to apply to the badge.                   |
| `...rest`        | `React.ComponentPropsWithRef<'span'>`                         |             | Any other props applicable to a standard HTML `<span>` element. |

## Usage Examples

### Basic Badge

```tsx
import { Badge } from './index';

const MyComponent = () => {
  return <Badge>New</Badge>;
};
```

### Badge with a different theme

```tsx
import { Badge } from './index';

const MyComponent = () => {
  return <Badge theme="success">Completed</Badge>;
};
```

### Notification Badge

```tsx
import { Badge } from './index';

const MyComponent = () => {
  return <Badge isNotification />;
};
```

### Notification Badge with tooltip

```tsx
import { Badge } from './index';

const MyComponent = () => {
  return <Badge isNotification>3</Badge>;
};
```
