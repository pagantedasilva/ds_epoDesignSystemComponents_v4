# Continuous integration (CI) and deployment (CD)

This document provides a comprehensive guide to the GitHub Actions workflows used for continuous integration (CI) and deployment (CD) within our development ecosystem. It also covers other topics related to CI/CD such as branch protection (`rulesets`), security (`dependabot`, `codeQL`) and PR templating.

## Github Actions

The DS uses a variety of actions. Firstly, we have actions that perform various sanity checks before committing code to the production branch. We also have specific actions for deploying pull requests (PRs) to GitHub pages, so that reviewers and testers can easily see the new code in action. Finally, we have specific actions for deploying a new package to EPO's GAR, and for deploying the production branch to GitHub pages.

> [!NOTE]
> All actions files are contained within `.github` folder.

### Deployment pipeline

This action leverages the [reusable workflows](https://git.epo.org/platform/workflow-collection/tree/master) provided by **_platform_** organisation. Using the parameters contained in `project.yaml` we indicate the workflow what is our project's `build` command and what we want to use for `staticAnalysis`.

<!-- TODO clean up npm run install-all-ci -->

This workflow is executed for every PR and for any push. This action will execute the build and test the whole monorepository `npm run install-all-ci && npm run build-prod && npm run test` on the build step. Also, it will execute the `staticAnalysis` step in `develep` (production branch). The static analysis includes the scan of the DS by Axe linter & sonarqube and post the findings in sonarqube's platform.

To see more specifics and the details of the workflow, such as the [workflow steps](https://git.epo.org/platform/workflow-collection/blob/master/docs/generic-workflow.md#workflow-steps), please refer to the official documentation.

### Deploy PR preview

This action will create folder inside `pr-preview` on the `gh-pages` branch with the name `pr-<PR_NUMBER>`, this folder will include the files for the static side provided by building storybook. This will publish the storybook with the changes of the specific PR. You will get a comment in the PR once the action finishes successfully and the storybook is deployed to GitHub pages. The comment will contain the link to the deployment that follows the pattern `<BASE_GH_PAGES_URL>/pr-preview/pr-<PR_NUMBER>`.

> [!NOTE]
> This action builds a storybook for the branch that contains changes in the following files, allocated in the folders:

- lib-epods-react-components-corporate
- lib-epods-react-components
- lib-epods-ckeditor-component
- lib-epods-svg-icons
- lib-epods-product-patterns
  >

| ![pr preview GitHub actions](images/pr-preview.png) |
| :-------------------------------------------------: |
|        _Comment from the PR preview action_         |

### Check changeset for PR

This GitHub Action automates the validation of changeset (file with changes description and suggested semver bump in the specific pull request (PR)) in a monorepository. It ensures that each PR targeting the `develop` or `release/*` branches includes an appropriate Changeset file before merging. The workflow is triggered when a PR is opened, updated, or labeled/unlabeled.

**Workflow triggers**
The action runs when a PR undergoes the following changes:

- Opened: A new PR is created.
- Synchronized: The PR receives new commits.
- Labeled or Unlabeled: Changes to labels can affect whether a Changeset is required.

**Concurrency control**
The workflow prevents duplicate runs by using a concurrency group (`changeset-${{ github.ref }}`), canceling any in-progress runs for the same PR.

> [!NOTE] Job skips execution if the PR has the label `ignore-changeset` or has the head branches `release/*` or `changeset*` (service ones).

### Create changeset release

This GitHub Action workflow is designed to automate the creation of release pull request using the changesets tool in a monorepo environment. It leverages `changesets/action@v1` to detect updated packages and initiate the process of version bumping and changelog generation, ultimately preparing the codebase for publishing.

**Workflow triggers**
This workflow is manually triggered manually via the GitHub UI (workflow_dispatch).

Concurrency Control
Ensures only one instance of this workflow runs per Git ref (`develop` or `release/*`). If a new run starts, any currently running job for the same branch is canceled. This prevents concurrent version bump conflicts.

> [!NOTE] Job skips execution if the PR has the head branch **IS NOT** `release/*` or `changeset*` (service ones).

**Output**
A new PR titled `Version Packages` (by default) will be created with:

- all affected packages and their new versions
- updated changelogs
- any dependency bumping due to internal usage

After merging that PR, the packages are ready to be published (either manually or via `publish.yaml` workflow).

The version bumping follows changesets rules:

- It respects the type of change (patch, minor, major)
- It respects dependencies between packages (bumped if needed).

### Publish package

<!-- TODO remove lerna from docs -->

This action is used to publish the NPM packages to EPO's GAR. This action is triggered manually and it requires to check what packages will be bundled and published, the node version can also be specified and by default it uses `v20.X`.
This action, will bump up the version of any packages checked on the `workflow_dispatch` input. Will make sure that everything builds and test are passing. Finally, it will publish any package version that's not already present in GAR `npm run install-all-ci && npm run build-prod && npm run test && npm run lerna-publish`.

> [!NOTE]
> This action uses a GitHub APP that is allowed to bypass the protection `rulesets` since it needs to modify the `package.json` and push those changes to the production branch.

### Publish canary package

This workflow publishes a **canary version** of a Design System package to EPO's **Google Artifact Registry (GAR)**.
It's intended to test a package version built from a branch that is **not yet merged** into the default (`develop`) branch. It allows validating unstable or experimental changes in isolation.

File location: `.github/workflows/publish-canary.yml`

> [!NOTE]
>
> - Only for non-default branches: this workflow must **NOT** be run from the default branch (`develop`). Canary releases > are intended for feature or test branches only.
> - Manual execution: this action must be triggered manually > via `workflow_dispatch`.
> - Supported packages:
>   - `lib-epods-react-components`
>   - `lib-epods-react-components-corporate`
>   - `lib-epods-ckeditor-component`
>   - `lib-epods-svg-icons`
> - Pre-release tagging: packages are published with a version > suffix like `X.Y.Z-canary.<preid>-<timestamp>` (e.g. 4.2.> 1-canary-pwb-2506180758) and tagged as `pwb-250618075` or > `canary` on the GAR.
> - Versioning logic: if current version is `3.4.0` and the `canary_preid` is `pwb`, the new version becomes: `3.4.0-pwb-`
> - Build safety: packages are only published if all build > steps pass.
> - Scoped to individual packages: the action only publishes > one package per run, selected via input.

#### Inputs

The workflow accepts the following inputs:

| Input          | Default                        | Description                                                              |
| -------------- | ------------------------------ | ------------------------------------------------------------------------ |
| `node_version` | `'20'`                         | Node.js version to use                                                   |
| `canary_preid` | `canary`                       | Custom pre-release ID (e.g., `<PR number>`, `pwb`, `dfr`, `myepo`, etc.) |
| `package`      | `'lib-epods-react-components'` | Package to publish as canary version                                     |

#### Workflow overview

1. Ensures current branch is not `develop`.
2. Generates timestamped snapshot ID (format: `canary-YYMMDDHHMM`).
3. Determines target package directory based on the selected input.
4. Modifies:

   - the `name` field of the package to append `-v<major>-canary` (for v4 it's `-v4-canary`);
   - the `version` to include snapshot ID, e.g. `3.4.0-canary-2506180758`.

### Deploy react-components/react-components-corporate Storybook to GCS

This action, similar to [Deploy static content to Pages](#deploy-static-content-to-pages), commits the static build provided by Storybook to Google Cloud Storage.

> [!NOTE]
> This action can be triggered from the default `develop` branch to keep the deployed version of the Storybook’s static files up-to-date.

This action enables you to:

1. Choose the package, which Storybook is about to deploy to the GCS: `lib-epods-react-components` or `lib-epods-react-components-corporate`.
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

Available on [https://designsystem.epo.org/](https://designsystem.epo.org/) and [https://designsystem.internal.epo.org/](https://designsystem.internal.epo.org/).

|                Package                 | Version |                                                             URL                                                             |
| :------------------------------------: | :------ | :-------------------------------------------------------------------------------------------------------------------------: |
|      `lib-epods-react-components`      | <x.y.z> |                              `https://designsystem.internal.epo.org/storybook/neutral/<x.y>/`                               |
| `lib-epods-react-components-corporate` | <x.y.z> |                             `https://designsystem.internal.epo.org/storybook/corporate/<x.y>/`                              |
|                                        |         |                           The latest package version Storybook (only major version is specified)                            |
|      `lib-epods-react-components`      | <x.y.z> |  `https://designsystem.epo.org/storybook/neutral/<x>/` <br/>`https://designsystem.internal.epo.org/storybook/neutral/<x>/`  |
| `lib-epods-react-components-corporate` | <x.y.z> | `https://designsystem.epo.org/storybook/corporate/<x>/`<br>`https://designsystem.internal.epo.org/storybook/corporate/<x>/` |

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

EPO leverages GitHub's native tools to do an automatic security check to the code, using `codeQL`, and to the dependecies, using `dependabot`.

### CodeQL

All EPO repositories _MUST_ have `codeQL` enabled. For most repositories the default configuration should be good enough.

| ![alt text](images/codeql-default-config.png) |
| :-------------------------------------------: |
|           _DS codeQL configuration_           |

### Dependabot

Dependabot is not only configured to flag potential security vulnerabilities coming from the project's dependencies, it will also do automatic PRs to update GitHub actions and project dependencies. For it to be able to do so, some extra configuration is in place in `dependabot.yml` inside `.github` folder.
The `package-ecosystem: "github-actions"` is, as the name says, for dependabot to update GitHub action dependencies. The rest of the configuration, is for it to be able to access GAR, for extra information, refer to [platform's documentation](https://git.epo.org/platform/tf-artifact-registry/blob/master/docs/common.md#Dependabot-and-Google-Artifact-Registry).

## Branch protection

For branch protection, we are using `rulesets` instead of the classic branch protection, since it allows our GitHub APP to bypass all rules, that is not possible with branch protection. We have setup the basic protections for `develop` our production branch.

1. The code must go through a PR to be able to merge into `develop`.
2. The PR needs, at least, one approval to be merge, and all the conversations to be resolved.
3. The PR will need certain status checks to pass (Pipeline, PR preview and CodeQL).

Administrators and the `release-package` APP are able to bypass this restrictions.

## Help channels

To ask for help regarding CI/CD and DevOps in general we have the following channels.

- [Plaform's repository](https://git.epo.org/platform) (Mainly for issues & create support tickets)
- [devops-community](https://epodev.slack.com/archives/C017R1LAZT7) slack channel (For general questions & help)
- [gcp-ops](https://epodev.slack.com/archives/C037VT6982D) slack channel (For GAR / google cloud related questions and issues)
