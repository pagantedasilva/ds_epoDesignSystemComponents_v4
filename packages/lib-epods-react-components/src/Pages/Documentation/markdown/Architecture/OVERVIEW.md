# Overview

This repository contains the v4 of the official EPO design system (DS), a collection of reusable UI components, patterns and utilities.

## Project structure

This monorepo contains multiple libraries managed using PNPM workspaces. Here is a brief overview of the packages:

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

This package is a super-set of the root DS, it re-styles, add features and specific components for corporate applications. It follows [the theming architecture](./WIP_THEMING.md) to update the styles when necessary.

### lib-epods-svg-icons

This package contains the SVG icon library for the design system. The process to generate, modify and add new icons is further described in the [ICONOGRAPHY document](./WIP_ICONOGRAPHY.md)

## Packages and libraries

We will divide the packages and libraries used by the DS into categories to make it simpler to track and understand. It is important to note that the DS is a long standing project, and some decisions were taken a couple of years ago.

### Bundling

Most of the packages of the DS are bundled with Rollup, to be more specific, only the CKEditor build `epods-ckeditor-build` is not bundled with Rollup, but with Webpack, due to constrains with CKEditor. Please note that aside of the main bundlers, some plugins are used to facilitate the bundling of specific assets. To prevent bloating of the documentation, we will point to the config files of each package so it can be easily checked.

#### Webpack

