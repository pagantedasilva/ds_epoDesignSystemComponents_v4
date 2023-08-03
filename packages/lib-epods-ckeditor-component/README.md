# CKEditor component

Since CKEditor does not support the use of the component with WebComponents, there was a need for a custom solution. This component is the workaround used to the limitations of the CKEditor with WebComponents and MFEs.

## DS CKEditor component structure

The component project has the following folder tree structure:

```bash
packages/
.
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
<!-- 
### File & folder contents

-   **`src`**
    -   **`assets`**
        -   **`icons`**: Contains all the icons used within our CKEditor build. Mainly the icons that will eventually show on the toolbar.
    -   **`Plugins`**: Any plugin should be placed inside this folder.
        -   **`XXXX`**: It is recommend to create a folder with the name of the plugin to have all your plugin logic & files centralized.
    -   **`ckeditor.js`**: Root file on where the Editor component is built. It contains all the plugins, both custom and official ones from CKEditor, adds them to the Editor and sets the default configuration.
-   **`move-dist-to-component.js`**: Small script to move the bundled build to the component since import had issues in the build process with react versions & dependencies.

## Initial setup

The DS build has a dependency with `@epo/epods-react-components`, this package will be build and linked with the build package on install using the following command:

```bash
npm run bootstrap
```

## Official CKEditor documentation

### Plugins

It is recommended to read the [official documentation](https://ckeditor.com/docs/ckeditor5/latest/installation/plugins/plugins.html) on plugins from the official CKEditor page. This page is the root for all the plugin related documentation and should be the starting for any developer.

To start right away with a hands on approach, there are practical guides with increasing level of complexity. [Creating a basic plugin](https://ckeditor.com/docs/ckeditor5/latest/framework/plugins/creating-simple-plugin-timestamp.html) can be a good starting point. Note that it is recommended to familiarize yourself with some of the basics before start [creating plugins](https://ckeditor.com/docs/ckeditor5/latest/installation/plugins/plugins.html#creating-plugins).

## Local testing environment setup (WIP)

An integrated testing setup will be available in the future, for now we suggest to follow the [official documentation's example](https://ckeditor.com/docs/ckeditor5/latest/framework/plugins/creating-simple-plugin-timestamp.html#lets-start).

## Add plugin to DS' custom build

To add a plugin to the custom build you will need to create your custom plugin, then import it to the `ckeditor.js` file and add it to the _builtinPlugins_ array for the editor. With that you will have your plugin within our build. -->
