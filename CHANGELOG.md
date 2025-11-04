# epo_ds-ui_libs

## 4.1.0 (2925-11-04)

### Feat

- **PNPM integration** ([#392](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/392)):
  - lerna was replaced with PNPM as monorepo package manager with workspace support;
  - updated all centralized scripts to utilize PNPM;
  - updated CI/CD workflows.

### Dependency
  - removed `react-use-uuid` package, replaced `uuidv4` with `useId` from React18 ([#415](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/415)).
