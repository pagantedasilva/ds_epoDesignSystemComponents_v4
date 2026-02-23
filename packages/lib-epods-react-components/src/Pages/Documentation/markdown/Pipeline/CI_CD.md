# Continuous integration (CI) and deployment (CD)

This document provides a comprehensive guide to the GitHub Actions workflows used for continuous integration (CI) and deployment (CD) within our development ecosystem. It also covers other topics related to CI/CD such as branch protection (`rulesets`), security (`dependabot`, `codeQL`) and PR templating.

## Github Actions

The DS uses a variety of actions. Firstly, we have actions that perform various sanity checks before committing code to the production branch. We also have specific actions for deploying pull requests (PRs) to GitHub pages, so that reviewers and testers can easily see the new code in action. Finally, we have specific actions for deploying a new package to EPO's GAR and for deploying the production branch to GitHub pages.

> **NOTE**
> All actions files are contained within `.github` folder.

### Deployment pipeline

This action leverages the [reusable workflows](https://git.epo.org/platform/workflow-collection/tree/master) provided by **_platform_** organisation. Using the parameters contained in `project.yaml`, we indicate the workflow what is our project's `build` command and what we want to use for `staticAnalysis`.

This workflow is executed for every PR and for any push. This action will execute the build and test the whole monorepository `npm install -g pnpm && pnpm install && pnpm run build-prod && pnpm run test-all` on the build step. Also, it will execute the `staticAnalysis` step in `develop` (production branch). The static analysis includes the scan of the DS by axe Linter and SonarQube and post the findings in SonarQube's platform.

To see more specifics and the details of the workflow, such as the [workflow steps](https://git.epo.org/platform/workflow-collection/blob/master/docs/generic-workflow.md#workflow-steps), please refer to the official documentation.

### Deploy PR preview

This workflow will create a folder inside `pr-preview` on the `gh-pages` branch with the name `pr-<PR_NUMBER>`. This folder will include the files for the static side provided by building Storybook. This will publish Storybook with the changes of the specific PR. You will get a comment in the PR once the action finishes successfully and Storybook is deployed to GitHub pages. The comment will contain the link to the deployment that follows the pattern `<BASE_GH_PAGES_URL>/pr-preview/pr-<PR_NUMBER>`.
The deployment is skipped when the `ignore-preview` label is present on the PR.

The file is located in `.github/workflows/pr-preview.yml`.

> **NOTE**
> This action builds Storybook for the branch that contains changes in the following files, allocated in the folders:
>
> - lib-epods-react-components-corporate
> - lib-epods-react-components
> - lib-epods-ckeditor-component
> - lib-epods-svg-icons
> - lib-epods-product-patterns

| ![pr preview GitHub actions](images/pr-preview.png) |
| :-------------------------------------------------: |
|        _Comment from the PR preview action_         |

#### Workflow triggers

**PR Actions**: `opened`, `reopened`, `synchronize`

> **Note**: the workflow does **not** trigger on the `labeled` event. Labels are evaluated when any of the above actions occur.

> **Note** Can be triggered manually from Actions > Deploy Preview > Run workflow.

#### Job conditions

| Job              | Condition                  | Description                                        |
| ---------------- | -------------------------- | -------------------------------------------------- |
| `check-labels`   | -                          | Checks for `ignore-preview` and `corporate` labels |
| `deploy-preview` | `ignore_preview != 'true'` | Builds and deploys Storybook previews              |

#### PR Preview Cleanup

Stale PR previews on `gh-pages` are cleaned up weekly by the
**PR Preview Cleanup** workflow (`.github/workflows/preview-cleanup.yaml`).

Runs every Sunday at 1:00 AM UTC. Checks out `gh-pages`, scans `pr-preview/` and
`pr-preview/corporate/` for preview directories, verifies each PR's state via the
GitHub API, and removes directories for closed/merged PRs in a single commit.

Shares the `gh-pages-maintenance` concurrency group with the sanitize workflow.
Can also be triggered manually from Actions > PR Preview Cleanup > Run workflow.

### Check changeset for PR

This GitHub Action automates the validation of changeset (file with changes description and suggested server bump in the specific pull request (PR)) in a monorepository. It ensures that each PR targeting the `develop` or `release/*` branches includes an appropriate changeset file before merging. The workflow is triggered when a PR is opened, updated or labeled/unlabeled.

#### Workflow triggers

The action runs when a PR undergoes the following changes:

- Opened: a new PR is created
- Synchronized: the PR receives new commits
- Labeled or Unlabeled: changes to labels can affect whether changeset is required

#### Concurrency control

The workflow prevents duplicate runs by using a concurrency group (`changeset-${{ github.ref }}`), canceling any in-progress runs for the same PR.

> **NOTE**
> Job skips execution if the PR has the label `ignore-changeset` or has the head branches `release/*` or `changeset*` (service ones).

### Create changeset release

This GitHub Action [workflow](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/actions/workflows/changeset-release.yaml) is designed to automate the creation of release pull request using the changesets tool in a monorepo environment. It leverages `changesets/action@v1` to detect updated packages and initiate the process of version bumping and changelog generation, ultimately preparing the codebase for publishing.

The file is located in `.github/workflows/changeset-release.yml`.

#### Workflow triggers

This workflow is manually triggered manually via the GitHub UI (workflow_dispatch).

#### Concurrency control

Ensures only one instance of this workflow runs per Git ref (`develop` or `release/*`). If a new run starts, any currently running job for the same branch is canceled. This prevents concurrent version bump conflicts.

> **NOTE**
> Job skips execution if the PR has the head branch **IS NOT** `release/*` or `changeset*` (service ones).

#### Output

A new PR titled `Version Packages` (by default) will be created with:

- all affected packages and their new versions
- updated changelogs
- any dependency bumping due to internal usage

After merging that PR, the packages are ready to be published (either manually or via `publish.yaml` workflow).

The version bumping follows changesets rules:

- It respects the type of change (patch, minor, major).
- It respects dependencies between packages (bumped if needed).

### Publish package

This [workflow](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/actions/workflows/publish.yaml) publishes stable versions of DS packages to EPO's **Google Artifact Registry (GAR)**. It's designed for publishing production-ready packages that have already been version-bumped and are ready for release.

The file is located in `.github/workflows/publish.yml`.

> **NOTE**
>
> - Manual execution: this action must be triggered manually via `workflow_dispatch`.
> - Supported packages:
>   - `epods-react-components`
>   - `epods-react-components-corporate`
>   - `epods-ckeditor-build`
>   - `epods-ckeditor-component`
>   - `epods-product-patterns`
>   - `epods-svg-icons`
> - No version bumping: this workflow only publishes packages without modifying their versions.
> - GitHub App authentication: uses a GitHub APP that is allowed to bypass protection `rulesets` for package publishing.
> - Build safety: packages are only published if all build steps pass.
> - Scoped to individual packages: the action only publishes one package per run, selected via input.

#### Inputs

The workflow accepts the following inputs:

| Input          | Default                    | Description                         |
| -------------- | -------------------------- | ----------------------------------- |
| `node_version` | `'20'`                     | Node.js version to use              |
| `package`      | `'epods-react-components'` | Package to publish for release      |
| `suffix`       | `'4'`                      | Package name suffix (major version) |

#### Workflow overview

1. Sets up node.js environment with pnpm and checks out code with GitHub App token.
2. Checks out private EPO actions library for additional tooling.
3. Transforms workspace dependencies to npm package references with version suffixes.
4. Installs dependencies using pnpm.
5. Updates target package.json with new name: `@epo/<package>-v<suffix>`.
6. Builds the package (includes special handling for `ckeditor-component`).
7. Publishes to GAR without git checks, using the package's current version.

### Publish canary package

This [workflow](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/actions/workflows/canary.yaml) publishes a **canary version** of a DS package to EPO's **Google Artifact Registry (GAR)**.
It's intended to test a package version built from a branch that is **not yet merged** into the default (`develop`) branch. It allows validating unstable or experimental changes in isolation.

The file is located in `.github/workflows/canary.yml`.

> **NOTE**
>
> - Only for non-default branches: this workflow must **NOT** be run from the default branch (`develop`). Canary releases are intended for feature or test branches only.
> - Manual execution: this action must be triggered manually via `workflow_dispatch`.
> - Supported packages:
>   - `lib-epods-react-components`
>   - `lib-epods-react-components-corporate`
>   - `lib-epods-ckeditor-component`
>   - `lib-epods-svg-icons`
> - Pre-release tagging: packages are published with a version suffix like `X.Y.Z-<preid>-<timestamp>` (e.g. `3.4.0-canary-2506180758`) and tagged as `<preid>-<timestamp>` on the GAR.
> - Versioning logic: if current version is `3.4.0` and the `canary_preid` is PR number: `123`, the new version becomes: `3.4.0-123-2506180758`.
> - Build safety: packages are only published if all build steps pass.
> - Scoped to individual packages: the action only publishes one package per run, selected via input.

#### Inputs

The workflow accepts the following inputs:

| Input          | Default                     | Description                                                               |
| -------------- | --------------------------- | ------------------------------------------------------------------------- |
| `node_version` | `'20'`                      | Node.js version to use                                                    |
| `canary_preid` | `''` (defaults to `canary`) | Pre-release canary identifier (e.g. `<PR number>`, `pwb`, `dfr`, `myepo`) |
| `package`      | `'epods-react-components'`  | Package to publish as canary version                                      |
| `suffix`       | `'4'`                       | Package name suffix (major version)                                       |

#### Workflow overview

1. Ensures current branch is not `develop`.
2. Sets up Node.js environment with pnpm and installs dependencies.
3. Transforms workspace dependencies to npm package references with version suffixes.
4. Generates timestamped snapshot ID (format: `<preid>-YYMMDDHHMM`).
5. Updates target package.json with:
   - new name: `@epo/<package>-v<suffix>-canary`
   - new version: `<current_version>-<preid>-<timestamp>`
6. Builds the package (includes special handling for `ckeditor-component`).
7. Publishes to GAR with the snapshot ID as tag.

### Deploy react-components/react-components-corporate Storybook to GCS

This action, similar to [Deploy static content to Pages](#deploy-static-content-to-pages), commits the static build provided by Storybook to Google Cloud Storage.

> **NOTE**
> This action can be triggered from the default `develop` or teh `release/*` branch to keep the deployed version of the Storybook’s static files up-to-date after a new release is published.

This action enables you to:

1. Choose the package that Storybook will deploy to the GCS: `lib-epods-react-components` or `lib-epods-react-components-corporate`.
1. Select if the deployment is for production or not.
   - The deployed production Storybooks are available in the `p-epo-doctools-eu-gcs-designsystem` GCS bucket.
   - The deployed non-production Storybook are available in the `np-epo-doctools-euwe3-gcs-designsystem` GCS bucket.
1. Choose the node version.

#### Stage public URLs

|                Package                 | Version |                                  URL                                   |
| :------------------------------------: | :------ | :--------------------------------------------------------------------: |
|      `lib-epods-react-components`      | <x.y.z> |  `https://designsystem.apps-staging.epo.org/storybook/neutral/<x.y>/`  |
| `lib-epods-react-components-corporate` | <x.y.z> | `https://designsystem.apps-staging.epo.org/storybook/corporate/<x.y>/` |

#### Production public URLs

Available on [https://designsystem.apps.epo.org/](https://designsystem.apps.epo.org/) and [https://designsystem.internal.epo.org/](https://designsystem.internal.epo.org/).

|                Package                 | Version |                                                                  URL                                                                   |
| :------------------------------------: | :------ | :------------------------------------------------------------------------------------------------------------------------------------: |
|      `lib-epods-react-components`      | <x.y.z> |   `https://designsystem.apps.epo.org/storybook/neutral/<x.y>/` <br/>`https://designsystem.internal.epo.org/storybook/neutral/<x.y>/`   |
| `lib-epods-react-components-corporate` | <x.y.z> | `https://designsystem.apps.epo.org/storybook/corporate/<x.y>/` <br/>`https://designsystem.internal.epo.org/storybook/corporate/<x.y>/` |
|                                        |         |                                 The latest package version Storybook (only major version is specified)                                 |
|      `lib-epods-react-components`      | <x.y.z> |     `https://designsystem.apps.epo.org/storybook/neutral/<x>/` <br/>`https://designsystem.internal.epo.org/storybook/neutral/<x>/`     |
| `lib-epods-react-components-corporate` | <x.y.z> |    `https://designsystem.apps.epo.org/storybook/corporate/<x>/`<br>`https://designsystem.internal.epo.org/storybook/corporate/<x>/`    |

---

### Create issue reference in PR template (issue-reference.yaml)

**Purpose**: automatically link a GitHub issue to a pull request based on the branch name convention. It runs on every `pull_request` event of type `opened` or `synchronize`.

#### How it works

1. **Extract issue number**

   1. The workflow reads the branch name (e.g. `issue-2499/some-feature`).
   1. The workflow extracts the `issue-XXX` or `issue_XXX` pattern and saves `XXX` as the issue number.

2. **Update PR body**
   1. The workflow fetches the current PR description.
   1. It searches for the placeholder comment `<!-- ISSUE_LINK -->`.
   1. If the comment was found, the workflow replaces it with a proper clickable link:  
      `[#2499](https://git.epo.org/ORG/DS-management/issues/2499)`

<img src="images/autolinking_issue.png" alt="Scheme of GitHub issue linking to the PR" width="550">

## Security

EPO leverages GitHub's native tools to do an automatic security check to the code using `codeQL`, and to the dependencies using `dependabot`.

### CodeQL

All EPO repositories _MUST_ have `codeQL` enabled. For most repositories the default configuration should be good enough.

| ![alt text](images/codeql-default-config.png) |
| :-------------------------------------------: |
|           _DS codeQL configuration_           |

### Dependabot

Dependabot is not only configured to flag potential security vulnerabilities coming from the project's dependencies, it will also do automatic PRs to update GitHub actions and project dependencies. For it to be able to do so, some extra configuration is in place in `dependabot.yml` inside `.github` folder.
The `package-ecosystem: "github-actions"` is, as the name says, for dependabot to update GitHub action dependencies. The rest of the configuration is for it to be able to access GAR. For extra information, refer to [platform's documentation](https://git.epo.org/platform/tf-artifact-registry/blob/master/docs/common.md#Dependabot-and-Google-Artifact-Registry).

## Branch protection

For branch protection, we are using `rulesets` instead of the classic branch protection, since it allows our GitHub APP to bypass all rules, that is not possible with branch protection. We have set up the basic protections for `develop` our production branch.

1. The code must go through a PR to be able to merge into `develop`.
2. The PR needs, at least, one approval to be merge, and all the conversations to be resolved.
3. The PR will need certain status checks to pass (Pipeline, PR preview and CodeQL).

Administrators and the `release-package` APP are able to bypass this restrictions.

## Help channels

To ask for help regarding CI/CD and DevOps in general, we have the following channels:

- [Platform's repository](https://git.epo.org/platform): mainly for issues and create support tickets
- [devops-community](https://epodev.slack.com/archives/C017R1LAZT7): Slack channel for general questions and help
- [gcp-ops](https://epodev.slack.com/archives/C037VT6982D): Slack channel for GAR / Google Cloud related questions and issues
