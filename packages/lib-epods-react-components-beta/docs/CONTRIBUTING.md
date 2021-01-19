# Contributing to EPO Design System

EPO Design System projects developers could contribute to the EPO Design System library project in different ways:

-   To fix bugs founded on the DS components.
-   To add new variants to the existing DS components.
-   To add new components into the DS library.

## Semantic Versioning

EPO Design System follows semantic versioning.

<!-- // TODO: to decide versioning -->

-   When releasing critical bug fixes, we make a patch release by changing the `Z` number (e.g: 15.6.2 to 15.6.3).
-   When releasing new features or non-critical fixes, we make a minor release by changing the `Y` number (e.g: 15.6.2 to 15.7.0).
-   When releasing breaking changes, we make a major release by changing the `X` number (ex: 15.6.2 to 16.0.0).

Major releases can also contain new features, and any release can include bug fixes.

Minor releases are the most common type of release.

Every significant change is documented in the changelog file.

## How to contribute

First step of contribution is to open a new issue in Jira trought the [feedback form]()
Contributors should submit their changes in a properly branch and with all tests passing (test management need to be defined)

<!--  TODO: REVIEW (Explain initial contribution steps. Open a new issue in Drupal/Jira…) -->

## Sending a Pull Request

When in doubt, keep your Pull Requests small. To give a Pull Request the best chance of getting accepted, don't bundle more than one feature or bug fix per Pull Request. It's often best to create two smaller Pull Requests than one big one, you can review the [conventional commits documentation](./CONVENTIONAL_COMMITS.md) for that.

1. Clone the repository.

```sh
git clone ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git
```

2. Install the dependencies:

```sh
npm install-all
```

3. Create a new topic branch:

```sh
git checkout -b feature/my-topic-branch
```

4. Make changes, commit and push to the repository:

```sh
git push -u origin HEAD
```

