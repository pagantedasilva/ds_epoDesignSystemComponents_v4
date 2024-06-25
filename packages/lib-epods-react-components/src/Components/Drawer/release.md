# Drawer Component Release Notes

## New Feature: `focusLock` Prop

As part of our migration to v4, we have added the `focusLock` prop to the Drawer component. This new feature enhances user experience by controlling focus behavior within the Drawer.

### `focusLock` Functionality

When enabled, `focusLock` keeps the focus within the Drawer while it is open, aiding keyboard and assistive technology users. If disabled, users can navigate outside the Drawer freely.

### Why `focusLock` Matters

Maintaining focus within the Drawer enhances interaction with its contents, especially for complex forms, menus, or interactive elements. This feature provides developers with more control, making the Drawer more adaptable and user-friendly.

### Usage Instructions

Enable `focusLock` by setting the prop to `true`:

```jsx
<Drawer focusLock={true}>
  {/* Drawer contents */}
</Drawer>
```

Disable it by setting the prop to `false`:

```jsx
<Drawer focusLock={false}>
  {/* Drawer contents */}
</Drawer>
```

For detailed information, refer to the updated documentation. We welcome your feedback on this enhancement.