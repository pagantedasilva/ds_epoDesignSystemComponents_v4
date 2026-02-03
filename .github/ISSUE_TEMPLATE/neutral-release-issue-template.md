---
name: Neutral Release issue template
about: The issue to track the release process of the @epo/epods-react-components v4
title: 'Release: epods-react-components v4.[Y.Z]'
labels: neutral release
assignees: ayakymova-external, mfedchuck-external, nmirchev-external
---

# Release: epods-react-components v4.[Y.Z] <!-- Release: epods-product-patterns v4.[Y.Z], Release: epods-ckeditor v4.[Y.Z]  -->

**Type**: <!-- Minor | Patch  -->
**Release branch**: `release/epods-react-components-4.[Y.Z]` <!-- `release/epods-product-patterns-4.[Y.Z]`, `release/epods-ckeditor-4.[Y.Z]`  -->
**Date**: [DD-MM-YYYY]  
**PRs**:

---

## Checklist

| Phase            | #   | Task                                                                                           | Owner  | Ref                                                                                    | Status |
| ---------------- | --- | ---------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------- | ------ |
| **Pre-release**  | 1   | Tested and approved All PRs, changesets include PR link, mentioned correct packages and semver | TL     | [loop][loop]                                                                           | ⬜     |
|                  | 2   | Created a Release branch from `develop`                                                        | RM     | [branches](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/branches) | ⬜     |
|                  | 3   | Redirected all PRs to use the Release branch as the base and merged them[^1]                   | RM     |                                                                                        | ⬜     |
|                  | 4   | Passed GH Action build in the Release branch                                                   | QA     | [action][pipeline-action]                                                              | ⬜     |
|                  | 5   | Created Canary from the Release branch and smoke-tested in the testing app                     | QA     | [action][canary-action], [docs][canary-docs], [testing-app][testing-app]               | ⬜     |
|                  | 6   | Approved readiness checklist                                                                   | RM, QA |                                                                                        | ⬜     |
| **Publish**      | 7   | Executed GH Action **Create Changeset Release**                                                | RM     | [action][changeset-action], [docs][changeset-release]                                  | ⬜     |
|                  | 8   | Updated changelog per standard                                                                 | TW     |                                                                                        | ⬜     |
|                  | 9   | Approved and merged **Version Packages** PR to the Release branch                              | TL     |                                                                                        | ⬜     |
|                  | 10  | Executed GH Action **Publish Package**                                                         | RM     | [action][publish-action], [docs][publish-docs]                                         | ⬜     |
|                  | 11  | Verified artifact in GAR                                                                       | RM     | [GAR][gar-link]                                                                        | ⬜     |
|                  | 12  | Created Git tag `@epo/epods-react-components@4.[Y.Z]`                                          | RM     | [tag list][tags]                                                                       | ⬜     |
|                  | 13  | Merged the Release branch to `develop`                                                         | RM     |                                                                                        | ⬜     |
| **Post-release** | 14  | Deployed Storybook **twice** (major and minor) to staging                                      | RM     | [action][sb-action], [docs][sb-docs]                                                   | ⬜     |
|                  | 15  | Validated visual integrity on staging (Storybook and website)                                  | QA     | [website][website-staging], [storybook][sb-staging]                                    | ⬜     |
|                  | 16  | Deployed Storybook **twice** (major and minor) to production                                   | RM     | [action][sb-action]                                                                    | ⬜     |
|                  | 17  | Validated visual integrity on production (Storybook and website)                               | QA     | [website][website-prod], [website-internal][website-prod-legacy], [storybook][sb-prod] | ⬜     |
|                  | 18  | Published release notes, updated related pages                                                 | TW     | [website][website-prod], other channels                                                | ⬜     |

**Status Legend**: ⬜ Not Started | 🟡 In Progress | ✅ Complete | ❌ Blocked

> **RM** = Release Manager | **QA** = QA | **TW** = Technical Writer | **TL** = Tech Lead

[^1]: In case of merge conflicts, contact the PR authors to resolve them. **Important**: request review from TL before merging the branch with resolved conflicts.

---

## Links

