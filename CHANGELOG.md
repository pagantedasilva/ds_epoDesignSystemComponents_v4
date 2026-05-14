# epo_ds-ui_libs

## 4.2.1


**Build toolchain**: bumped Rollup from 2.79 to 4.60 and align plugins: `@rollup/plugin-commonjs` 29.x, `@rollup/plugin-json` 6.x, `@rollup/plugin-typescript` 12.x, `rollup-plugin-delete` 3.x, `rollup-plugin-sass` 1.15.x; dropped `rollup-plugin-clear` and `rollup-plugin-typescript2` ([#651](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/651)).

 **Rollup configuration**: added shared `config/rollup.externals.mjs` with an `isExternal` helper for `preserveModules` builds (node_modules vs package-relative imports) ([#651](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/651)).

 **Dependencies**: added **`tslib`** as a runtime dependency where needed for emitted helpers (`@epo/epods-react-components`, `@epo/epods-react-components-corporate`, `@epo/epods-svg-icons`) ([#651](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/651)).

#

## 4.2.0

### Feat

- **BackstopJS configuration**: added BS test runner, covered it with unit-tests, existing bitmaps for the scenarios united in one folder bitmap_data/new_bitmaps_reference_all, added README file on how to use runner ([#452](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/452).

---

## 4.1.1 (2025-12-22)

### Fixes

- **Backstop Tests**: updated urls in scenarios for `DropdownButton` and `ButtonGroup` components ([#412](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/412)).

---

## 4.1.0 (2025-11-04)

### Feat

- **PNPM integration** ([#392](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/392)):
  - lerna was replaced with PNPM as monorepo package manager with workspace support;
  - updated all centralized scripts to utilize PNPM;
  - updated CI/CD workflows.

### Dependency

- removed `react-use-uuid` package, replaced `uuidv4` with `useId` from React18 ([#415](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/415)).
