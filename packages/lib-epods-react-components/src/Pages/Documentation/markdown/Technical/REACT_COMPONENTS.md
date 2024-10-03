# React components

This is the main package that contains most of the DS' components, all other component packages (`lib-epods-ckeditor-build`, `lib-epods-ckeditor-component`, `lib-epods-react-components-corporate`) depend on this one, meaning that any project using a DS component will be using this package, directly or indirectly. This package not only contains React components, it also includes stylesheets for theming and other utilities.

## DS React components structure

The package has the following folder tree structure:

```bash
packages/
├── lib-epods-react-components/
│   ├── config-files/
│   │   └── ...
│   ├── coverage/
│   │   └── ...
│   ├── lib/
│   │   └── ...
│   ├── node_modules/
│   │   └── ...
│   ├── src/
│   │   ├── Components/
│   │   │   ├── Accordion/
│   │   │   │   ├── __test__
│   │   │   │   │   └── Accordion.test.tsx
│   │   │   │   ├── index.tsx
│   │   │   │   ├── storybook
│   │   │   │   │   ├── Accordion.Stateless.docs.stories.tsx
│   │   │   │   │   └── ...
│   │   │   │   ├── styles.tsx
│   │   │   │   ├── types.ts
│   │   │   │   ├── view.tsx
│   │   │   │   └── viewStateless.tsx
│   │   │   ├── AppSwitcher/
│   │   │   │   └── ...
│   │   │   └── ...
│   │   ├── Lib
│   │   │   ├── Container/
│   │   │   │   └── ...
│   │   │   └── ...
│   │   ├── Themes
│   │   │   ├── base/
│   │   │   │   └── ...
│   │   │   └── ...
│   │   ├── Utilities
│   │   │   ├── hoc/
│   │   │   │   └── ...
│   │   │   └── ...
│   │   ├── custom.d.ts
│   │   ├── index.ts
│   │   └── meta-data.json
│   ├── node_modules/
│   │   └── ...
│   └── ...
└── lib-epods-react-components-corporate
    └── ...
```

### File & folder contents

- **`config-files`**: Contains all files related to bundling configuration with Rollup
- **`coverage`**: Output of the coverage by Jest [Ignored by Git]
- **`lib`**: Output of the build. This is what the package will publish [Ignored by Git]
- **`src`**
  - **`Components`**
    - **`<COMPONENT_NAME>`**
      - **`__test__`**: Contains all test related files specific of the component.
      - **`index.tsx`**: Entry point of the container, this is what the end user will be importing when using the component.
      - **`storybook`**: Contains all storybook related files specific of the component.
      - **`overrides.tsx`**: This file contains the [`overrides`](https://baseweb.design/guides/understanding-overrides/) done to the component, overrides can only be present in [BaseWeb](https://baseweb.design/) components.
      - **`styles.tsx`**: Contains specific styling of the component that has enough complexity for it to not be in a `.scss` file. These styles are often used in the [`overrides`](https://baseweb.design/guides/understanding-overrides/).
      - **`types.ts`**: Types specific of the component, usually extending or modifying existing types from the root libraries (e.g. [BaseWeb](https://baseweb.design/), [PrimeReact](https://primereact.org/)).
      - **`view.tsx`**: Imports the root component and does the necessary modifications and additions to fit EPO's needs.
  - **`Lib`**: Contains custom hooks and functionalities used in specific DS components (e.g. `ResizeDetector`, `HighlighterFilter`, etc.)
  - **`Themes`**
    - **`base`**: Contains the color palette and focus ring styles.
    - **`CssFramework`**: Contains all the CSS framework that hydrates the DS, do to its length and complexity, this will be further explained in [THEMING document](../WIP_THEMING.md).
    - **`themeProvider`**: Contains all the functionality and variables for the theme switch (light/dark).
  - **`Utilities`**: Contains utilities used in across different DS features, such as testing, storybook, etc.
  - **`custon.d.ts`**: Custom type for `.svg` files.
  - **`meta-data.json`**: File containing meta data used in the components (Only version at the moment).

## Initial Setup

Even though this package does not depend on others, it is recommended to build the whole DS since the storybqqook setup contains examples from other packages. To run the DS we will need to run the following commands on the DS' root folder:  

```shell
npm run install-all
```

Once all the dependencies are installed, we can build the project:

```shell
npm run build-prod
```

Finally, you will be able to run `Storybook` and start working with the DS.

```shell
npm run lib-react-ui:storybook
```

For more detailed documentation on the setup, please refer to the [SETUP document](../SETUP.md).

## How to use

### Install

```bash
npm install @epo/epods-react-components 
```

### React import

```js
import { COMPONENT_NAME } from '@epo/epods-react-components/lib/Components/COMPONENT_NAME';
```
