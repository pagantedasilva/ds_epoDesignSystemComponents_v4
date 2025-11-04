# Release management process

## Legend and conventions

| Term / Symbol  | Description                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------- |
| Release branch | Standard release branch with naming convention `release/<pkg>-<ver>` (e.g. `release/pkg-1-4.2.1`) |
| DS             | Design system                                                                                     |
| GAR            | Google Artifact Registry                                                                          |
| CI/CD          | Continuous Integration / Continuous Deployment pipeline                                           |
| Canary         | Test deployment to validate changes before stable release publishing                              |
| SB             | Storybook (component documentation and visual testing)                                            |
| DS website     | Official design system documentation website                                                      |

## Overview

This document defines the release management process for the DS.  
It ensures that every release is predictable, transparent, automated and high-quality.

Applies to:

- **Product**: design system packages and components
- **Platform**: GitHub repositories using CI/CD (GitHub Actions, Canary, Release, Storybook)
- **Team**: FE developers, QA, tech lead, release manager, technical writer

## Architecture overview

- **CI/CD pipeline**: Build → Test → Changeset Release → Publish → Storybook Deploy
- **Artifact management**: GAR (Google Artifact Registry) + GitHub Pages + Storybook deployed on GCS
- **Environments**: local → PR (Canary) → Release branch → GAR → Storybook → DS website

## Release management goals

- Ensure stable, automated and repeatable releases.
- Maintain visibility and traceability across stages.
- Reduce risk via Canary validation and CI automation.
- Support cross-functional collaboration.

## Key roles

| Role                 | Main responsibilities                                                                        |
| -------------------- | -------------------------------------------------------------------------------------------- |
| **Author**           | Develops features, specify requirements, runs Canary validation, prepares PRs and changesets |
| **Reviewer**         | Ensures code quality and design alignment                                                    |
| **QA engineer**      | Validates functionality and visuals, runs and updated backstop tests                         |
| **Tech lead**        | Provides architecture validation and approves readiness                                      |
| **Release manager**  | Orchestrates release flow, runs pipelines, tags and publishes packages                       |
| **Technical writer** | Updates documentation, changelogs and release notes                                          |

### ROCI matrix legend

| Symbol | Meaning                         | Role                                                       |
| ------ | ------------------------------- | ---------------------------------------------------------- |
| **R**  | Responsible – performs the task | Author                                                     |
| **O**  | Owner – accountable for outcome | Reviewer, QA, tech lead, release manager, technical writer |
| **C**  | Consulted – provides expertise  | Tech lead, reviewer, QA                                    |
| **I**  | Informed – notified of results  | Release manager, technical writer                          |

## Release gates and main validation items

### Gate 1: PR gate (sprint work and review)

- Code reviewed
- Canary tested
- QA validation in GH Pages done
- CI passed and documentation updated

### Gate 2: Release branch gate (pre-release)

- All PRs tested with Canary and approved, including QA approval
- Release branch created and validated
- Readiness checklist completed

### Gate 3: Publish gate

- Changeset Release executed
- Version Packages merged
- Package published to GAR

### Gate 4: Post-release verification and notification

- Storybook deployed both on Staging and Prod
- DS website updated (for major/minor releases)
- Newsletter and release notes published

## Git branching model

### Per-package release flow

In the most cases per-package release process is preferable.
The following diagram illustrates the release process for two independent packages – pkg-1 and pkg-2 – each following its own branching, validation and publishing workflow.

<img src="images/git_branch_org_multiple.png" alt="Per package release flow" width="700px">

### Multi-package release flow

In rare cases, when multiple packages are interdependent or require synchronised delivery, e.g. cross-component updates, two packages can be released and published within a single shared release cycle.

<img src="images/git_branch_org_joined.png" alt="Multy package release flow" width="700px">

## Timeline (example 30-day sprint)

| Phase                 | Duration |
| --------------------- | -------- |
| Sprint work & PR Gate | 20 days  |
| Buffer                | 4 days   |
| Pre-release           | 2 days   |
| Publish               | 1 day    |
| Post-release          | 2 days   |

## Resources and references

