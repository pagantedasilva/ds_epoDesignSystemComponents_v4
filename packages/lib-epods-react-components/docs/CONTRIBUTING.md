# Contributing to EPO Design System

EPO Design System projects developers could contribute to the EPO Design System library project in different ways:

-   To fix bugs founded on the Design System components.
-   To add new variants to the existing Design System components.
-   To add new components into the Design System library.

## Semantic Versioning

EPO Design System follows semantic versioning.

-   When releasing critical bug fixes, we make a patch release by changing the `Z` number (e.g: 15.6.2 to 15.6.3).
-   When releasing new features or non-critical fixes, we make a minor release by changing the `Y` number (e.g: 15.6.2 to 15.7.0).
-   When releasing breaking changes, we make a major release by changing the `X` number (ex: 15.6.2 to 16.0.0).

Major releases can also contain new features, and any release can include bug fixes.

Minor releases are the most common type of release.

Every significant change is documented in the changelog file.

## How to contribute

-   First step of contribution is to open a new issue in Jira trough this [feedback form](https://jira.internal.epo.org/servicedesk/customer/portal/212/create/2946). The issues will be reviewed and validated before the start of the contribution implementation.

-   When the issue is ready to develop, then you can clone de repository and create a branch from the Jira task issue ensuring you are always working from `develop` branch and following git branch naming convention:

    -   `feature:` used it for new developments
    -   `fix:` used for bug fixes or new developments of actual developed components
    -   `hotfix:` used for urgent fixes and created from `master` branch.

-   Contributors should submit their changes in a properly branch and with all tests passing (test management need to be defined)

## Branch organization

<!--  TODO: discuss about how to organize branches, this proposal supposes that master branch will do the deploy on Nexus -->

-   `master:` only release and hotfix branches will be merged on master.
-   `develop:` all contribution Pull Request will be merged in develop branch.
-   `hotfix:` only for urgent fixes, it will be created and merged directly in master branch.
-   `release:` we will use this branch to upgrade the library version when have a certain number of contributions Pull Request, then merge it into develop and then into master.

## Sending a Pull Request

When in doubt, keep your Pull Requests small. To give a Pull Request the best chance of getting accepted, don't bundle more than one feature or bug fix per Pull Request. It's often best to create two smaller Pull Requests than one big one, also avoid to have more than 10 commits per Pull Request, you can review the [conventional commits documentation](./CONVENTIONAL_COMMITS.md) for that.

1. Clone the repository.

```sh
git clone ssh://git@bitbucket-p.internal.epo.org:7999/common/epo-designsystem-components.git
```

2. Install the dependencies:

```sh
npm run install-all
```

3. Create a new topic branch from Jira task and from `develop` branch:

```sh
git checkout -b feature/my-topic-branch
```

4. Make changes, commit and push to the repository:

```sh
git push -u origin HEAD
```

<!-- TODO: review tag workflow, maybe should be better to no specify any name or tag and monitor the PR of the library -->

5. Go to [the EPO repository](https://bitbucket-p.internal.epo.org/projects/COMMON/repos/epo-designsystem-components/browse) and make a Pull Request.

The core team is monitoring for Pull Requests. We will review your Pull Request and either merge it, request changes to it, or close it with an explanation.

<!-- TODO: decide about how manage a releases calendar and custom deploys to Nexus -->

Once the Pull Request merged to master branch a new version of the library will be released following the releases calendar (e.g. 10 Pull Requests per release).

**NOTE:** If you cannot wait until next release is published and want to have available your contribution because you need to use it, you can change the library name in the `package.json` (e.g. "@epo-components-project-name") and make a custom deploy to Nexus.

<!-- TODO: review these checks -->

### How to increase the chance of being accepted?

To ensure your Pull Request will be accepted sooner you can make some checks to have more agility in the process:

Make sure the following is true:

-   The branch is created from `develop` branch and connected to the Jira task issue.
-   If a feature is being added:
    -   If the result was already achievable with the core library, explain why this feature needs to be added to the core.
    -   If this is a common use case, consider adding an example to the documentation.
-   When adding new features or modifying existing, please include tests to confirm the new behavior. (test configuration to be defined)
-   If props were added or prop types were changed, the TypeScript declarations were updated.
-   When submitting a new component, please add it to the Drupal documentation.
-   The branch is not behind its target.

<!-- TODO: review these checks -->

Because we will only merge a Pull Request for which all tests pass. The following items need is true. We will provide assistance if not:

-   The code is linted (run `npm run lib-react-ui-beta:lint`).
-   The project build is working (run `npm run lib-react-ui-beta:build-dev`)
-   The Storybook build is working (run `npm run lib-react-ui-beta:storybook`)
-   The Pull Request title follows the pattern `[Component] Imperative commit message`. (See: [How to Write a Git Commit Message](https://chris.beams.io/posts/git-commit/#imperative) for a great explanation)

##### Styling with Styletron

Most of the components of this library are based on [BaseWeb v.9.10](https://v9-100-0.baseweb.design/) which is styled with Styletron (CSS-in-JSS).

-   When styling your own component please ensure you are following the component [overrides documentation](https://v9-100-0.baseweb.design/guides/understanding-overrides/)
-   If you need an extra styling please follow the [styling documentation with Styletron](https://baseweb.design/guides/styling/).
-   We are extending the based BaseWeb Theme Provider to create a custom Theme, so when adding styles, please add your own variables in this custom Theme following [Theming documentation](https://baseweb.design/guides/styling/#theming).
-   Also ensure you are using the css variables from `css-framework` project.

##### Tests

Unit testing is a work in progress and needs to be defined. When test configuration will be ready all contributors need to run and verify that all tests are passing, also if you are adding some new variant, please ensure to add the necessary tests for it.

#### TSLint

Typechecks the repository. The log of the failed build should list all issues.

#### Caveats

##### Accessibility tree exclusion

<!-- TODO: review accessibility checks -->

Our tests also explicitly document which parts of the queried element are included in
the accessibility (a11y) tree and which are excluded. This check is fairly expensive which
is why it is disabled when tests are run locally by default. The rationale being
that in almost all cases including or excluding elements from a query-set depending
on their a11y-tree membership makes no difference. The queries where this does
make a difference explicitly include this check e.g. `getByRole('button', { hidden: false })` (see [byRole documentation](https://testing-library.com/docs/dom-testing-library/api-queries#byrole) for more information).
To see if your test (`test:browser` or `test:unit`) behaves the same between CI and local environment set the environment variable `CI` to `'true'`.

### Trying the changes on the documentation site

The documentation site is built with [Storybook 6.0], each component have their own stories and contains examples of all the components.
This is a great place to experiment with your changes.

To get started:

```sh
npm run lib-react-ui-beta:storybook
```

You can now access the documentation site [locally](http://localhost:3000).
Changes to the docs will hot reload the site.

Where possible, please add tests for any changes you make.
Tests can be run with `npm run test`.

### Coding style

Please follow the coding style of the project. epo-components uses prettier and eslint, so if possible, enable linting in your editor to get real-time feedback.

-   `npm run lint` runs manually the linting rules.

Finally, when you submit a Pull Request, they are run again by our continuous integration tools, but hopefully, your code is already clean!

<!-- TODO: update documentation when contribute?, link md files to Drupal site?, automatically update documentation? This is an example from Material-UI library, how to update Drupal documentation? -->

#### 1. Edit the page Markdown file.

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
