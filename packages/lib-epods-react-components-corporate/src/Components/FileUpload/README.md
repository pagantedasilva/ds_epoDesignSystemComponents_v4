# FileUpload

## Design

For the UX design behind the `FileUpload` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=9480-12753&t=CblxcLQkMSyUXxWG-0).

## Features

The `FileUpload` component is a wrapper around the base `@epo/epods-react-components` FileUpload component, which is built on top of [PrimeReact FileUpload](https://primereact.org/fileupload/). It automatically applies the corporate template styling and provides a comprehensive file upload interface with drag-and-drop support, file validation, progress tracking, and multiple upload modes.

## Props

The corporate `FileUpload` component inherits all props from the base FileUpload component. Below are the most commonly used props:

| Property                        | Type                                       | Default                            | Description                                                                                    |
| ------------------------------- | ------------------------------------------ | ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| `auto`                          | `boolean`                                  | `false`                            | When enabled, files are automatically uploaded after selection                                 |
| `multiple`                      | `boolean`                                  | `true`                             | Allows selecting multiple files at once                                                        |
| `disabled`                      | `boolean`                                  | `false`                            | Renders the component in a disabled state                                                      |
| `accept`                        | `string`                                   | `undefined`                        | Accepted file types (e.g., "image/\*", ".pdf,.doc")                                            |
| `maxFileSize`                   | `number`                                   | `undefined`                        | Maximum file size allowed in bytes. Files exceeding this size will be rejected                 |
| `chooseLabel`                   | `string`                                   | `'Select file'`                    | Label text for the choose/select file button                                                   |
| `uploadLabel`                   | `string`                                   | `'Upload'`                         | Label text for the upload button                                                               |
| `cancelLabel`                   | `string`                                   | `'Delete all'`                     | Label text for the cancel/delete all button                                                    |
| `dragDropLabel`                 | `string`                                   | `'Drag and drop files and upload'` | Label text displayed in the drag and drop area                                                 |
| `invalidFileSizeMessageSummary` | `string`                                   | `'{0}: Invalid file size, '`       | Summary message shown when file size validation fails. Use {0} as placeholder for filename     |
| `invalidFileSizeMessageDetail`  | `string`                                   | `'maximum upload size is {0}.'`    | Detail message shown when file size validation fails. Use {0} as placeholder for max file size |
| `url`                           | `string`                                   | `undefined`                        | Upload endpoint URL                                                                            |
| `name`                          | `string`                                   | `undefined`                        | Name of the file input field                                                                   |
| `withCredentials`               | `boolean`                                  | `false`                            | Include credentials with upload requests                                                       |
| `customUpload`                  | `boolean`                                  | `false`                            | Use custom upload handler instead of default                                                   |
| `onSelect`                      | `(e: FileUploadSelectEvent) => void`       | `undefined`                        | Callback when files are selected                                                               |
| `onUpload`                      | `(e: FileUploadUploadEvent) => void`       | `undefined`                        | Callback when upload completes successfully                                                    |
| `onError`                       | `(e: FileUploadErrorEvent) => void`        | `undefined`                        | Callback when upload fails                                                                     |
| `onClear`                       | `() => void`                               | `undefined`                        | Callback when files are cleared                                                                |
| `onRemove`                      | `(e: FileUploadRemoveEvent) => void`       | `undefined`                        | Callback when a file is removed                                                                |
| `onProgress`                    | `(e: FileUploadProgressEvent) => void`     | `undefined`                        | Callback for upload progress updates                                                           |
| `onBeforeUpload`                | `(e: FileUploadBeforeUploadEvent) => void` | `undefined`                        | Callback before upload starts                                                                  |
| `onBeforeSend`                  | `(e: FileUploadBeforeSendEvent) => void`   | `undefined`                        | Callback before each request is sent                                                           |
| `uploadHandler`                 | `(e: FileUploadHandlerEvent) => void`      | `undefined`                        | Custom upload handler when customUpload is true                                                |

For complete prop types and additional configuration options, please refer to the [base component types](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Components/Upload/types.ts) and [PrimeReact FileUpload documentation](https://primereact.org/fileupload/).

---

## Template Configuration

The corporate `FileUpload` component automatically applies the `template="corporate"` prop, which uses the default PrimeReact item template for file preview while maintaining corporate-themed styling through CSS and theming.

---

## Accessibility (A11y) Guidelines

The component inherits accessibility features from the base FileUpload component, including:

- Proper ARIA attributes for file input and upload controls
- Keyboard navigation support
- Screen reader announcements for upload progress and validation errors
- Focus management during upload operations

---

## Usage Examples

### Basic Upload with FormControl

```tsx
import { FileUpload } from '@epo/epods-react-components-corporate/src/Components/FileUpload';
import { FormControl } from '@epo/epods-react-components-corporate/src/Components/FormControl';

<FormControl label="Upload Documents" caption="Select PDF or Word documents" required>
  <FileUpload
    name="documents"
    accept=".pdf,.doc,.docx"
    maxFileSize={5000000}
    url="/api/upload"
    onUpload={(e) => console.log('Upload successful:', e)}
    onError={(e) => console.log('Upload failed:', e)}
  />
</FormControl>;
```
