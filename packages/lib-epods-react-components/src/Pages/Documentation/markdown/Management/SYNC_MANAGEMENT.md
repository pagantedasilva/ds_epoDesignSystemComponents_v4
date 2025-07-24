# Synchronise DS v3 and v4

At the time of writing this page, the DS has two active versions: v3 and v4. This page outlines the rationale, challenges and proposed transition away from the automatic synchronisation process between design system v3 and v4. It also defines a clear migration strategy, mitigates operational risks, and establishes sustainable development practices for both versions.

| Version | Repository                                                                                        |
| ------ | -------------------------------------------------------------------------------------------------- |
| **v3** | [DS major version 3 repository](https://git.epo.org/design-system/ds_epoDesignSystemComponents)    |
| **v4** | [DS major version 4 repository](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4) |

## Context

| Aspect          | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Background      | v4 was a fork of v3 to ensure parallel support for packages `@epo/epods-react-components` and `@epo/epods-react-components-corporate`.                                                                                                                                                                                                                                                                                                                                                                                |
| Current state   | - DS v4 is now a separate non-forked repository.<br>- `@epo/epods-react-components-corporate` is maintained only in v4.<br>- In v4, the project-specific components were extracted to the separate package `@epo/epods-product-patterns`.<br>- In v4, the SVG-based icon components collection was extracted to the separate package `@epo/epods-svg-icons`.                                                                                                                                                            |
| Challenges      | - **Architectural divergence**: major structural changes make sync infeasible.<br>- **Breaking changes**: upgraded BaseWeb and PrimeReact versions in v4 are incompatible with ones in v3.<br>- **Bug/feature divergence**: different usage patterns and bugs.<br>- **Merge overhead**: high conflict resolution costs.<br>- **Test failures**: frequent unexpected failures.<br>- **Non-aligning release cycles**: different cadences.<br>- **Operational overhead**: manual PRs, retesting and broken changelogs. |

## Current synchronising process

| Aspect                     | Description                                                                                                                                                                                                                                                                                           |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Isolated development       | No more automatic PRs synchronisation:<br/>- v3: fixes and features directly in v3 repository.<br/>- v4: new features aligned with a new DS architecture.                                                                                                                                                |
| Selective manual migration | Business-critical features: review and adapt manually.<br/>Use separate PRs, testing and review.                                                                                                                                                                                                       |
| Changelog inheritance      | Always document origin (if the changes originate from v3).<br/> Example: `(#307, v3 PR: #77)`                                                                                                                                                                                                         |
| Enforce changesets         | All changes must have categorized changesets. See how to create a proper [changeset](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Contributing/CONTRIBUTING.md#changeset-creation-guidelines). |
| Code review and testing      | Ensure adapted code complies with v4 standards and thoroughly tested (with QA and canary testing).                                                                                                                                                                                                    |
| Versioning policy          | v3: maintained for existing projects.<br/>v4: main focus for new development.                                                                                                                                                                                                                         |

## Workflow examples

### Manage a bug

| Step                                  | Description                                                                                                                                     | Definition of Done                                                                                                                                                                            |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Bug reported for v3                | A bug is identified in a project running on v3 or detected by DS QA.                                                                            | Bug confirmed and logged.                                                                                                                                                                     |
| 2. Create GitHub issue for v3         | The issue clearly describes the bug and explicitly requests to verify reproduction in v4.                                                       | GitHub issue created with required details.                                                                                                                                                   |
| 3. Apply fix in v3 repository         | The fix is developed, tested and included to the v3 stable release.                                                                            | Fix is in the v3 stable release.                                                                                                                                                              |
| 4. Validate in v4                     | Verify if the bug can be reproduced in v4 codebase.                                                                                             | Validation completed, next action chosen.                                                                                                                                                     |
| 4.1 Bug **is reproducible** in v4     | Create an independent PR in v4 repo. <br/>Adapt the fix for v4’s architecture. <br/>Add changeset with reference to v3 PR `(#307, v3 PR: #77)`. | PR opened in v4.<br/> Canary built and tested on project/testing-app. <br/>Changeset added. <br/>Tests (unit and visual references) updated/confirmed. <br/>PR included in v4 stable release. |
| 4.2 Bug **is NOT reproducible** in v4 | Add comment to v3 issue confirming check and non-reproduction. <br/>Add basic test details (optionally).                                        | Comment added. <br/>v3 issue closed (or left open if more work needed). <br/>No PR or changeset in v4.                                                                                        |

### Migrate a feature

| Step                         | Description                                                                                                                                                     | Definition of Done                                                                                        |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 1. Identify feature in v3    | Confirm the feature is business-critical or needed for DS alignment.                                                                                            | Feature approved for migration.                                                                           |
| 2. Create GitHub issue in v4 | Create issue describing business-level need, reference to v3 feature, and justification for v4.                                                                     | v4 issue created and linked to v3 for traceability.                                                       |
| 3. Implement feature in v4   | Rebuild from scratch with v4 architecture. No copy-paste from v3. <br/>Align with v4 folder structure, theming, updated BaseWeb/PrimeReact, and remove legacy code. | Feature fully reimplemented following v4 standards.                                                       |
| 4. Documentation and changeset | Add changeset mentioning migration from v3 (no internal v3 details). <br/>Update public/internal docs if public API is affected.                                | Changeset committed. <br/>Documentation updated (if needed).                                              |
| 5. Finalize and merge        | Create canary version, test changes on `project/testing-app`. <br/>PR merged into v4 stable release.                                                              | Canary tested, tests (unit and visual references) updated, PR merged, and stable v4 includes feature. |

## Mitigated risks and benefits

- Avoid conflict-induced bugs.
- Prevent architectural drift.
- Reduce operational waste.
- Improve traceability.
- Limit technical debt.
- Minimize upgrade fragility.

And so:

- Less overhead.
- Faster releases.
- Higher code quality.
- Better documentation.

## References

- [Semantic Versioning](https://semver.org/)
- [BaseWeb Docs](https://baseweb.design/)
- [PrimeReact Docs](https://primereact.org/)