| Resource                                      | Description                                                                                                                                                                                           | Link                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **GitHub Actions — Publish canary**           | Build and publish canary release                                                                                                                                                                      | [Canary GitHub Action docs](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Pipeline/CI_CD.md#publish-canary-package)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **GitHub Actions — Create Changeset Release** | Automate the creation of release pull request using the changesets tool in a monorepo environment                                                                                                     | [GitHub Action docs](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Pipeline/CI_CD.md#create-changeset-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **GitHub Actions — Publish package**          | Build, test and publish package release to GAR                                                                                                                                                        | [Publish GitHub Action docs](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Pipeline/CI_CD.md#publish-package)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **GitHub Actions — Deploy Storybook to GCS**  | Build and deploy Storybook to GCS                                                                                                                                                                     | [Publish GitHub Action docs](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Pipeline/CI_CD.md#deploy-react-componentsreact-components-corporate-storybook-to-gcs)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Canary integration**                        | Validation environment for test deployments                                                                                                                                                           | [Canary Docs](https://loop.cloud.microsoft/p/eyJ3Ijp7InUiOiJodHRwczovL2Vwb2Nsb3VkLnNoYXJlcG9pbnQuY29tLz9uYXY9Y3owbE1rWW1aRDFpSVU1WlVrbFNORVpNV1VVeWJYQlRRMU0zTnpGUE4zQkRiR2hEVVhkVlQwSkxjRGhzWDJsUlkzVlhUVWxGWTJsVU4wVTViSFZVTlRsZlFrdDRUVEJqWkRJbVpqMHdNVWxSU3pOTVQxZzNWVFUyTmtNeVZrbExTa0ZMVlZSRFNsTkxSa1JLVTBwWUptTTlKbVpzZFdsa1BURSUzRCIsInIiOmZhbHNlfSwicCI6eyJ1IjoiaHR0cHM6Ly9lcG9jbG91ZC5zaGFyZXBvaW50LmNvbS86Zmw6L3IvY29udGVudHN0b3JhZ2UvQ1NQXzQ3NDg4NDM1LTRiODEtNGQ2MC1hNmE1LTIwOTJlZmJkNGVlZS9Eb2N1bWVudCUyMExpYnJhcnkvTG9vcEFwcERhdGEvVW50aXRsZWQubG9vcD9kPXc5MTQ2YTk5YTViNGY0MDM2YjQwYTNhYmZkNzg1YTgxYiZjc2Y9MSZ3ZWI9MSZuYXY9Y3owbE1rWmpiMjUwWlc1MGMzUnZjbUZuWlNVeVJrTlRVRjgwTnpRNE9EUXpOUzAwWWpneExUUmtOakF0WVRaaE5TMHlNRGt5WldaaVpEUmxaV1VtWkQxaUlVNVpVa2xTTkVaTVdVVXliWEJUUTFNM056RlBOM0JEYkdoRFVYZFZUMEpMY0Roc1gybFJZM1ZYVFVsRlkybFVOMFU1YkhWVU5UbGZRa3Q0VFRCalpESW1aajB3TVVsUlN6Tk1UMVV5VmtaRVNrTlVNak5IV2tGTVNVTlNNbGczVEZsTVMwRXpKbU05SlRKR0ptWnNkV2xrUFRFbVlUMU1iMjl3UVhCd0puQTlKVFF3Wm14MWFXUjRKVEpHYkc5dmNDMXdZV2RsTFdOdmJuUmhhVzVsY2laNFBTVTNRaVV5TW5jbE1qSWxNMEVsTWpKVU1GSlVWVWg0YkdOSE9XcGlSemt4V2tNMWVtRkhSbmxhV0VKMllWYzFNRXh0VG5aaVdIaHBTVlUxV2xWcmJGTk9SVnBOVjFWVmVXSllRbFJSTVUwelRucEdVRTR6UWtSaVIyaEVWVmhrVmxRd1NreGpSR2h6V0RKc1Vsa3pWbGhVVld4R1dUSnNWVTR3VlRWaVNGWlZUbFJzWmxGcmREUlVWRUpxV2tSS09FMUVSa3BWVlhONlZFVTVXVTR4VlRGT2FscEVUV3hhU2xNd2NFSlRNVlpWVVRCd1ZGTXdXa1ZUYkU1TFYwRWxNMFFsTTBRbE1qSWxNa01sTWpKcEpUSXlKVE5CSlRJeU5tTTBNakF4TW1VdE5tVTVZaTAwTVRnM0xXSXhZakF0T0dVMk5ETm1OVGt3WXpVNUpUSXlKVGRFIiwiciI6ZmFsc2V9LCJpIjp7ImkiOiI2YzQyMDEyZS02ZTliLTQxODctYjFiMC04ZTY0M2Y1OTBjNTkifX0%3D) |
| **Storybook**                                 | Interactive component libraries (Neutral and Corporate)                                                                                                                                               | [Storybook neutral v4](https://designsystem.apps.epo.org/storybook/neutral/4/), [Storybook corporate v4](https://designsystem.apps.epo.org/storybook/corporate/4/)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **DS Website**                                | Public documentation and component usage guides                                                                                                                                                       | [DS Website](https://designsystem.apps.epo.org/)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **GAR**                                       | Package publishing and artifact storage                                                                                                                                                               | [GAR Docs](https://console.cloud.google.com/artifacts/npm/p-epo-gar-prj-9a26/europe/npm-standard?invt=Ab6S0g&project=p-epo-gar-prj-9a26)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **DS release management process document**    | Comprehensive document that provides clear guidelines for release planning, execution, validation and governance to ensure that all releases are predictable, transparent, and meet quality standards | [OpenText](https://csprod-epo.opentext.cloud/otcs/llisapi.dll/fetchcsui/2156766/34707465/47131496/DS_Release_Management_process.pdf?nodeid=54211129&vernum=1)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

### Changelog structure

```markdown
## <Version> (<Date>)

### Feat

<!-- for one line description (added, created, updated, improved etc.) -->

<component>: <description? ([#<PR number>](PR link), V3 PR [#<PR-v3 number>](PR-v3
link)).

<!-- for cases the changes a synced with DS v3 – add v3 PR link -->

<component>: <description> ([#<PR number>](PR link), V3 PR [#<#PR-v3 number>](PR-v3
link)).

<!-- case when all changes in one PR -->

<component> ([#<PR number>](PR link)):

- fixed one bug,
- added another feature.

<!-- case when the changes for one component are in different PRs -->

<component>:

- added one feature ([#<PR1 number>](PR1 link)),
- updated another feature ([#<PR2 number>](PR2 link)).

### Bug Fixes

<!-- the same format as for Features -->

## Documentation

<!-- add path how to find story in the SB (ButtonGroup/Patterns/Toolbar) -->

- <component> (Storybook): added story <path> <description>.
- <component> (Readme): <description> (<link to repo>).
- Guide/Documentation etc: <description> (<link to repo>).
```

Please find more cases in the changelogs:
[DS v4 (neutral)](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/CHANGELOG.md)
[DS v3 (neutral)](https://git.epo.org/design-system/ds_epoDesignSystemComponents/blob/develop/packages/lib-epods-react-components/CHANGELOG.md)
