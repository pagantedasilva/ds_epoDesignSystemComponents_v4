# Notification

## Design

For the UX design behind the `Notification` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=5108-2719&t=VAV6JPrCN4WjVmLY-0).

## Features

The `Notification` component is a wrapper around the base `@epo/epods-react-components` Notification component, providing themed styling and type-specific configurations. It supports different notification types (message, information, warning, error) with corresponding visual themes and icons.

## Props

| Property     | Type                                                 | Default     | Description                                                                                 |
| ------------ | ---------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------- |
| `type`       | `'message' \| 'information' \| 'warning' \| 'error'` | `'message'` | Notification type that applies appropriate theme and icon styling                           |
| `iconProps`  | `Omit<IIcon, 'css'>`                                 | `undefined` | Props to be applied to the icon next to the header. **Note**: available from version 4.2.0  |
| `customIcon` | `() => React.ReactNode`                              | `undefined` | Custom icon replacing the default notification icon. **Note**: available from version 4.2.0 |
| ...          | All props from base `NotificationProps`              | -           | Inherits all properties from the base notification component                                |

For complete prop types and additional configuration options, please refer to the [base component types](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Components/Notification/types.ts).

---

## Theme Configuration

The component automatically applies themes and icons based on the `type` prop:

- **message**: Default messaging theme
- **information**: Informational styling
- **warning**: Warning theme
- **error**: Error theme

---

## Accessibility (A11y) Guidelines

The component inherits accessibility features from the base notification component, including proper ARIA attributes, keyboard navigation, and focus management.

---

## Usage Examples

### Basic Notification

```tsx
<Notification
  type="information"
  title="System Update"
  text="Communication from the system or from another user, e.g an inbox message."
  showIcon
>
```

### Warning with Action Link

```tsx
<Notification
  type="warning"
  title="Access Expiring Soon"
  link={{
    url: '/renew-access',
    text: 'Renew Access',
  }}
  showIcon
  closeable={false}
>
  Your EPO smart card access expires on December 31, 2024.
</Notification>
```

### Error Notification

```tsx
<Notification type="error" title="Connection Failed" showIcon closeable={false}>
  Unable to connect to the server. Please check your internet connection.
</Notification>
```

### Rich Content

```tsx
<Notification type="warning" title="Important Changes" showIcon closeable={false}>
  <div>
    <p>EPO smart card support ends December 31, 2024.</p>
    <a href="#">Switch to two-factor authentication</a> today.
  </div>
</Notification>
```

### Custom icon

```tsx
<div className="d-flex w-100 justify-content-center">
  <Notification
    title="Information"
    showIcon
    customIcon={() => (
      <div className="mt-s">
        <AiStars color="var(--epods--notification-info-icon-color)" fontSize="var(--epods--icon-large)" />
      </div>
    )}
  >
    The list does not include search results from the <a href="#">EPO's legal texts</a>,
    <a href="#"> Official journal</a> or <a href="#">Board of appeal decisions</a>. To see further results, select the
    appropriate tab.
  </Notification>
</div>
```