5. Go to [the EPO repository](https://bitbucket-p.internal.epo.org/projects/COMMON/repos/epo-designsystem-components/browse) and make a Pull Request.

The core team is monitoring for Pull Requests. We will review your Pull Request and either merge it, request changes to it, or close it with an explanation.

<!-- TODO: review from here -->

### How to increase the chance of being accepted?

CI runs a series of checks automatically when a Pull Request is opened. If you're not
sure if your changes will pass, you can always open a Pull Request and the GitHub UI will display a summary of
the results. If any of them fail, refer to [Checks and how to fix them](#checks-and-how-to-fix-them).

Make sure the following is true:

-   The branch is targeted at `next` for ongoing development. We do our best to keep `next` in good shape, with all tests passing. Code that lands in `next` must be compatible with the latest stable release. It may contain additional features, but no breaking changes. We should be able to release a new minor version from the tip of `next` at any time.
-   If a feature is being added:
    -   If the result was already achievable with the core library, explain why this feature needs to be added to the core.
    -   If this is a common use case, consider adding an example to the documentation.
-   When adding new features or modifying existing, please include tests to confirm the new behavior. You can read more about our test setup in our test [README](https://github.com/mui-org/epo-components/blob/next/test/README.md).
-   If props were added or prop types were changed, the TypeScript declarations were updated.
-   When submitting a new component, please add it to the [lab](https://github.com/mui-org/epo-components/tree/next/packages/epo-components-lab).
-   The branch is not behind its target.

Because we will only merge a Pull Request for which all tests pass. The following items need is true. We will provide assistance if not:

-   If TypeScript declarations were changed, `yarn typescript` passed.
-   The code is formatted (run `yarn prettier`).
-   The code is linted (run `yarn lint`).
-   If API documentation is being changed in the source (run `yarn docs:api`).
-   If demos were changed, make sure `yarn docs:typescript:formatted` does not introduce changes.
    See [about writing demos](#3-write-the-content-of-the-demo).
-   The Pull Request title follows the pattern `[Component] Imperative commit message`. (See: [How to Write a Git Commit Message](https://chris.beams.io/posts/git-commit/#imperative) for a great explanation)

#### Checks and how to fix them

If any of the checks fails click on the _Details_
link and review the logs of the build to find out why it failed. The following
section gives an overview of what each check is responsible for.

##### ci/codesandbox

This task should not fail in isolation. It creates multiple sandboxes on CodeSandbox.com that use the version
of epo-components that was built from this Pull Request. Use it to test more complex scenarios.

##### ci/circleci: checkout

A preflight check to see if the dependencies and lockfile are ok. Running `yarn`
and `yarn deduplicate` should fix most of the issues.

##### ci/circleci: test_static

Checks code format, and lints the repository. The log of the failed build should explain
how to fix the issues.

##### ci/circleci: test_unit-1

Runs the unit tests in a `jsdom` environment. If this fails then `yarn test:unit`
should<sup>[1](#accessiblity-tree-exclusion)</sup> fail locally as well. You can narrow the scope of tests run with `yarn test:unit --grep ComponentName`.

##### ci/circleci: test_browser-1

Runs the unit tests in multiple browsers (via Browserstack). The log of the failed
build should list which browsers failed. If Chrome failed then `yarn test:karma`
should<sup>[1](#accessiblity-tree-exclusion)</sup> fail locally as well. If other browsers failed debugging might be trickier.

##### ci/circleci: test_regression-1

Renders tests in `test/regressions/tests` and makes screenshots. This step shouldn't
fail if the others pass. Otherwise, a maintainer will take a look. The screenshots
are evaluated in another step.

##### argos

Evaluates the screenshots taken in `test/regressions/tests` and fails if it detects
differences. This doesn't necessarily mean your Pull Request will be rejected as a failure
might be intended. Clicking on _Details_ will show you the differences.

#### ci/circleci: test_types

Typechecks the repository. The log of the failed build should list all issues.

##### deploy/netlify

Renders a preview of the docs with your changes if it succeeds. Otherwise `yarn docs:build`
or `yarn docs:export` usually fail locally as well.

##### mui-org.epo-components (Azure Pipelines)

This task is mostly responsible for monitoring the bundle size. It will only report
the size if the change exceeds a certain threshold. If it fails there's usually
something wrong with the how the packages or docs were built.

#### codecov/project

Monitors coverage of the tests. A reduction in coverage isn't necessarily bad but
it's always appreciated if it can be improved.

#### Misc

There are various other checks done by Netlify to check the integrity of our docs. Click
on _Details_ to find out more about them.

#### Caveats

##### Accessibility tree exclusion

Our tests also explicitly document which parts of the queried element are included in
the accessibility (a11y) tree and which are excluded. This check is fairly expensive which
is why it is disabled when tests are run locally by default. The rationale being
that in almost all cases including or excluding elements from a query-set depending
on their a11y-tree membership makes no difference. The queries where this does
make a difference explicitly include this check e.g. `getByRole('button', { hidden: false })` (see [byRole documentation](https://testing-library.com/docs/dom-testing-library/api-queries#byrole) for more information).
To see if your test (`test:browser` or `test:unit`) behaves the same between CI and local environment set the environment variable `CI` to `'true'`.

### Trying the changes on the documentation site

The documentation site is built with epo-components and contains examples of all the components.
This is a great place to experiment with your changes.

To get started:

```sh
yarn
yarn docs:dev
```

You can now access the documentation site [locally](http://localhost:3000).
Changes to the docs will hot reload the site. If you make changes to TypeScript files
in the docs run `yarn docs:typescript --watch` in a separate terminal.

Where possible, please add tests for any changes you make.
Tests can be run with `yarn test`.

### Updating the component API documentation

The component API in the component `propTypes` and under `docs/pages/api-docs` is auto-generated from the JSDOC in the TypeScript declarations.
Be sure to update the documentation in the corresponding `.d.ts` files (e.g. `packages/epo-components/src/Button/Button.d.ts` for `<Button>`) and the run:

```sh
$ yarn proptypes
$ yarn docs:api
```

### Coding style

Please follow the coding style of the project. epo-components uses prettier and eslint, so if possible, enable linting in your editor to get real-time feedback.

-   `yarn prettier` reformats the code.
-   `yarn lint` runs manually the linting rules.

Finally, when you submit a Pull Request, they are run again by our continuous integration tools, but hopefully, your code is already clean!

## How to add a new demo in the documentation?

You need to **create** a new file and **modify** two files.
For example, let say you want to add new demos for buttons component, then you have to go through the following steps:

#### 1. Add a new React component file under the related directory.

In this case, you are going to add the new file to the following directory:

```
docs/src/pages/components/buttons/
```

and give it a name: `SuperButtons.js`.

#### 2. Edit the page Markdown file.

The Markdown file is the source for the website documentation. So, whatever you wrote there will be reflected on the website.
In this case, the file you need to edit is `docs/src/pages/components/buttons/buttons.md`.

Changes should only be applied to the English version e.g. only `app-bar.md` and
not `app-bar-de.md`. For contributions concerning translations please read the [section
about translations](#translations).

```diff
+### Super buttons
+
+Sometimes, you need a super button to make your app looks **superb**. Yea ...
+
+{{"demo": "pages/components/buttons/SuperButtons.js"}}
```

#### 3. Write the content of the demo

epo-components documents how to use this library with TypeScript.

If you are familiar with this language, write the demo in TypeScript, and only, in a \*.tsx file.
When you're done run `yarn docs:typescript:formatted` to automatically create the JavaScript version.

If you are no familiar with that language, write the demo in JavaScript, a core contributor might help you to migrate it to TypeScript.

#### 4. You are done 🎉!

In case you missed something, [we have a real example that can be used as a summary report](https://github.com/mui-org/epo-components/pull/19582/files).

## Translations

Translations are handled via [Crowdin](https://translate.epo-components.com).
You don't need to apply any changes to localized versions of our markdown files
i.e. files having a `-locale` suffix. Crowdin automatically takes care of syncing
these changes across the localized versions.

## Roadmap

To get a sense of where epo-components is heading, or for ideas on where you could contribute, take a look at the [roadmap](https://epo-components.com/discover-more/roadmap/).

## License

By contributing your code to the mui-org/epo-components GitHub repository, you agree to license your contribution under the MIT license.
