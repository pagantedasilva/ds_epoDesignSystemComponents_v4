# ModalDialog

The `ModalDialog` component is used to display content in a Modal Dialog window. It supports headers with optional icons, customizable size and layout, focus handling, and more.
Exports: ModalDialog, ModalBody, ModalFooter.

## Props

| Property              | Type                            | Default          | Description                                                     |
| --------------------- | ------------------------------- | ---------------- | --------------------------------------------------------------- |
| `header`              | `ReactNode`                     | `'Dialog title'` | Header of the dialog.                                           |
| `icon`                | `string`                        | `'language'`     | Icon of the header of the dialog.                               |
| `displayHeaderIcon`   | `boolean`                       | `true`           | Disable or enable showing icon in Modal Dialog Header.          |
| `hideHeader`          | `boolean`                       | `false`          | Hide the header section completely.                             |
| `closeable`           | `boolean`                       | `true`           | If true, adds a close dialog icon button.                       |
| `disableClearTooltip` | `boolean`                       | `false`          | Clear tooltip is not displayed.                                 |
| `size`                | `'small' \| 'large'`            | `'large'`        | Defines the size of the component based on a list of presets.   |
| `layout`              | `'default' \| 'full' \| 'auto'` | `'default'`      | Defines the layout of the component.                            |
| `isOpen`              | `boolean`                       | `false`          | Sets the status of the drawer.                                  |
| `mountNode`           | `HTMLElement \| null`           | -                | Sets an element in which to mount the dialog.                   |
| `autofocus`           | `boolean`                       | `true`           | If true, focuses first interactive element in the Modal Dialog. |
| `focusLock`           | `boolean`                       | `true`           | If true, locks focus to the Modal Dialog contents.              |
| `onClose`             | `() => void`                    | -                | Callback for closing the Modal Dialog.                          |
| `role`                | `string`                        | -                | Sets the Modal Dialog role attribute.                           |

## Example

```tsx
<ModalDialog
  header="Example Modal Dialog"
  icon="info"
  isOpen={true}
  size="small"
  closeable
  autofocus
  focusLock
  onClose={() => console.log('Closed')}
>
  <p>This is a Modal Dialog content block.</p>
</ModalDialog>
```
