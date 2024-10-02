# CKEditor build

EPO's custom CKEditor build is a base build with specific custom plugins created to meet the needs of EPO's products.

## DS CKEditor build structure

The build has the following folder tree structure:

```bash
packages/
├── lib-epods-ckeditor-build/
│   ├── src/
│   │   ├── assets/
│   │   │   └── icons/
│   │   │       └── ...
│   │   ├── Plugins/
│   │   │   ├── StandardClauses/
│   │   │   │   └── ...
│   │   │   ├── ...
│   │   │   └── README.md
│   │   └── ckeditor.js
│   ├── package.json
│   ├── webpack.config.js
│   └── move-dist-to-component.js
├── lib-epods-ckeditor-component/
│   └── ...
└── lib-epods-react-components/
    └── ...
```

### File & folder contents

- **`src`**
  - **`assets`**
    - **`icons`**: Contains all the icons used in our CKEditor build. Mainly the icons that will show on the toolbar.
  - **`Plugins`**: Any plugin should be placed inside this folder.
    - **`XXXX`**: It is recommended to create a folder with the name of the plugin to have all your plugin logic & files centralized.
  - **`ckeditor.js`**: Root file on which the Editor component is built. It contains all the plugins, both custom and official ones from CKEditor, adds them to the Editor and sets the default configuration.
- **`move-dist-to-component.js`**: Small script to move the bundled build to the component as the import had issues in the build process with react versions & dependencies.

## Initial setup

The DS build has a dependency with `@epo/epods-react-components`, to run build this package we will need to build and link its dependencies. To do so we will need to build `@epo/epods-react-components` that is inside `lib-epods-react-components`. Also we will need to create a symlink to it.

To create the symlink we can use:

```bash
npm run bootstrap
```

To build `@epo/epods-react-components`:

```bash
npm run lib-react-ui:build
```

## Official CKEditor documentation

### Plugins

It is recommended that you read the [plugin documentation](https://ckeditor.com/docs/ckeditor5/latest/installation/plugins/plugins.html) on the [official CKEditor page](https://ckeditor.com/docs/ckeditor5/latest). This page is the root for all the plugin-related documentation and should be the starting point for any developer.

To get started with a hands on approach, there are practical guides with increasing level of complexity. [Creating a simple plugin](https://ckeditor.com/docs/ckeditor5/latest/framework/plugins/creating-simple-plugin-timestamp.html) can be a good starting point. Note that it is recommended to familiarize yourself with some of the basics before starting to [create plugins](https://ckeditor.com/docs/ckeditor5/latest/installation/plugins/plugins.html#creating-plugins).

## Local test environment setup (WIP)

An integrated test setup will be available in the future, for now we suggest following the [official documentation's example](https://ckeditor.com/docs/ckeditor5/latest/framework/plugins/creating-simple-plugin-timestamp.html#lets-start).

## Adding plugin to DS' custom build

To add a plugin to the custom build you will need to create your custom plugin, then import it into the `ckeditor.js` file and add it to the _builtinPlugins_ array for the editor. This will add your plugin to our build.
