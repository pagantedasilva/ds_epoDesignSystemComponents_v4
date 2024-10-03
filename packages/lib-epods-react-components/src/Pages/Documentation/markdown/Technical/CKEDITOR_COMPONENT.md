# CKEditor component

Since CKEditor does not support the use of the component with WebComponents, a custom solution was needed. This component is the workaround for the limitations of the CKEditor with WebComponents and MFEs.

## DS CKEditor component structure

The component project has the following folder tree structure:

```bash
packages/
├── lib-epods-ckeditor-build/
│   └── ...
├── lib-epods-ckeditor-component/
│   ├── scripts/
│   │   ├── assets/
│   │   │   └── ds-css.js
│   │   └── export-editor.js
│   └── src/
│       ├── Components/
│       │   ├── Editor/
│       │   │   ├── epo-editor.tsx
│       │   │   ├── index.tsx
│       │   │   ├── types.ts
│       │   │   └── view.tsx
│       │   └── index.tsx
│       ├── Utilites/
│       │   └── SharedProps.ts
│       └── index.tsx
└── lib-epods-react-components/
    └── ...
```

### File & folder contents

- **`scripts`**
  - **`assets`**
    - **`ds-css.js`**: File that includes the styles from the DS to be injected into the iframe.
  - **`export-editor.js`**: Script that compiles the editor to be able to inject it into the iframe.
- **`src`**
  - **`Components`**
    - **`Editor`**:
      - **`epo-editor.tsx`**: Root of the Editor component. Contains the communication with the iframe and the necessary logic to create the component.

## How to use

### Install

```bash
npm install @epo/epods-ckeditor-component 
```

### React import

```js
import { Editor } from '@epo/epods-ckeditor-component';
```

### Basic usage

```jsx
...
import { Editor } from '@epo/epods-ckeditor-component';

...

  <>
   <Editor
    data="Initial editor text"
    isDarkTheme={isDarkTheme}
    error={error}
    maxHeight="200px"
    editorConfiguration={{
     toolbar: [
      'undo',
      'redo',
      'bold',
      'italic',
      'underline',
      'bulletedList',
      'numberedList',
      'standardClauses',
     ],
    }}
   ></Editor>
  </>

  ...
```

## API Documentation

### Properties

#### Theme and Layout

| NAME  | TYPE  | DESCRIPTION  | DEFAULT |
|---|---|---|---|
| editorConfiguration  | - |  An object defining the editor configuration can be passed when initializing the editor  |  - |
| data  | string  | Initial content inside the text editor  | ""  |
|disabled   | boolean  | Sets editor to “readOnly” mode | false  |
|isDarkTheme   | boolean  | Sets editor to light/dark theme   | false  |
| minHeight   | string  | Min height the editor can occupy in px   | "225px"  |
| maxHeight   | string  | Max height the editor can occupy in px   | "225px"  |
| error   | boolean  | Renders component in error state   | false  |

#### Events

| NAME  | TYPE  | DESCRIPTION  | DEFAULT |
|---|---|---|---|
| onReady | - | Triggers when the editor is ready to be interacted with | null |
| onChange | - | Triggers when the content of the editor changes | null  |
| onFocus | - | Executed when the focus event of the editor is triggered | null |
| onBlur  | - | Executed when the blur event of the editor is triggered | null |
| onError | - | Executed when the editor throws an error | null |

### Accessibility  

We have kept the original CKEditor keyboard shortcuts. You can find all the information about keyboard support on the [official CKEditor page](https://ckeditor.com/docs/ckeditor5/latest/features/keyboard-support.html).
