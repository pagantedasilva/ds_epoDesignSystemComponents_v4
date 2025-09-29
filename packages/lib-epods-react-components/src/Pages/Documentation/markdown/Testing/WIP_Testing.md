# Unitary Testing in Design System

Start by installing Design System (DS) repository locally, by the following links:

- Version 3: https://git.epo.org/web/ds_epoDesignSystemComponents.git
- Version 4: https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4

Open the project in your IDE of choice. At packages/lib-epods-react-components/src/Components we have a folder per component that exists in DS. Here is a look to the overall tree of a component:

![image](images/testing-tree.png)

Inside a component’s folder you can find its specific files, like `index.tsx`, `styles.tsx`, `types.ts` and `view.tsx`, a folder for its storybook stories (containing code for a component’s template or style that can be project specific; it can be useful to copy-paste code for testing) and a folder for the tests. The last one, if non-existent, must be named `__test__` and it is here that the component’s test files must be created. In the previous image, we can also see a folder named `__snapshots__`, it stores a representation of the current state of the default component.

Currently in DS, we are using React Testing Library and Jest to create our unitary tests, and it is more focused on testing components from the user's perspective.

Many tests are intuitive and can also be developed after a brief manual exploration of the components in Storybook. Storybook is automatically deployed in project’s Git page, whenever a new version is released. You can access it in the following links:

- Version 3: https://pages.git.epo.org/web/ds_epoDesignSystemComponents/
- Version 4: https://pages.git.epo.org/design-system/ds_epoDesignSystemComponents_v4/

## Main scripts:

Here are some commands to let you know the testing status of the checked-out branch at the local repository (run these in terminal at project’s folder level):

- `npm run lib-react-ui:test`
  - runs all tests and updates Jest test report at packages/lib-epods-react-components/test_results/jest-tests-report.html
  - it is possible to configure exclusions at packages/lib-epods-react-components/jest.config.js
- `npm run lib-react-ui:test:report`
  - runs all tests and generates a live report at packages/lib-epods-react-components/coverage/lcov-report/index.html, where you can navigate through components and code, to verify code coverage
- `npm run lib-react-ui:test:single`
  - runs tests for a single component specified at line 18 of packages/lib-epods-react-components/package.json
  - On v3 it is possible to not input component name in package.json and to simply run: `npm run lib-react-ui:test:single --ComponentName`
- `npm run lib-react-ui:test:snapshot`
  - tests/updates snapshots (should be run regularly)

Other commands can be check out at packages/lib-epods-react-components/package.json.

## Sonarqube

Sonarqube is also used to check code quality and coverage, and it has different configurations of the local tests, so be sure to check them at:

- Version 3: https://sonarqube.internal.epo.org/dashboard?id=des%3Aepo-design-system-develop
- Version 4: https://sonarqube.internal.epo.org/dashboard?id=des%3Aepo-design-system-v4

## Security tests (Dependabot)

## Accessibility tests

### Axe Deque tools

By using Axe Deque tools we are reporting detected accessibility issues.
The reports can be found at OpenText

### Storybook addon

From Storybook developers can detect accessibility issues.
By clicking on the button, the test can be re-run. This is usefull when a component shows/hide different content.
e.g., A selct component when collapsed or open showing a list of options

## Main scripts:

- `lib-react-ui:test`
- `lib-react-ui:test:single`
- `lib-react-ui:test:snapshot`
- `lib-react-ui:test:report`

### lib-react-ui:test:

<!-- TODO remove lerna from docs -->

`lerna run test --scope=@epo/epods-react-components --stream`

Lerna will run the npm script "test" under the **_packages/lib-epods-react-components_** package.
This script run the unit tests of all components.

> **Note:** under the packages/lib-epods-react-components/package.json:
>
> - Name of the package: "name": "@epo/epods-react-components"
> - "test" script: "test": "jest --coverage --verbose --env=jsdom --passWithNoTests --no-watchman --maxWorkers=5 --collectCoverage"

### lib-react-ui:test:single:

`lerna run test:single --scope=@epo/epods-react-components --stream`

### lib-react-ui:test:snapshot:

`lerna run test:snapshot --scope=@epo/epods-react-components --stream`

### lib-react-ui:test:report:

`lerna run test --scope=@epo/epods-react-components --stream && http-server ./### ackages/lib-epods-react-components/coverage/lcov-report`
