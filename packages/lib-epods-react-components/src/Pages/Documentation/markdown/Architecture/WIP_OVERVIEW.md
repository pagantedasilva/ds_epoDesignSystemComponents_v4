# Overview

This repository contains the v4 of the official EPO Design System (DS), a collection of reusable UI components, patterns, and utilities.

## Project structure

This monorepo contains multiple libraries managed using Lerna. Here is a brief overview of the packages:

```bash
└──packages
   ├── lib-epods-ckeditor-build
   ├── lib-epods-ckeditor-component
   ├── lib-epods-product-patterns
   ├── lib-epods-react-components
   ├── lib-epods-react-components-corporate
   └── lib-epods-svg-icons
```

### lib-epods-ckeditor-build

The DS' CKEditor solution is divided in two parts. First, we have the build that contains a custom CKEditor build and plugins. This is simply the build and it is not to be used by itself, it should be injected in the component. For more specifics about this package see the [CKEDITOR_BUILD document](overview/CKEDITOR_BUILD.md).

### lib-epods-ckeditor-component

The second part of DS' CKEditor solution is the component itself. This custom component wraps the CKEditor within an `<iframe>` to be able to be used within microfrontends without issues. For more specifics about this package see the [REACT_COMPONENTS document](overview/REACT_COMPONENTS.md).

### lib-epods-product-patterns

This package contains product specific components and patterns. At the moment of the creation fo this document this package only contains all the versions of PWB's `History` component.

### lib-epods-react-components

The core React components for the design system. This package contains all the neutral themed components, it hosts from atomic components such as buttons, to a more complex ones like the AppSwitcher that is composed from atomic components within the DS. For more specifics about this package see the [REACT_COMPONENTS document](overview/WIP_REACT_COMPONENTS.md).

### lib-epods-react-components-corporate

Corporate-specific components.

### lib-epods-svg-icons

This package contains the SVG icon library for the design system. The process to generate, modify and add new icons is further described in the [ICONOGRAPHY document](./WIP_ICONOGRAPHY.md)

## Packages & Libraries

We will divide the packages and libraries used by the DS into categories to make it simpler to track and understand. It is important to note that the DS is a long standing project, and some decisions were taken a couple of years ago.

### Bundling

Most of the packages of the DS are bundled with Rollup, to be more specific, only the CKEditor build `epods-ckeditor-build` is not bundled with Rollup, but with Webpack, due to constrains with CKEditor. Please note that aside of the main bundlers, some plugins are used to facilitate the bundling of specific assets. To prevent bloating of the documentation, we will point to the config files of each package so it can be easily checked.

#### Webpack