- Release PR: [link]
- Version Packages PR: [link]
- Storybook with minor version (for regression testing) on staging: [link]() <!-- (https://designsystem.apps-staging.epo.org/storybook/neutral/4.<Y>/) -->
- Storybook with minor version on production: [link]() <!-- https://designsystem.apps.epo.org/storybook/neutral/4.<Y>/ -->

<!-- Reference links (update these once) -->

[loop]: https://epocloud.sharepoint.com/:fl:/g/contentstorage/CSP_47488435-4b81-4d60-a6a5-2092efbd4eee/IQD6izq8UsnwR7P038hNhNSVAfs6LDXLJiy_Y7DOmfrrafQ?e=BK5Ovd&nav=cz0lMkZjb250ZW50c3RvcmFnZSUyRkNTUF80NzQ4ODQzNS00YjgxLTRkNjAtYTZhNS0yMDkyZWZiZDRlZWUmZD1iJTIxTllSSVI0RkxZRTJtcFNDUzc3MU83cENsaENRd1VPQktwOGxfaVFjdVdNSUVjaVQ3RTlsdVQ1OV9CS3hNMGNkMiZmPTAxSVFLM0xPWDJSTTVMWVVXSjZCRDNINUc3WkJHWUpWRVYmYz0lMkYlM0ZtaW5pZmllZCUzRDJlMDcxOWNkLTAzZmUtNDZiMC1hZWNiLTU4ZDBlNTM3ZTlhNSUyNnNlcSUzRDE1MDg3JmE9TG9vcEFwcCZ4PSU3QiUyMnclMjIlM0ElMjJUMFJUVUh4bGNHOWpiRzkxWkM1emFHRnlaWEJ2YVc1MExtTnZiWHhpSVU1WlVrbFNORVpNV1VVeWJYQlRRMU0zTnpGUE4zQkRiR2hEVVhkVlQwSkxjRGhzWDJsUlkzVlhUVWxGWTJsVU4wVTViSFZVTlRsZlFrdDRUVEJqWkRKOE1ERkpVVXN6VEU5WU4xVTFOalpETWxaSlMwcEJTMVZVUTBwVFMwWkVTbE5LV0ElM0QlM0QlMjIlMkMlMjJpJTIyJTNBJTIyYmZlYzc2Y2UtMDMzZS00ZWM4LWE2YjYtYTM2ZGY2NDIwNDI5JTIyJTdE
[pipeline-action]: https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/actions/workflows/pipeline.yaml
[testing-app]: https://git.epo.org/design-system/ds-testing-app
[canary-action]: https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/actions/workflows/canary.yaml
[canary-docs]: https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Contributing/CONTRIBUTING.md#canary-version
[changeset-action]: https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/actions/workflows/changeset-release.yaml
[changeset-release]: https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Pipeline/CI_CD.md#create-changeset-release
[sb-action]: https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/actions/workflows/storybook_deploy_gcs.yaml
[sb-docs]: https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Pipeline/CI_CD.md#deploy-react-componentsreact-components-corporate-storybook-to-gcs
[sb-staging]: https://designsystem.apps-staging.epo.org/storybook/neutral/4/
[sb-prod]: https://designsystem.apps.epo.org/storybook/neutral/4/
[changelog-guide]: #
[tags]: https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/tags
[publish-action]: https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/actions/workflows/publish.yaml
[publish-docs]: https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Pipeline/CI_CD.md#publish-package
[gar-link]: https://console.cloud.google.com/artifacts/npm/p-epo-gar-prj-9a26/europe/npm-standard/@epo%2Fepods-react-components-v4?invt=Ab6S0g&project=p-epo-gar-prj-9a26

<!-- Product Patterns [gar-link]: https://console.cloud.google.com/artifacts/npm/p-epo-gar-prj-9a26/europe/npm-standard/@epo%2Fepods-product-patterns-v4?invt=Ab6S0g&project=p-epo-gar-prj-9a26 -->
<!-- Ckeditor Component [gar-link]: https://console.cloud.google.com/artifacts/npm/p-epo-gar-prj-9a26/europe/npm-standard/@epo%2Fepods-ckeditor-component-v4-canary?invt=Ab6S0g&project=p-epo-gar-prj-9a26 -->
<!-- Tag names: `@epo/epods-product-patterns@4.[Y.Z]` `@epo/epods-ckeditor-component@4.[Y.Z]`-->

[website-staging]: https://designsystem.apps-staging.epo.org/neutral-components/
[website-prod]: https://designsystem.apps.epo.org/neutral-components/
[website-prod-legacy]: https://designsystem.internal.epo.org/neutral-components/

## Additional notes

Blockers, comments and retrospective notes.
