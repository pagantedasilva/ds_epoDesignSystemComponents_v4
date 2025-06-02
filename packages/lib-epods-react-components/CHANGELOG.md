# Changelog @epo/epods-react-components version 4

Enforced usage of version-specific aliases for `@epo/epods-react-components` to comply with EPO Google Artifact Registry (GAR) retention policy.
All consumers `@epo/epods-react-components` starting from version 4 must install the package using an alias that targets the appropriate major version:

```json
"dependencies": {
  "@epo/epods-react-components": "npm:@epo/epods-react-components-v4@^4.2.0"
}
```

Please update your package.json accordingly.

> ⚠️ **IMPORTANT!**
> Omitting the alias may result in incorrect version resolution or package unavailability due to GAR cleanup routines.

---

## 4.2.0 (2025-05-29)

### Feat

- **Splitter**:
  - added `SplitterPanel` helper component, which allows to set a `minSize` and `size` props ([#279](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/279)),
  - changed the color of the Splitter gutter ([#283](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/283)).
- **ApplicationNumber**: added support for mini, compact, and default component sizes ([#291](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/291), v3 PR [#60](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/60)).

### Bug Fixes

- **Application number**: fixed invalid semantics for phase and language ([#291](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/291), v3 PR [#77](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/77)).
- **Button**: fixed a bug that caused type errors for anchor properties ([#332](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/332)).
- **ButtonGroup**: fixed an issue where the custom override props passed to individual buttons inside the `ButtonGroup` component were being ignored. Now any props that are supplied to a child `<Button>` are correctly propagated and applied, each button can now be styled or extended independently ([#317](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/317), v3 PR [#47](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/47)).
- **FileNumberInput**: replaced SVG arrow_down icon with MIcon. Installing `@epo/epods-svg-icons` is not required unless it is necessary ([#327](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/327)).
- **FormControl**: fixed pseudo selector error that appeared in the next applications ([#335](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/335)).
- **Link**: prevented propagation of the `iconStyles` prop to the anchor tag ([#328](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/328)).
- **Panel**: Fixed an issue that caused double focus in the Panel header ([#313](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/313), v3 PR [#78](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/78)).
- **SplitButton**: updated multiple ARIA attributes and roles to better align with accessibility guidelines ([#317](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/317), v3 PR [#47](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/47)).
- **TButton**: fixed an issue where the internal `<Button />` component was not receiving the ref ([#314](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/314), v3 PR [#70](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/70)).
- **Treeview**: fixed typo on the line height for the `TreeView` and adjusted the `isBranchNode` method to make it more robust and not cause runtime errors because of `undefined` children ([#310](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/310/files), v3 PR [#79](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/79)).

### Documentation

- **Storybook**: added CSS framework documentation ([Storybook](https://designsystem.apps.epo.org/storybook/neutral/4.1/index.html?path=/story/documentation-css-framework--stylesheet-guide), [DS website](https://designsystem.apps.epo.org/resources-and-support/getting-started/developers/css-framework/stylesheet-guide/)).