For `epods-ckeditor-build` you will find the `webpack.config.js` file at the root of the package. The file is the same as the default CKEditor config file, with some small adjustments to replace the iconography of the CKEditor's toolbar. We can find the list of icons to replace in the [CKEditor's docs](https://github.com/ckeditor/ckeditor5/blob/781afe32dbd80ca4b42aa60b6ea38c3c82e0702e/docs/framework/architecture/ui-components.md). For further explanation on how the icon customization works, check "[How to customize the CKEditor 5 icons?](https://ckeditor.com/docs/ckeditor5/latest/framework/how-tos.html#how-to-customize-the-ckeditor-5-icons)" on the official documentation.

#### Rollup

For the rest of the packages, you can find the `rollup.config.js` file either on the root of the package (`epods-ckeditor-component`) or inside of `root/config-files`.

### Components

The DS library uses third party components as its base. The main packages used by the DS are [BaseWeb](https://baseweb.design/) and [PrimeReact](https://primereact.org/), both are well established component libraries with a big community behind. Most of the components have as base `BaseWeb`, the components that use `PrimeReact` are the following: `DataTable`, `TreeTable`, `Paginator`, `Upload` and `Carousel`. Also, the DS uses [Styletron](https://styletron.org/) to style its components. Finally, note that there are other libraries used in our components that helps with utilities: [@dnd-kit](https://docs.dndkit.com/), [react-color](https://casesandberg.github.io/react-color/), [react-focus-lock](https://github.com/theKashey/react-focus-lock#readme), [react-highlight-words](https://github.com/bvaughn/react-highlight-words#readme), [react-hotkeys-hook](https://react-hotkeys-hook.vercel.app/), [react-resize-detector](https://github.com/maslianok/react-resize-detector), [react-speech-recognition](https://webspeechrecognition.com/), [react-to-print](https://github.com/MatthewHerbst/react-to-print#readme). Finally, aside from these, the DS has provided some use examples of [TanStack Table](https://tanstack.com/table/latest), to cover use cases that do not fit PrimeReact's table.

### Documentation

To document and showcase how the components work, we use [Storybook v6](https://storybook.js.org/) and its plugins. As it's common, the configuration is inside the `.storybook` folder. For legacy reasons, at the moment of writing this document, the `.stroybook` is within the `lib-epods-react-components` package. In the config you will find the addons used, highlighting the use of:

- `addon-a11y`: That will flag accessibility issues in the components within storybook.
- `addon-docs`: That will allow for further customization using the _docs_ tab.
- `addon-controls`: That will allow the users to control and change component props to showcase its usage.

### Other

#### Lerna

The mono-repository solution that the DS uses is [`Lerna v4`](https://lerna.js.org/). This library gives the DS the tools and high level features that allows a smooth workflow for our solution. You can see the use of lerna on the [scripts section](#scripts) of this document.

#### Prettier

As it is common, the DS has formatting rules in place to harmonize the code stile an prevent noise, from different code formatting in the code, while doing PRs or merging code. The DS uses the well known library "prettier". You can find both config files for this `.prettierignore` (with the files to be ignored) and `.prettierrc.js` with the formatting configuration.

```js
module.exports = {
  printWidth: 120, // max 120 chars in line, code is easy to read
  useTabs: false, // use spaces instead of tabs
  tabWidth: 2, // "visual width" of of the "tab"
  trailingComma: 'es5', // add trailing commas in objects, arrays, etc.
  semi: true, // add ; when needed
  singleQuote: true, // '' for stings instead of ""
  bracketSpacing: true, // import { some } ... instead of import {some} ...
  arrowParens: 'always', // braces even for single param in arrow functions (a) => { }
  jsxSingleQuote: false, // "" for react props, like in html
  bracketSameLine: false, // pretty JSX
  endOfLine: 'lf', // 'lf' for linux, 'crlf' for windows, we need to use 'lf' for git
};
```

#### Axe linter

To catch accessibility (a11y) issues as early in the development process as possible, we use Axe linter. A linter from `Deque Systems` that will flag accessibility problems as any linter would other issues. For it to be able to understand what our components are "under the hood", we need to add some configuration. We can find the configuration file `axe-linter.yml` in the root file. This will map our components and props to native HTML tags and attributes. For extra information on how this is set up in GitHub Actions check [the specific documentation](../Accessibility/AXE_LINTER.md) for it.

## Scripts

### Root

### Neutral & Corporate Components

- **build-css**: Calls rollup to bundle only the CSS the project.

```sh
rollup --config config-files/rollup-css-only.config.js
```

- **build-prod**: Calls rollup to bundle the project.

```sh
 rollup --config config-files/rollup.config.js
```

- **test**: Runs all tests of the package, and updates the snapshots.

```sh
jest --coverage --verbose --env=jsdom --passWithNoTests --no-watchman --maxWorkers=5 --collectCoverage
```

- **test:single**: Runs the test that file name matches the pattern `testname.test.tsx`.

```sh
jest \".*$npm_config_testname.*\\.test\\.tsx\" --verbose --env=jsdom --passWithNoTests
```

- **test**: Runs all tests of the package, and updates the snapshots.

```sh
jest --coverage --env=jsdom --passWithNoTests --no-watchman --updateSnapshot
```

- **test:watch**: Runs all tests of the package, in watch mode.

```sh
jest --coverage --env=jsdom --passWithNoTests --watch
```

- **storybook**: Starts storybook at port 33131

```sh
start-storybook -p 33131
```

- **build-storybook**: Builds the storybook page inside `.out` file.

```sh
build-storybook -c .storybook -o .out
```

- **prepublishOnly**: Lifecycle hook from Lerna, called before the publish step.

```sh
npm run build-prod
```

### Product patterns

- **build-prod**: Calls rollup to bundle the project.

```sh
rollup --config config-files/rollup.config.js
```

- **test**: Runs all tests of the package, with 5 workers (CI/CD limitations) and collects its coverage.

```sh
jest --coverage --verbose --env=jsdom --passWithNoTests --no-watchman --maxWorkers=5 --collectCoverage
```

- **test:single**: Runs the test that file name matches the pattern `testname.test.tsx`.

```sh
jest \".*$npm_config_testname.*\\.test\\.tsx\" --verbose --env=jsdom --passWithNoTests
```

- **test**: Runs all tests of the package, and updates the snapshots.

```sh
jest --coverage --env=jsdom --passWithNoTests --no-watchman --maxWorkers=5 --updateSnapshot
```

- **test:watch**: Runs all tests of the package, in watch mode.

```sh
jest --coverage --env=jsdom --passWithNoTests --watch
```

- **build-storybook**: Builds the storybook page inside `.out` file.

```sh
build-storybook  -c .storybook -o .out
```

- **prepublishOnly**: Lifecycle hook from Lerna, called before the publish step.

```sh
npm run build-prod
```

### Iconography

- **build-prod**: Calls rollup to bundle the iconography.

```sh
rollup --config config-files/rollup.config.js
```

- **prepublishOnly**: Lifecycle hook from Lerna, called before the publish step.

```sh
npm run build-prod
```

### CKEditor Build

- **build-dev**: Bundle for development and testing.

```sh
webpack --mode development
```

- **build-prod**: Bundles the CKEditor build with webpack, and moves the dist to `ckeditor-component`.

```sh
webpack --mode production && node move-dist-to-component
```

- **prepublishOnly**: Lifecycle hook from Lerna, called before the publish step.

```sh
npm run build-prod
```

### CKEditor Component

- **build-prod**: Runs all the necessary actions to get a production ready bundle. Calling any other scripts necessary to import or manage the necessary files. Finally, it calls for rollup to bundle the files.

```sh
npm run import-css && npm run export-editor && rollup --config rollup.config.js
```

- **import-css**: Since our solution involves an \<iframe>, we need to import the necessary stylesheets for our DS component to work within it.

```sh
node scripts/import-css.js
```

- **export-editor**: Generates the \<iframe> that will contain the editor. It will get the CKEditor build and the styles, add them to the component and generates a component ready to be bundled.

```sh
node scripts/export-editor.js
```

- **prepublishOnly**: Lifecycle hook from Lerna, called before the publish step.

```sh
npm run build-prod
```