For `epods-ckeditor-build` you will find the `webpack.config.js` file at the root of the package. The file is the same as the default CKEditor config file, with some small adjustments to replace the iconography of the CKEditor's toolbar. We can find the list of icons to replace in the [CKEditor's docs](https://github.com/ckeditor/ckeditor5/blob/781afe32dbd80ca4b42aa60b6ea38c3c82e0702e/docs/framework/architecture/ui-components.md). For further explanation on how the icon customization works, check "[How to customize the CKEditor 5 icons?](https://ckeditor.com/docs/ckeditor5/latest/framework/how-tos.html#how-to-customize-the-ckeditor-5-icons)" on the official documentation.

#### Rollup

For the rest of the packages, you can find the `rollup.config.js` file either on the root of the package (`epods-ckeditor-component`) or inside of `root/config-files`.

### Components

The DS library uses third party components as its base. The main packages used by the DS are [BaseWeb](https://baseweb.design/) and [PrimeReact](https://primereact.org/), both are well established component libraries with a big community behind. Most of the components have as base `BaseWeb`, the components that use `PrimeReact` are the following: `DataTable`, `TreeTable`, `Paginator`, `Upload` and `Carousel`. Also, the DS uses [Styletron](https://styletron.org/) to style its components. Finally, note that there are other libraries used in our components that helps with utilities: [@dnd-kit](https://docs.dndkit.com/), [react-color](https://casesandberg.github.io/react-color/), [react-focus-lock](https://github.com/theKashey/react-focus-lock#readme), [react-highlight-words](https://github.com/bvaughn/react-highlight-words#readme), [react-hotkeys-hook](https://react-hotkeys-hook.vercel.app/), [react-resize-detector](https://github.com/maslianok/react-resize-detector), [react-speech-recognition](https://webspeechrecognition.com/), [react-to-print](https://github.com/MatthewHerbst/react-to-print#readme). Finally, aside from these, the DS has provided some use examples of [TanStack Table](https://tanstack.com/table/latest), to cover use cases that do not fit PrimeReact's table.

#### BaseWeb overrides

BaseWeb has a feature called `overrides`. Overrides gives us full access to all sub-components that form their components. With overrides we can modify styles, props, and even replace the whole sub-component. BaseWeb has an overrides tab in each of their components for ease to use, and a great [understanding overrides document](https://baseweb.design/guides/understanding-overrides/) that will guide developers understand the concept.

### Styling with Styletron

#### Style Function

​Styletron allows you to style React components with high performance and an abstract style at the component level. The library proposes a good CSS and JS solution for creating a custom component of React that Styletron renders as common elements of HTML. To use the library, provide an instance of the "styletron engine" as a wrapper for your application.

To use the library, install the styletron-engine-atomic and styletron-react packages from the npm repository.

In the next section, we have included a simple example that shows how to use the library. In this case, we have used the "styled" function which expects two arguments:

- **element type**: the underlying DOM element
- **style function/object**: styles to be applied

```js
import React from "react";

import { Provider as StyletronProvider, styled } from "styletron-react";
import { Client as Styletron } from "styletron-engine-atomic";

function SampleCode() {
  //Create a client engine instance
  const engine = new Styletron();

  //Create styled components with styled function
  const Button = styled("button", props => ({
    backgroundColor: 'var(--epods--color-brand-red)',
    ':hover': {
      backgroundColor: 'var(--epods--color-secondary)',
    },
  }))

  const Title = styled("h4", props => ({
    color: 'var(--epods--color-primary)'
  }))

  return (
    // 2. Provide the engine to the app
    <StyletronProvider value={engine}>
      <div className="App">
        <Title className"text-uppercase">Sample code</Title>
        <Button className="py-3">Native button</Button>
      </div>
    </StyletronProvider>
  );
}

export default SampleCode;
```

> [!NOTE] You can [add a prefix](https://styletron.org/api-reference#options) for all generated class names. This is recommended to prevent possible clashing of class names within MFE.

#### Inline styles in classNames

​Inline-styles are specified with a JavaScript object that is sent directly using HTML or JSX. Replace the "-" character in the object keys of the camelCase text.

```js
import React from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';

function sampleCode() {
  const [css] = useStyletron();

  const titleStyles = {
    color: 'var(--epods--color-primary)',
  };

  return (
    <div className="App">
      <h4 className={css(titleStyles)}>Sample code</h4>
      <button className={css({ backgroundColor: 'var(--epods--color-brand-red)' })}>Native button</button>
    </div>
  );
}
export default sampleCode;
```

There are two options. Complete **one** of the following:

- Create an object with style information and refer to it in the style attribute:
  `className={css(titleStyles)}`
- Style the component by passing the style directly:
  `className={css({ backgroundColor: "var(--epods--color-brand-red)" })}`

### Documentation

To document and showcase how the components work, we use [Storybook v6](https://storybook.js.org/) and its plugins. As it's common, the configuration is inside the `.storybook` folder. For legacy reasons, at the moment of writing this document, the `.storybook` is within the `lib-epods-react-components` package. In the config, you will find the add-ons used, highlighting the use of:

- `addon-a11y`: flags accessibility issues in the components within Storybook
- `addon-docs`: allows for further customisation using the _docs_ tab
- `addon-controls`: allows the users to control and change component props to showcase its usage

### Other

#### PNPM

The mono-repository solution that the DS uses is [`pnpm`](https://pnpm.io/) – an effective package manager with the workspaces support. This library gives the DS the tools and high level features that allows a smooth workflow for our solution. You can see the use of pnpm on the [scripts section](#scripts) of this document.

#### Prettier

As it is common, the DS has formatting rules in place to harmonise the code stile an prevent noise, from different code formatting in the code, while doing PRs or merging code. The DS uses the well-known library "prettier". You can find both config files for this `.prettierignore` (with the files to be ignored) and `.prettierrc.js` with the formatting configuration.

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

To catch accessibility (a11y) issues as early in the development process as possible, we use Axe linter. A linter from `Deque Systems` that will flag accessibility problems as any linter would other issues. For it to be able to understand what our components are "under the hood", you need to add some configuration. You can find the configuration file `axe-linter.yml` in the root file. This will map the components and props to native HTML tags and attributes. For extra information on how this is set up in GitHub Actions, check [the specific documentation](../Accessibility/AXE_LINTER.md) for it.

## Scripts overview

### Root

This document describes all available npm scripts in the root `package.json` of the monorepo.

---

#### General Build and Install

- **build-prod**: runs production build for all internal packages sequentially (`svg-icons`, `react-ui`, `ckeditor`, `patterns`, `react-ui-corporate`)

```shell
pnpm run lib-svg-icons:build-prod && pnpm run lib-react-ui:build-prod && pnpm run lib-ckeditor-build:build-prod && pnpm run lib-ckeditor-component:build-prod && pnpm run lib-patterns-ui:build-prod && pnpm run lib-react-ui-corporate:build-prod
```

- **gcloud-token**: authenticates with Google Artifact Registry (GAR) using google-artifactregistry-auth

```shell
  npm_config_registry=https://registry.npmjs.org npx google-artifactregistry-auth
```

- **install-all**: authenticates via GAR token and installs all dependencies for the monorepo

```shell
 pnpm run gcloud-token && pnpm install
```

#### Package-level scripts

The following scripts are namespaced per package.
Replace `<PACKAGE_NAME>` with one of: - `@epo/epods-ckeditor-build` - `@epo/epods-ckeditor-component` - `@epo/epods-product-patterns` - `@epo/epods-react-components` - `@epo/epods-react-components-corporate` - `@epo/epods-svg-icons`

- **<PACKAGE_NAME>:build-prod**: runs the build-prod command of <PACKAGE_NAME>

```shell
  pnpm --filter <PACKAGE_NAME> run build-prod
```

- **<PACKAGE_NAME>:build-storybook**: builds a static Storybook bundle for <PACKAGE_NAME> (`@epo/epods-react-components` and `@epo/epods-react-components-corporate` only)

```shell
  pnpm --filter <PACKAGE_NAME> run build-storybook
```

- **<PACKAGE_NAME>:storybook**: launches Storybook in development mode for <PACKAGE_NAME>

```shell
  pnpm --filter <PACKAGE_NAME> run storybook
```

- **<PACKAGE_NAME>:test**: runs all unit tests for <PACKAGE_NAME>

```shell
pnpm --filter <PACKAGE_NAME> run test
```

- **<PACKAGE_NAME>:test:report**: runs tests and serves coverage report via a local HTTP server

```shell
pnpm --filter <PACKAGE_NAME> run test && http-server ./packages/<PACKAGE_DIR>/coverage/lcov-report
```

- **<PACKAGE_NAME>:test:single**: runs a single or focused test suite for <PACKAGE_NAME>

```shell
pnpm --filter <PACKAGE_NAME> run test:single
```

- **<PACKAGE_NAME>:test:snapshot**: runs or updates snapshot tests for <PACKAGE_NAME>

```shell
pnpm --filter <PACKAGE_NAME> run test:snapshot

```

- **<PACKAGE_NAME>:test:watch**: runs tests in watch mode for <PACKAGE_NAME>

```shell
pnpm --filter <PACKAGE_NAME> run test:watch
```

#### Global test and lint scripts

- **test-all**: runs all test suites across all @epo/\* packages with debug logs and sequential workspace concurrency

```shell
pnpm --filter @epo/* --aggregate-output --reporter=default --loglevel=debug --workspace-concurrency=1 run test
```

- **test:snapshot**: runs or updates snapshot tests for all packages

```shell
pnpm --filter @epo/* --aggregate-output run test:snapshot
```

- **fix**: autofixes SCSS lint issues across the repo using stylelint

```shell
stylelint ./**/*.scss --fix
```

- **pretty**: formats codebase using Prettier for supported file types

```shell
prettier --write "./**/*.{js,jsx,mjs,cjs,ts,tsx,json,html}"
```

#### Utilities

- **server**: serves the compiled @epo/epods-react-components Storybook via a static http-server (port 8080)

```shell
http-server ./packages/lib-epods-react-components/.out -p 8080 -c-1
```

- **corporate-server**: serves the compiled @epo/epods-react-components-coporate Storybook via a static http-server (port 8081)

```shell
http-server ./packages/lib-epods-react-components-corporate/.out -p 8081 -c-1
```

- **changeset:add**: creates a new changeset entry for versioning and release notes

```shell
pnpm changeset
```

- **prepare**: initialises Git hooks via husky (executed automatically during install)

```shell
husky
```

### Neutral and Corporate components

- **build-css**: calls rollup to bundle only the CSS the project

```sh
rollup --config config-files/rollup-css-only.config.js
```

- **build-prod**: calls rollup to bundle the project

```sh
 rollup --config config-files/rollup.config.js
```

- **test**: runs all tests of the package and updates the snapshots

```sh
jest --coverage --verbose --env=jsdom --passWithNoTests --no-watchman --maxWorkers=5 --collectCoverage
```

- **test:single**: runs the test that file name matches the pattern `testname.test.tsx`

```sh
npm_config_testname=$npm_config_testname jest \"$npm_config_testname*.test.tsx\" --verbose --env=jsdom --passWithNoTests
```

- **test**: runs all tests of the package and updates the snapshots

```sh
jest --coverage --env=jsdom --passWithNoTests --no-watchman --updateSnapshot
```

- **test:watch**: runs all tests of the package in watch mode

```sh
jest --coverage --env=jsdom --passWithNoTests --watch
```

- **storybook**: starts Storybook at port 33131

```sh
start-storybook -p 33131
```

- **build-storybook**: builds the Storybook page inside `.out` file

```sh
build-storybook -c .storybook -o .out
```

- **prepublishOnly**: lifecycle npm hook, called before the publish step when `pnpm publish` command runs on CI/CD

```sh
npm run build-prod
```

### Product patterns

- **build-prod**: calls rollup to bundle the project

```sh
rollup --config config-files/rollup.config.js
```

- **test**: runs all tests of the package with 5 workers (CI/CD limitations) and collects its coverage

```sh
jest --coverage --verbose --env=jsdom --passWithNoTests --no-watchman --maxWorkers=5 --collectCoverage
```

- **test:single**: runs the test that file name matches the pattern `testname.test.tsx`

```sh
npm_config_testname=$npm_config_testname jest \"$npm_config_testname*.test.tsx\" --verbose --env=jsdom --passWithNoTests
```

- **test:snapshot**: runs all tests of the package and updates the snapshots

```sh
jest --coverage --env=jsdom --passWithNoTests --no-watchman --maxWorkers=5 --updateSnapshot
```

- **test:watch**: runs all tests of the package in watch mode

```sh
jest --coverage --env=jsdom --passWithNoTests --watch
```

- **build-storybook**: builds the Storybook page inside `.out` file

```sh
build-storybook  -c .storybook -o .out
```

- **prepublishOnly**: lifecycle npm hook, called before the publish step when `pnpm publish` command runs on CI/CD

```sh
npm run build-prod
```

### SVG Iconography

- **build-prod**: calls rollup to bundle the iconography

```sh
rollup --config config-files/rollup.config.js
```

- **prepublishOnly**: lifecycle npm hook, called before the publish step when `pnpm publish` command runs on CI/CD

```sh
npm run build-prod
```

### CKEditor Build

- **build-dev**: bundle for development and testing

```sh
webpack --mode development
```

- **build-prod**: bundles the CKEditor build with webpack and moves the dist to `ckeditor-component`

```sh
webpack --mode production && node move-dist-to-component
```

- **prepublishOnly**: lifecycle npm hook, called before the publish step when `pnpm publish` command runs on CI/CD

```sh
npm run build-prod
```

### CKEditor Component

- **build-prod**: runs all the necessary actions to get a production ready bundle. Calling any other scripts necessary to import or manage the necessary files. Finally, it calls for rollup to bundle the files.

```sh
npm run import-css && npm run export-editor && rollup --config rollup.config.js
```

- **import-css**: since our solution involves an \<iframe>, you need to import the necessary stylesheets for our DS component to work within it

```sh
node scripts/import-css.js
```

- **export-editor**: generates the \<iframe> that will contain the editor. It will get the CKEditor build and the styles, add them to the component and generates a component ready to be bundled.

```sh
node scripts/export-editor.js
```

- **prepublishOnly**: lifecycle npm hook, called before the publish step when `pnpm publish` command runs on CI/CD

```sh
npm run build-prod
```
