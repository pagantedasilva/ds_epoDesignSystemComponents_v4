# Contributing to EPO Design System

EPO Design System projects developers could contribute to the EPO Design System library project in different ways:

- To fix bugs founded on the Design System components.
- To add new variants to the existing Design System components.
- To add new components into the Design System library.

### Table of Contents:

- [Semantic Versioning](#semantic-versioning)
- [How to contribute](#how-to-contribute)
- [Branch organization](#branch-organization)
- [Sending a Pull Request](#sending-a-pull-request)
  <!-- - [How to increase the chance of being accepted?](#how-to-increase-the-chance-of-being-accepted-) -->
- [Changeset creation guidelines](#changeset-creation-guidelines)
- [Testing](#testing)
  - [Visual testing the changes on the GitHub Pages (Storybook)](#visual-testing-the-changes-on-the-github-pages-storybook)
  - [Canary version](#canary-version)
- [Other topics](#other-topics)
  - [Styling with Styletron](#styling-with-styletron)
  - [Tests](#tests)
  - [TSLint](#tslint)
  - [Accessibility tree exclusion](#accessibility-tree-exclusion)
  - [Coding style](#coding-style)

## Semantic Versioning

EPO Design System follows semantic versioning.

- When releasing critical bug fixes, we make a patch release by changing the `Z` number (e.g: 15.6.2 to 15.6.3).
- When releasing new features or non-critical fixes, we make a minor release by changing the `Y` number (e.g: 15.6.2 to 15.7.0).
- When releasing breaking changes, we make a major release by changing the `X` number (ex: 15.6.2 to 16.0.0).

Major releases can also contain new features, and any release can include bug fixes.

Minor releases are the most common type of release.

Every significant change is documented in the changelog file.

## How to contribute

- First step of contribution is to open a new issue in Service-now trough this [feedback form](https://epoprod.service-now.com/sp?id=sc_cat_item&sys_id=f9c7729d1bed791036d7759b9b4bcbdc&sysparm_category=0aa607871b4ef0100d09fc0b8b4bcb97). The issues will be reviewed and validated before the start of the contribution implementation.

- When the issue is ready to develop, then you can clone de repository and create a branch from the GitHub issue ensuring you are always working from `develop` branch and following git branch naming convention:

  - branch should contain the part `issue-<GH issue number>` (`issue-123/description`, `fix/issue-123/description`). It's needed for the issue autolink
  - branch can contain `feature` - for new developments, `fix` - for bug fixes or new developments of actual developed components, `hotfix` - for urgent fixes.

- Contributors should submit their changes in a proper branch and with all tests passing (test management need to be defined).

> [!NOTE]
> Why the branch naming convention matters, see the [scheme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/lib-epods-react-components/src/Pages/Documentation/markdown/Pipeline/images/autolinking_issue.png) of the GitHub issue linking to the PR. More details can be found in the [DS CI/CD documentation](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Pipeline/CI_CD.md#create-issue-reference-in-pr-template-issue-referenceyaml).

## Branch organization

<!--  TODO: discuss about how to organize branches, this proposal supposes that release/* branch will do the deploy on GAR -->

<!-- -   `master:` only release and hotfix branches will be merged on master. -->

- `develop:` all contribution Pull Request will be merged in develop branch.
- `hotfix:` only for urgent fixes, it will be created and merged directly in master branch.
- `release/*` we will use this branch to upgrade the library version when have a certain number of contributions Pull Request, then merge it into develop.

## Sending a Pull Request

When in doubt, keep your Pull Requests small. To give a Pull Request the best chance of getting accepted, don't bundle more than one feature or bug fix per Pull Request. It's often best to create two smaller Pull Requests than one big one, also avoid to have more than 10 commits per Pull Request, you can review the [conventional commits documentation](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Contributing/CONVENTIONAL_COMMITS.md) for that. The `Squash and merge` approach is used for merging approved Pull Request when 1 commit from the head branch will be added to the base. It makes changes history ordered and clean.

> Note. The only release maintainer can merge approved Pull Requests.

To ensure code quality and consistency, we use some automated tools that run when you commit or push code:

### What is Husky and why we use it

We use **[Husky](https://typicode.github.io/husky/)** to improve code quality and enforce best practices automatically by running Git hooks during key development actions:

- **Pre-commit hook**  
  Formats and lints code using [Prettier](https://prettier.io/) and [ESLint](https://eslint.org/) before commits are made.  
  This ensures that:

  - code style is consistent across the codebase,
  - simple errors (like unused imports or formatting issues) are fixed automatically.

- **Pre-push hook**  
  Prevents accidental pushes to the `develop` branch and runs tests only on changed files in affected packages.  
  This helps:
  - avoid breaking the main development branch,
  - speed up validation by testing only what's relevant.

Together, these hooks reduce review time and help keep the repository clean and reliable.

Once hooks are in place, you're ready to start contributing. Follow the steps below.

1. Clone the repository.

```sh
git clone https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4
```

2. Install the dependencies:

```sh
npm run install-all
```

3. Create a new topic branch with GitHub issue reference and from `develop` or `release/*` branch (depending on the package. Please contact DS lead for more information):

```sh
git checkout -b issue-123/my-topic-branch
```

4. Make changes, commit and push to the repository:

```sh
git push -u origin HEAD
```

> [!NOTE]
> If husky is not working (e.g. pre-commit hooks are not triggered), try running the following command:
>
> ```sh
> npm run prepare
> ```
>
> OR
>
> ```sh
> npx husky
> ```

<!-- TODO: review tag workflow, maybe should be better to no specify any name or tag and monitor the PR of the library -->

5. Go to [the EPO repository](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4) and make a Pull Request. If the work is still in progress, but the descussion is needed - the Draft Pull Request should be open first.

The core DS team is monitoring for Pull Requests. We will review your Pull Request and either merge it, request changes to it, or close it with an explanation.

<!-- TODO: decide about how manage a releases calendar and custom deploys to Nexus -->

Once the Pull Request merged to `develop` or `release/*` branch a new version of the library will be released following the releases calendar.

**NOTE:** If you cannot wait until next release is published and want to have available your contribution because you need to use it, a canary version can be created, published on GAR and tested on the project.

### How to increase the chance of being accepted?

To ensure your Pull Request will be accepted sooner you can make some checks to have more agility in the process:

Make sure the following is true:

- The branch is created from `develop` or `release/*` branch and contain the GitHub issue in the branch name (`issue-123/description`).
- If a feature is being added:
  - If the result was already achievable with the core library, explain why this feature needs to be added to the core.
  - If this is a common use case, consider adding an example to the documentation.
- When adding new features or modifying existing, please include tests to confirm the new behavior. (test configuration to be defined)
- If props were added or prop types were changed, the TypeScript declarations were updated.
- When submitting a new component, please add it to the documentation on the DS website.
- The branch is not behind its target.

<!-- TODO: review these checks -->

<!-- Because we will only merge a Pull Request for which all tests pass. The following items need is true. We will provide assistance if not:

-   The code is linted (run `npm run lib-react-ui-beta:lint`).
-   The project build is working (run `npm run lib-react-ui-beta:build-dev`)
-   The Storybook build is working (run `npm run lib-react-ui-beta:storybook`)
-   The Pull Request title follows the pattern `[Component] Imperative commit message`. (See: [How to Write a Git Commit Message](https://chris.beams.io/posts/git-commit/#imperative) for a great explanation) -->

## Changeset Creation Guidelines

This section outlines the required steps for managing changesets in our DS monorepo. Changesets are essential for automated versioning and changelog generation. Every pull request that introduces modifications to a published package **must** include a properly configured changeset.

---

### **When to add a Changeset**

A changeset is **required only after** the following steps have been completed:

- The pull request (PR) has been created.
- The code has been reviewed and approved.
- All tests have passed and the PR is ready for merge.

> ⚠️ Do **not** add a changeset during initial development or before the review process.

---

### **How to add a Changeset**

#### 🔹 Action Item 1. Sync your branch

Ensure your working branch is up to date with the latest `develop` or `release/*` branch.

---

#### 🔹 Action Item 2. Submit and review your PR

Create the PR and request a review. Proceed only after approval.

---

#### 🔹 Action Item 3. Run the Changeset CLI

From the root of the design system monorepo, run the following command:

```bash
npm run changeset
```

You will be prompted to:

- **Select the affected package(s)**

<img src="images/package.png" alt="Affected packages" width="550">

> 💡 If your PR affects **multiple packages** with **different release notes**, create a **separate changeset file** for each package.

- **Choose the version bump type**:
  `patch`, `minor`, or `major`.

<img src="images/version.png" alt="Version bump selection" width="700">

- **Write a concise changelog entry**
  This description will appear in the published changelog.

![Changeset summary input](images/summary.png)

> ✅ The Result: **Generated Changeset file**

A new file will be created in the `.changeset/` directory at the root of the monorepo, named with a random (funny) string by default.

---

#### 🔹 Action Item 4. Rename It

Rename the file to match your PR number:

```
.changeset/pr-<PR_NUMBER>.md
```

For multiple changesets in a single PR, use sequential suffixes:

```
.changeset/pr-<PR_NUMBER>-1.md
.changeset/pr-<PR_NUMBER>-2.md
```

#### **_File content includes:_**

- The affected package name,
- semantic version bump determined by developer,
- The changelog description.

![Сhangeset content](images/changeset_content.png)

### How to write a good Changeset entry

Use the following best practices to keep changelogs clear, useful, and user-friendly:

✅ General Guidelines:

1. Be specific: explain what exactly was added, changed, or fixed.

   > ⛔️ Avoid vague summaries like: ButtonGroup: fixed accessibility issues

2. Start with the type of change (optional, or use section grouping): add, fix, update, remove, refactor, etc.

3. Keep it concise: use one line per component/feature unless additional context is needed.

4. Group related changes by component.

5. Avoid internal terms and names: use public API names — not internal variable names or issue codes.

6. Always include a link to the PR: this adds traceability and allows quick drill-down.

#### ✅ **Recommended format:**

1. Basic case:

   > Code:
   >
   > ```
   > **<ComponentName>**: <short description of the change> ([#PR_NUMBER](<link-to-PR>))
   > ```
   >
   > Examples:
   >
   > 1.1. One line description:
   >
   > **ApplicationNumber**: added support for mini, compact, and default component sizes ([#60](https://github.com/org/repo/pull/60))
   >
   > 1.2 Multi-line description:
   >
   > **SidebarSplitItem**:
   >
   > - added new prop `buttonStyles` for styling the Sidebar split buttons ([#38](https://github.com/org/repo/pull/38))
   > - added a new prop `iconSize`, to adjust the icon size of the Sidebar split button. ([#50](https://github.com/org/repo/pull/50))

2. For PRs in v4 referencing legacy (v3) changes.
   > Code:
   >
   > ```
   > **<ComponentName>**: <short description of the change> ([#PR_NUMBER](<link-to-PR>), v3 PR: [#PR_NUMBER](<link-to-v3-PR>))
   > ```
   >
   > Example:
   >
   > **ApplicationNumber**: fixed invalid semantics for phase and language ([#307](https://github.com/org/repo/pull/307), v3 PR: [#77](https://github.com/org/repo/pull/77))

---

#### 🔹 Action Item 5. Commit & Push

After creating the changeset, commit and push it to your branch:

```bash
git add .changeset/pr-<PR_NUMBER>.md
git commit -m "chore: add changeset"
git push
```

CI will automatically validate the changeset using GitHub Actions (`changeset.yaml`).

> ❗️ If no valid changeset is detected, the pipeline will fail.

---

#### 🚫 **Skipping the Changeset (when applicable)**

For PRs that do **not** affect versioned packages — such as documentation updates, internal tooling, or CI/CD workflows — you may skip the changeset validation.

#### How to Skip:

#### 🔹 Action Item 6 (optional). Skip the Changeset

1. Open your PR on GitHub.
2. Click on **“Labels”**.
3. Select the label: `ignore-changeset`.

<img src="images/changeset_ignore_label.png" alt="Сhangeset ignore label" width="150">

> CI will skip the changeset check for this PR.

#### **CI check status examples**

- **Successful Changeset check**

<img src="images/changeset_gha_true.png" alt="Сhangeset gha passed" width="600">

- **Failed Changeset check**

<img src="images/changeset_gha_false.png" alt="Сhangeset gha failed" width="700">

---

### **Summary**

| Step                        | Description                                |
| --------------------------- | ------------------------------------------ |
| ✅ PR created and approved  | after code review and testing              |
| ✅ Run `npm run changeset`  | use interactive CLI                        |
| ✅ File created and renamed | `.changeset/pr-<PR_NUMBER>.md`             |
| ✅ Committed and pushed     | to trigger validation                      |
| ✅ CI passes                | or label with `ignore-changeset` if needed |

---

## Testing

### Visual testing the changes on the GitHub Pages (Storybook)

The documentation site (GitHub Pages) is built with [Storybook 6.0], each component have their own stories and contains examples of all the components.
This is a great place to experiment with your changes.

To get started locally:

- the Neutral storybook:

```sh
npm run lib-react-ui:storybook
```

- the Corporate storybook

```sh
npm run lib-react-ui-corporate:storybook
```

You can now access the documentation site [locally](http://localhost:3000).
Changes to the docs will hot reload the site.

---

#### PR Previews

Every open Pull Request has a built Storybook on the GitHub pages (the link to it is available once the `Deploy PR preview` GitHub action succeeds).

- the Neutral storybook is available via URL:
  `https://pages.git.epo.org/design-system/ds_epoDesignSystemComponents/pr-preview/pr-<PR number>/`

- the Corporate storybook is available via URL:
  `https://pages.git.epo.org/design-system/ds_epoDesignSystemComponents/pr-preview/corporate/pr-<PR number>/`

#### Deploy Corporate Storybook

By default, only the Neutral Storybook is deployed. Add the `corporate` label to also deploy the Corporate Storybook.

1. Open your PR on GitHub.
2. Select **Labels**.
3. Apply the `corporate` label.

| Label       | What gets deployed  |
| ----------- | ------------------- |
| None        | Neutral only        |
| `corporate` | Neutral + Corporate |

> **💡 Tip**: labels take effect on the next push. Add your label first, then push – or push after adding the label.

---

#### 🚫 Skipping the PR Preview Deployment (if applicable)

For PRs that do **not** require PR preview deployment – such as documentation updates, internal tooling or CI/CD workflows – you may skip the preview deployment.

The deployment can be skipped by adding `ignore-preview` label to PR:

1. Open your PR on GitHub.
2. Select **Labels**.
3. Apply the `ignore-preview` label.

| When added             | Effect                                       |
| ---------------------- | -------------------------------------------- |
| **Before PR creation** | No preview is created                        |
| **During development** | Existing preview stays, but won't be updated |

> **💡 Tip**: useful for draft PRs or work-in-progress changes that don't need previews yet.

---

##### Workflow overview

```mermaid
flowchart LR
    PR((PR Event)) --> CLOSED{closed?}

    CLOSED -->|Yes| CLEANUP{{Cleanup}}
    CLOSED -->|No| CHECK{{Check-labels}}

    CHECK --> IGNORE{ignore-preview}

    IGNORE -->|Yes| SKIP((skipped))
    IGNORE -->|No| DEPLOY{{deploy-preview}}

    DEPLOY --> LIB[Build and deploy neutral]
    LIB --> CORP{corporate}
    CORP -->|Yes| LIB_CORP[Build and deploy corporate]
    CORP -->|No| DONE((done))
    LIB_CORP --> DONE
    CLEANUP --> REMOVED((removed))

    style CHECK fill:#5C6BC0,color:#fff
    style DEPLOY fill:#5C6BC0,color:#fff
    style CLEANUP fill:#5C6BC0,color:#fff
    style CLOSED fill:#26A69A,color:#fff
    style IGNORE fill:#FF8A65,color:#fff
    style CORP fill:#FF8A65,color:#fff
```

| Scenario                                  | Result                                                                                  |
| ----------------------------------------- | --------------------------------------------------------------------------------------- |
| PR opened/synced                          | ✅ Build & Deploy preview: `epods-react-components`                                     |
| PR opened/synced + `corporate` label      | ✅ Build & Deploy preview:`epods-react-components` + `epods-react-components-corporate` |
| PR opened/synced + `ignore-preview` label | ⏭️ Skip preview deployment                                                              |
| PR closed                                 | 🧹 Remove all previews                                                                  |

##### Scenario 1: Normal PR (no labels)

```
PR Opened → check-labels → deploy (neutral only) → Preview Live
PR Sync   → check-labels → deploy (neutral only) → Preview Updated
PR Closed → check-labels → cleanup → Previews Removed
```

##### Scenario 2: PR with `corporate` label

```
PR Opened → check-labels → deploy (neautral + corporate) → Both Previews Live
PR Sync   → check-labels → deploy (neautral + corporate) → Both Previews Updated
PR Closed → check-labels → cleanup → Both Previews Removed
```

##### Scenario 3: PR with `ignore-preview` label

```
PR Opened → check-labels → (deploy skipped) → No Preview
PR Sync   → check-labels → (deploy skipped) → No Preview
PR Closed → cleanup → Cleanup runs (removes any existing previews)
```

##### Scenario 4: PR with both `ignore-preview` and `corporate` labels

```
PR Opened → check-labels → (deploy skipped) → No Preview
PR Closed → cleanup → Both Previews Removed (if they existed)
```

---

Where possible, please add tests for any changes you make.
Tests can be run with `npm run test`.

---

### Canary version

This section describes how to **manually** publish a canary version of the DS package using our GitHub Actions pipeline and how to verify its availability on Google Artifact Registry (GAR).

#### When to use

Use a canary version:

- to test requested or experimental changes that are not yet included to the stable DS package version and merged to `develop`;
- to validate a DS package snapshot build with the projects;
- to confirm a bug fix in the project context before final release.

> **IMPORTANT**
>
> NEVER run this workflow from `develop`. Canary version must only be published from feature or test branch.

> Canary releases do not affect stable versions.

---

#### Supported DS packages

- `lib-epods-react-components` (`lib-epods-react-components-v4`)
- `lib-epods-react-components-corporate`
- `lib-epods-ckeditor-component` (`lib-epods-ckeditor-components-v4`)
- `lib-epods-svg-icons`

---

#### Where to run

The workflows are located:

- v3 Canary pipeline: [Canary workflow v3](https://git.epo.org/design-system/ds_epoDesignSystemComponents/actions/workflows/canary.yaml)
- v4 Canary pipeline: [Canary workflow v4](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/actions/workflows/canary.yaml)

---

#### Versioning logic

- Canary versions are suffixed: `X.Y.Z-<preid>-<timestamp>`.  
  Example: `4.2.1-iconfont-2506180758`.

- The `name` field is also modified to include the major version scope, e.g. `-v4-canary` for v4.

---

#### How to publish

1. Open the **GitHub Actions** tab.
1. Find the **Publish canary** workflow.
1. Click **Run workflow** (`workflow_dispatch`).
1. Fill in:
   1. `branch` — choose your working branch
   1. `node_version` — default: `20`
   1. `canary_preid` — e.g. the issue number, PR number, or project
   1. `package` — select the package you want to publish
1. Confirm and trigger the workflow.

---

#### How to verify

1. After the pipeline completes successfully, find the published version name at the end of the final step **Build, test and publish <package> canary** in the **GitHub Actions** log.
   ![Canary version in pipeline](images/canary-version.png)
1. Check Google Artifact Registry for your package (links a relevant for DS v4):

   - [GAR link for lib-epods-react-components](https://console.cloud.google.com/artifacts/npm/p-epo-gar-prj-9a26/europe/npm-standard/@epo%2Fepods-react-components-v4-canary?inv=1&invt=Ab3gQg&project=p-epo-gar-prj-9a26)
   - [GAR link for lib-epods-react-components-corporate](https://console.cloud.google.com/artifacts/npm/p-epo-gar-prj-9a26/europe/npm-standard/@epo%2Fepods-react-components-corporate-v4-canary?inv=1&invt=Ab3gQg&project=p-epo-gar-prj-9a26)
   - [GAR link for lib-epods-ckeditor-component](https://console.cloud.google.com/artifacts/npm/p-epo-gar-prj-9a26/europe/npm-standard/@epo%2Fepods-ckeditor-component-v4-canary?inv=1&invt=Ab3gQg&project=p-epo-gar-prj-9a26)
   - [GAR link for lib-epods-svg-icons](https://console.cloud.google.com/artifacts/npm/p-epo-gar-prj-9a26/europe/npm-standard/@epo%2Fepods-svg-icons-v4-canary?inv=1&invt=Ab3gQg&project=p-epo-gar-prj-9a26)

1. Confirm the version with the exact suffix `<current_version>-<canary_preid>-` exists in the list.

---

#### Add to the registry table and share with the team

1. After publishing, record your canary version in the [Canary Registry Table](https://loop.cloud.microsoft/p/eyJ3Ijp7InUiOiJodHRwczovL2Vwb2Nsb3VkLnNoYXJlcG9pbnQuY29tLz9uYXY9Y3owbE1rWW1aRDFpSVU1WlVrbFNORVpNV1VVeWJYQlRRMU0zTnpGUE4zQkRiR2hEVVhkVlQwSkxjRGhzWDJsUlkzVlhUVWxGWTJsVU4wVTViSFZVTlRsZlFrdDRUVEJqWkRJbVpqMHdNVWxSU3pOTVQxZzNWVFUyTmtNeVZrbExTa0ZMVlZSRFNsTkxSa1JLVTBwWUptTTlKbVpzZFdsa1BURSUzRCIsInIiOmZhbHNlfSwicCI6eyJ1IjoiaHR0cHM6Ly9lcG9jbG91ZC5zaGFyZXBvaW50LmNvbS86Zmw6L3IvY29udGVudHN0b3JhZ2UvQ1NQXzQ3NDg4NDM1LTRiODEtNGQ2MC1hNmE1LTIwOTJlZmJkNGVlZS9Eb2N1bWVudCUyMExpYnJhcnkvTG9vcEFwcERhdGEvVW50aXRsZWQlMjAxLmxvb3A%2FZD13YTJiODE2NWYwNmQyNDRhOGIwYTBhNzQ3OGMwMDg0YzMmY3NmPTEmd2ViPTEmbmF2PWN6MGxNa1pqYjI1MFpXNTBjM1J2Y21GblpTVXlSa05UVUY4ME56UTRPRFF6TlMwMFlqZ3hMVFJrTmpBdFlUWmhOUzB5TURreVpXWmlaRFJsWldVbVpEMWlJVTVaVWtsU05FWk1XVVV5YlhCVFExTTNOekZQTjNCRGJHaERVWGRWVDBKTGNEaHNYMmxSWTNWWFRVbEZZMmxVTjBVNWJIVlVOVGxmUWt0NFRUQmpaREltWmowd01VbFJTek5NVDFNM1F6STBTMFpWVVVkV1FrTk1Ra2xHU0VrMlIwRkNRa2RFSm1NOUpUSkdKbVpzZFdsa1BURW1ZVDFNYjI5d1FYQndKbkE5SlRRd1pteDFhV1I0SlRKR2JHOXZjQzF3WVdkbExXTnZiblJoYVc1bGNpWjRQU1UzUWlVeU1uY2xNaklsTTBFbE1qSlVNRkpVVlVoNGJHTkhPV3BpUnpreFdrTTFlbUZIUm5sYVdFSjJZVmMxTUV4dFRuWmlXSGhwU1ZVMVdsVnJiRk5PUlZwTlYxVlZlV0pZUWxSUk1VMHpUbnBHVUU0elFrUmlSMmhFVlZoa1ZsUXdTa3hqUkdoeldESnNVbGt6VmxoVVZXeEdXVEpzVlU0d1ZUVmlTRlpWVGxSc1psRnJkRFJVVkVKcVdrUktPRTFFUmtwVlZYTjZWRVU1V1U0eFZURk9hbHBFVFd4YVNsTXdjRUpUTVZaVlVUQndWRk13V2tWVGJFNUxWMEVsTTBRbE0wUWxNaklsTWtNbE1qSnBKVEl5SlROQkpUSXlZVGd4TTJWaFpqY3RNakF6TmkwME5UTTBMV0ZoT1RVdE5qSTVPR00yWmpobE9UUTFKVEl5SlRkRSIsInIiOmZhbHNlfSwiaSI6eyJpIjoiYTgxM2VhZjctMjAzNi00NTM0LWFhOTUtNjI5OGM2ZjhlOTQ1In19).

1. After verifying the version accessibility, share the canary version with the target project team in the relevant GitHub issue.  
   The team can install the specific version directly in their `package.json`.

_Example for the `lib-epods-react-components` canary version_:

```shell
npm install @epo/epods-react-components@npm:@epo/epods-react-components-v4-canary@4.2.0-icon-v3-2507221735
```

---

## Other topics

### Styling with Styletron

Most of the components of this library are based on [BaseWeb v.13.0](https://baseweb.design/) which is styled with Styletron (CSS-in-JSS).

- When styling your own component please ensure you are following the component [overrides documentation](https://baseweb.design/guides/understanding-overrides/)
- If you need an extra styling please follow the [styling documentation with Styletron](https://baseweb.design/guides/styling/).
- Also ensure you are using the css variables from `CssFramework`.

#### Tests

Unit testing is a work in progress and needs to be defined. When test configuration will be ready all contributors need to run and verify that all tests are passing, also if you are adding some new variant, please ensure to add the necessary tests for it.

#### TSLint

Typechecks the repository. The log of the failed build should list all issues.

<!-- #### Caveats -->

### Accessibility tree exclusion

<!-- TODO: review accessibility checks -->

Our tests also explicitly document which parts of the queried element are included in
the accessibility (a11y) tree and which are excluded. This check is fairly expensive which
is why it is disabled when tests are run locally by default. The rationale being
that in almost all cases including or excluding elements from a query-set depending
on their a11y-tree membership makes no difference. The queries where this does
make a difference explicitly include this check e.g. `getByRole('button', { hidden: false })` (see [byRole documentation](https://testing-library.com/docs/dom-testing-library/api-queries#byrole) for more information).
To see if your test (`test:browser` or `test:unit`) behaves the same between CI and local environment set the environment variable `CI` to `'true'`.

### Coding style

Please follow the coding style of the project. epo-components uses prettier and eslint, so if possible, enable linting in your editor to get real-time feedback.

- `npm run lint` runs manually the linting rules.

Finally, when you submit a Pull Request, they are run again by our continuous integration tools, but hopefully, your code is already clean!

<!-- TODO: update documentation when contribute?, link md files to Drupal site?, automatically update documentation? This is an example from Material-UI library, how to update Drupal documentation? -->

<!-- #### 1. Edit the page Markdown file.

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
``` -->
