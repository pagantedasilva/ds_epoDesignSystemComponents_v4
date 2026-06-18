# BackstopJS multi-theme visual test runner

This CLI tool runs [BackstopJS](https://github.com/garris/BackstopJS) visual regression tests across multiple components and themes.  
It supports running tests, generating reference images, and approving failed tests — all from a single binary.

It supports:

- Running tests
- Generating reference images
- Approving failed tests
- Copying & organizing reference images for multi-theme testing

---

### CLI Options

|    Argument    |            Type            | Default value  |                           Description                           |
| :------------: | :------------------------: | :------------: | :-------------------------------------------------------------: |
| `--components` |          `string`          | all components | Comma-separated list of components to test (case-insensitive).  |
|   `--scope`    |    `neutral\|corporate`    |   `neutral`    |  Select component scope: neutral (`light/dark`) or corporate.   |
|   `--theme`    |          `string`          |   all themes   | to test (light, dark, etc.). For corporate: `light` by default. |
|   `--filter`   |          `string`          |      none      |               BackstopJS scenario filter (regex).               |
|     `--t`      |         `boolean`          |     `true`     |               action to perform: test (default),                |
|     `--r`      |         `boolean`          |    `false`     |                  action to perform: reference.                  |
|     `--a`      |         `boolean`          |    `false`     |                   action to perform: approve.                   |
|   `--action`   | `test\|reference\|approve` |     `test`     |          Action to perform: test, reference, approve.           |

Action → Backstop command mapping

CLI Action BackstopJS Command Description

- test (--t) backstop test. Runs visual tests, compares screenshots with reference images.
- reference (--r) backstop reference. Generates new reference images for the specified components/themes.
- approve (--a) backstop approve. Updates reference images with results from failed tests.

---

### BS folders structure

```
backstop_data/
  ├── new_bitmaps_reference_all/    # Reference images
  ├── corporate_bitmap_references/  # Corporate reference images
  ├── results/                      # Test results & reports
  ├── engine_scripts/               # BackstopJS scripts

backstop_tests/
  ├── backstop_runner/
  │   ├── src/                      # Core logic
  │   │   ├── testsRunner.js        # The main CLI runner script
  │   │   ├── configGenerator.js    # Logic to generate the config
  │   │   └── scenariosGenerator.js # Logic to build scenarios
  │   │
  │   ├── helpers/
  │   │   ├── validators.js         # Validation helpers
  │   │   └── messages.js           # Reusable messages
  │   │
  │   ├── __tests__/                # All tests for the runner
  │   └── index.js                  # BS runner executor
  │
  ├── light_theme/                  # configuration/scenarios for components (light_theme)
  ├── dark_theme/                   # configuration/scenarios for components (dark_theme)
  ├── corporate_theme/              # configuration/scenarios for corporate components (light_theme)
  └── constants.js                  # Component, viewport, theme lists
```

---

### Running BS tests script from the DS root package.json

PREQUESITS:

- [BackstopJS](https://github.com/garris/BackstopJS) installed
- [NodeJS](https://nodejs.org/en/) installed
- [npm](https://www.npmjs.com/) installed

RUN:

- run
  - prod built storybook `pnpm run lib-react-ui:build-storybook` and `npm run server` (for Neutral)
  - prod built storybook `pnpm run lib-react-ui-corporate:build-storybook` and `npm run corporate-server` (for Corporate)
    OR
  - dev built `pnpm run lib-react-ui:storybook` (for Neutral)
  - dev built `pnpm run lib-react-ui-corporate:storybook` (for Corporate)

> [!IMPORTANT]
> There are two different server URL constants for Neutral and Corporate storybooks in `constants.js`. Choose one from the options for each Storybook (the URLs for locally built Storybook are enabled by default).

```js
// run all tests for both themes
npm run backstop:test

// run all tests for light theme
npm run backstop:test -- --theme=light

// run all corporate component tests
npm run backstop:test -- --scope=corporate

// run tests for the Button component for light theme
npm run backstop:test -- --components=button --theme=light

// run tests for the several components for light theme
npm run backstop:test -- --components=button,Badge --theme=light

// run test(s) with label includes "clicking on name" for the Button component light theme
npm run backstop:test -- --components=button --theme=light --filter="clicking on name"

// run tests for corporate Button component
npm run backstop:test -- --scope=corporate --components=button

// run and approve test(s) with label includes "clicking on name" for the Button component light theme
npm run backstop:test -- --components=button --theme=light --filter="clicking on name" --a

// run and create reference(s) for scenario(s) with label includes "clicking on name" for the Button component light theme
npm run backstop:test -- --components=button --theme=light --filter="clicking on name" --r

// generate corporate references for selected component scenario labels
npm run backstop:test -- --scope=corporate --components=button --filter="clicking on name" --r
```

---

## How the TestsRunner works

```mermaid
flowchart TD
    A[Start CLI] --> B[Parse arguments]
    B --> C{Action?}
    C -->|"--t (test)"| D[Generate Backstop config for selected components/themes]
    C -->|"--r (reference)"| E[Generate Backstop reference images]
    C -->|"--a (approve)"| F[Approve failed tests & update references]
    D --> G[Run backstop test]
    E --> H[Run backstop reference]
    F --> I[Run backstop approve]
    G --> J[Output test report]
    H --> J
    I --> J
    J --> K[Done]
```

---

## Example Workflow

```mermaid
sequenceDiagram
    participant User
    participant Runner
    participant BackstopJS
    User->>Runner: pm run backstop:test -- --components=button --theme=light --t
    Runner->>Runner: Parse CLI arguments
    Runner->>Runner: Generate config for Button + light theme
    Runner->>BackstopJS: Run "backstop test"
    BackstopJS-->>Runner: Test results
    Runner-->>User: Print results & report link
```

---

### The bitmap references standardized naming convention:

`All_<ComponentName>_<Theme>_visual_tests_<LabelSnakeCase><Tail>`

---

### Run BS Runner unit tests

Run script from the root package.json

```
npm run backstop:test-runner
```

### Troubleshooting section

1. **Error:** _During BackstopJS or puppeteer test execution, you may encounter the following error:_

```bash
Error: Could not find expected browser (chrome) locally. Run npm install to download the correct Chromium revision (1022525).
```

**Cause:**  
This is usually caused by the way **pnpm** manages node_modules and caching. puppeteer's `chromium` binary is stored inside `.pnpm` virtual directories, which can prevent automatic downloading or correct path resolution. Simply running `pnpm install` may not always fetch the Chromium binary due to lifecycle script limitations (`ignore-scripts = true`) or pnpm's symlinked folder structure.

**Solution:**  
Manually run `puppeteer`'s install script to ensure `chromium` is downloaded correctly:

```bash
node node_modules/.pnpm/puppeteer@15.5.0/node_modules/puppeteer/install.js
```

<!-- # for puppeteer@22.15.0: install chromium-browser with sudo + add engineOptions: { executablePath: '/usr/bin/chromium-browser' } in ./backstop_tests/backstop_runner/src/configGenerator.js
```bash
sudo apt install chromium-browser
```
# OR to follow guide https://learn.microsoft.com/en-us/windows/wsl/tutorials/gui-apps#install-google-chrome-for-linux and set { executablePath: '/usr/bin/google-chrome' } in ./backstop_tests/backstop_runner/src/configGenerator.js -->
