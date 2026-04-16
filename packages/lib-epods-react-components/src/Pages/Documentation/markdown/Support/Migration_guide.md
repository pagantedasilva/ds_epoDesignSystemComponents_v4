# Migration guide for Design system v3 - v4

For the release of the Design system (DS) v4, we tried to make the transition as smooth as possible for the projects. Despite our efforts, we needed to trade off some breaking changes to bring new features, fixes and improvements to the DS library.

In this document you will find a list of components that have changes within them moving into v4. Note that most of the components do not have visible changes for the DS users so there will not be listed here. Changes in this document will be divided in tree categories **PROPS_CLENUP**, **PROPS_UPDATED**, **BREAKING_CHANGES**.

> - **PROPS_CLEANUP**: Props have been minorly modified, either some unused/legacy props have been remvoed or some typos within the props have been corrected.
> - **PROPS_ADDED**: Props have been added to include new features of behaviours on the component.
> - **BREAKING_CHANGES**: There have been major changes within the component that will most likely prevent a transparent migration and some update will be needed. _This case is mainly for PrimeReact components_.

## Aside `PROPS_ADDED` `BREAKING_CHANGES`

### Props added

We enhanced the aside component with additional features, including orientation support, controlled mode support, a maximum overlay width and resize callbacks.

| Name                | Comment                                                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| orientation         | Added a prop that allows placing the aside on the right side and supports both left and right sidebar layouts on the same page. Accepts `left \| right` |
| expanded            | Added a controlled prop for open/closed state, used alongside existing uncontrolled `defaultIsExpanded`                                                 |
| pinned              | Added a controlled prop for pinned state, used alongside existing uncontrolled `pinMode`                                                                |
| sizeIndex           | Added a controlled prop for active size index, used alongside existing uncontrolled `defaultSizeIndex`                                                  |
| maximumOverlayWidth | Added a prop that defines the maximum width the overlay can be resized to                                                                               |
| onDragging          | Added a prop that fires continuously during drag resize operations, allowing containers to react in real time to width changes                          |
| onKeyDownResize     | Added a custom keyboard handler that provides refs and orientation context to implement accessibility-friendly resize logic                             |

### Breaking changes

We updated callback signatures, so now they use a consistent object parameter pattern for better maintainability.

| Name             | Comment                                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| onClose          | Updated to `onClose({ event, isOpen })` instead of `onClose({ isOpen: boolean & event })`             |
| onPinModeChanged | Updated to `onPinModeChanged({ event, isPinned })` instead of `onPinModeChanged(event, isPinned)`     |
| onSizeChanged    | Updated to `onSizeChanged({ event, selectedIndex })` instead of `onSizeChanged(event, selectedIndex)` |

## Breadcrumbs `PROPS_CLEANUP`

Removal of legacy prop `rootref` that was no longer used. To access the **ref** within the component, use `ref` prop.

### Prop updates

| Name    | Comment                  |
| ------- | ------------------------ |
| rootref | Property removed, unused |

## Button `PROPS_CLEANUP`

Removal of legacy props no longer used. Deprecation of props with typos and addition of same props with correct names.

> [!NOTE]
> Deprecated properties will be removed in the next version of DS, please use their new counterparts

### Prop updates

| Name             | Comment                                         |
| ---------------- | ----------------------------------------------- |
| text             | Property deprecated, use `children` instead     |
| parentTheme      | Property removed, unused                        |
| groupPosition    | Property removed, unused                        |
| key              | Property removed, unused                        |
| buttongroupShape | Internal property renamed to `buttonGroupShape` |

## Button-group `PROPS_CLEANUP`

Removal of legacy prop `viewref` that was no longer used. To access the **ref** within the component, use `ref` prop.

### Prop updates

| Name    | Comment                  |
| ------- | ------------------------ |
| viewref | Property removed, unused |

## Checkbox `PROPS_ADDED`

New prop added `labelClassName` that allows the injection of **className** into the HTML label of the checkbox.

### Prop updates

| Name           | Comment                                               |
| -------------- | ----------------------------------------------------- |
| labelClassName | [NEW] Injects `className` prop to the label HTML item |

## Data-table `BREAKING_CHANGES`

One of the highlights of DSv4 is the update of PrimeReact components from v6 to v10. While this change brings new features and a lot of improvements, it also brings some changes for the DataTable component.

One change, is the removal of custom props no longer needed. These props were added by the DS to cover some specific features not available on older versions of PrimeReact. With this update, all of these features are already included by default to the DataTable component, thus no longer needed on the DS.

For latest up to date documentation about the use of the table please check [PrimeReact's official documentation](https://primereact.org/datatable/).

### Main highlights

In this section we will highlight some features that come with this update. It is important to note that we slimmed down our interference with the native component. To know all the things the table has to offer, it is highly encouraged to check [PrimeReact's official documentation](https://primereact.org/datatable/).

#### Virtual scroll

The previous version of PrimeReact used (v6), had a big issue with `VirtualScroll`, it was coupled with `LazyLoading` making it not available standalone. This was a blocker for some use cases with big preloaded sets of data. This is no longer the case for latest versions, as seen in [PrimeReact's documentation](https://primereact.org/datatable/#virtualscroll). Now you can use `virtualScrollerOptions` to configure it to your taste.

#### Drag selection

When you have `selectionMode` enabled with `multiple`, you can allow the users to select by dragging the mouse as they would on folders by setting `dragSelection` to _true_. You can see an example of this in PrimeReact's [documentation](https://primereact.org/datatable/#multiple_rows_selection).

#### Advanced filters

Now the component comes with more filtering options out of the box. Moreover, it also allows for further customization as seen in the [official documentation](https://primereact.org/datatable/#filter)

### Prop updates

| Name                    | Comment                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| stripped                | Property removed, use `stripedRows` instead                                                      |
| bordered                | Property removed, use `showGridlines` instead                                                    |
| verticalHeaderAlignment | Property removed, use available styling props and options (e.g. `headerStyle`, `bodyStyle`, ...) |
| verticalCellAligment    | Property removed, use available styling props and options (e.g. `headerStyle`, `bodyStyle`, ...) |
| hideColumns             | Property removed                                                                                 |
| fixedPaginator          | Property removed                                                                                 |

### Known issues

Here you will find a list of known issues with the DataTable component. You will find links attached to the official PrimeReact's GitHub board if an issue is already open.

- [DataTable: Layout breaks on column resize when using features ColGroup and FlexScroll and ColResize at once](https://github.com/primefaces/primereact/issues/2723)
- [DataTable: Local State Storage Overridden](https://github.com/primefaces/primereact/issues/5159): Setting up a DataTable with stateStorage="local" does write the state as the user is interacting with it, but upon reload of the page, the state is reset.
- [DataTable with VirtualScroller: layout bug](https://github.com/primefaces/primereact/issues/4413): When DataTable with VirtualScroller is used in container that uses calculated height i.e.: calc(100vh-20px), when you decrease viewport size and scroll, then the current height of DataTable persists when the viewport is extended again until page refresh.
- [DataTable: seems to re-render all the rows on select all, even with the pagination](https://github.com/primefaces/primereact/issues/2979): Performance issues with multiple selection and large amounts of data.

## Data-tree `BREAKING_CHANGES`

One of the highlights of DSv4 is the update of PrimeReact components from v6 to v10. While this change brings new features and a lot of improvements, it also brings some changes for the DataTree component.

One change, is the removal of custom props no longer needed. These props were added by the DS to cover some specific features not available on older versions of PrimeReact. With this update, all of these features are already included by default to the DataTree component, thus no longer needed on the DS.

For latest up to date documentation about the use of the tree please check [PrimeReact's official documentation](https://primereact.org/treetable/).

### Prop updates

| Name                    | Comment                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| stripped                | Property removed, use `stripedRows` instead                                                      |
| bordered                | Property removed, use `showGridlines` instead                                                    |
| verticalHeaderAlignment | Property removed, use available styling props and options (e.g. `headerStyle`, `bodyStyle`, ...) |
| verticalCellAligment    | Property removed, use available styling props and options (e.g. `headerStyle`, `bodyStyle`, ...) |
| hideColumns             | Property removed                                                                                 |
| fixedPaginator          | Property removed                                                                                 |

## Datepicker `PROPS_ADDED`

Props `warning` and `password` have been added to allow for further customization of the datepicker.

### Prop updates

| Name     | Comment                                                                |
| -------- | ---------------------------------------------------------------------- |
| warning  | Added `warning` prop to match other form components within DS          |
| password | Added `password` to allow this type of input setting on the Datepicker |

## DossierInput (FileNumberInput in DS v4) `BREAKING_CHANGES`

We renamed the dossier input component to file number input to improve clarity and consistency across the library.

Please update your imports to use the file number input component moving forward.

Previously added props are available for file number input:

| Name                    | Comment                                          |
| ----------------------- | ------------------------------------------------ |
| onChangeDisplayCheckbox | Triggers a callback when `firstUsage` is `true`  |
| onInputChange           | Triggers a callback called when input is changed |

## Drawer `PROPS_ADDED`

As part of our migration to v4, we have added the `focusLock` prop to the Drawer component. This new feature enhances user experience by controlling focus behavior within the Drawer.

### Prop updates

| Name      | Comment                                                         |
| --------- | --------------------------------------------------------------- |
| focusLock | Added `focusLock` prop to allow focus to move out of the drawer |

## Dropdown (Select in DS v4) `BREAKING_CHANGES`

We renamed the dropdown component to select to improve clarity and consistency across the library. All existing functionality remains the same, only the naming has changed.

The previous exports from the dropdown component folder, such as `Dropdown` and `DropdownProps`, were deprecated. Also, we removed the legacy props.

Please update your imports to use the select component moving forward.

### Prop updates

| Name                   | Comment                                                  |
| ---------------------- | -------------------------------------------------------- |
| Dropdown               | Name removed, use `Select` instead                       |
| DropdownProps          | Name removed, use `SelectProps` instead                  |
| dropdownTopElement     | Property deprecated, use `selectTopElement` instead      |
| dropdownBottomElement  | Property deprecated, use `selectBottomElement` instead   |
| DropdownContainerStyle | Property deprecated, use `selectStylesOverrides` instead |
| DropdownStyle          | Property deprecated, use `selectStylesOverrides` instead |

## FloatingUI `BREAKING_CHANGES`

Updated `stylesOverrides` params to support both static style objects and dynamic style functions.

### Param updates

| Name                                | Comment                                                              |
| ----------------------------------- | -------------------------------------------------------------------- |
| stylesOverrides.ulStyles            | New interface: `StyleObject  ((params: StyleParams) => StyleObject)` |
| stylesOverrides.itemWrapperStyles   | New interface: `StyleObject  ((params: StyleParams) => StyleObject)` |
| stylesOverrides.menuItemRootStyles  | New interface: `StyleObject  ((params: StyleParams) => StyleObject)` |
| stylesOverrides.ulListWrapperStyles | New interface: `StyleObject  ((params: StyleParams) => StyleObject)` |

## Header `BREAKING_CHANGES`

The header component was deprecated and removed from the DS v4 in favour of the more flexible `HeaderNeutral` component.

Please update your imports to use the `HeaderNeutral` component moving forward.

### Migration

| Previous (v3) | Replacement (v4)                 |
| ------------- | -------------------------------- |
| Header        | Use `HeaderNeutral` instead      |
| HeaderProps   | Use `HeaderNeutralProps` instead |

### Prop mapping

| Header v3         | HeaderNeutral v4                                       |
| ----------------- | ------------------------------------------------------ |
| logo              | Use `productLogoContainer` with `productLogo: true`    |
| appName           | Use `productName`                                      |
| globalMenu        | Use `toggleSidebar` with `sidebarButton` configuration |
| hamburgerMenu     | Use `toggleSidebar` with `sidebarButton` configuration |
| onClickGlobalMenu | Use `onClickSidebarToggle`                             |
| leftSide          | Use `leftLayout`                                       |
| rightSide         | Use `rightLayout`                                      |
| zIndex            | Same prop name                                         |
| backgroundColor   | Property removed                                       |
| size              | Same prop name                                         |

=======

## HeaderNeutral `PROPS_CLEANUP`

Removal of legacy props no longer used. Deprecation of props with typos and addition of same props with correct names.

### Prop updates

| Name                                  | Comment                                                    |
| ------------------------------------- | ---------------------------------------------------------- |
| backgroundColor                       | Property removed                                           |
| sidebarToggleClassName                | Property updated, use `sidebarIconToggleClassName` instead |
| sidebarState                          | Property updated, use `sidebarIsOpen` instead              |
| enableAppSwitcher                     | Property removed, use `IUtilityButtonProps ` instead       |
| onClickEnableAppSwitcher              | Property removed, use `IUtilityButtonProps ` instead       |
| enableSettings                        | Property removed, use `IUtilityButtonProps ` instead       |
| onClickEnableSettings                 | Property removed, use `IUtilityButtonProps ` instead       |
| enableHelp                            | Property removed, use `IUtilityButtonProps ` instead       |
| onClickEnableHelp                     | Property removed, use `IUtilityButtonProps ` instead       |
| enable2ndWindow                       | Property removed, use `IUtilityButtonProps ` instead       |
| onClickEnable2ndWindow                | Property removed, use `IUtilityButtonProps ` instead       |
| isAppSwitcherDraggable                | Property removed                                           |
| appSwitcherApplications               | Property removed                                           |
| appSwitcherLocalStorageKey            | Property removed                                           |
| appSwitcherIconography                | Property removed                                           |
| appSwitcherHasLocalStoragePersistency | Property removed                                           |
| onUserStateChange                     | Property removed                                           |
| settingsTitle                         | Property removed, use `IUtilityButtonProps ` instead       |
| settingsContainer                     | Property removed, use `IUtilityButtonProps ` instead       |
| helpTitle                             | Property removed, use `IUtilityButtonProps ` instead       |
| helpContainer                         | Property removed, use `IUtilityButtonProps ` instead       |
| appSwitcherTitle                      | Property removed, use `IUtilityButtonProps ` instead       |

## MIcon

The `MIcon` small size has been aligned with Figma and is now 18 px instead of 20 px.
The corresponding CSS variable – `--epods--icon-small` – is also 18 px now.

> [!WARNING]
> Since we changed the icon size, the components that contain small `MIcon` changed accordingly. The impacted components include:
>
> - `FileNumberInput`, `FileUpload`, `Tab/Tabs` and closable `Tag`
> - components with `IconBefore` and `IconAfter`: `Button`, `DropdownButton`, `SplitButton` and `Input`
> - components with nested lists/sections that contain `keyboard_arrow_down` and `keyboard_arrow_up` icons: `Accordion`, `Panel`, `ShortcutPanel` and `TreeView`

## Paginator `BREAKING_CHANGES`

One of the highlights of DSv4 is the update of PrimeReact components from v6 to v10. While this change brings new features and a lot of improvements, it also brings some changes for the Paginator component.

One change, is the removal of custom props no longer needed. These props were added by the DS to cover some specific features not available on older versions of PrimeReact. With this update, all of these features are already included by default to the Paginator component, thus no longer needed on the DS.

For latest up to date documentation about the use of the tree please check [PrimeReact's official documentation](https://primereact.org/paginator/).

## Sidebar `PROPS_CLEANUP` `BREAKING_CHANGES`

We corrected the naming and updated the types of the `isActive` and `iconOnly` props to improve the component maintenance.

### Prop updates

| Name       | Comment                                     |
| ---------- | ------------------------------------------- |
| `isactive` | Deprecated property, use `isActive` instead |
| `icononly` | Deprecated property, use `iconOnly` instead |

### Types updates

| Old value          | New value           | Comment                                      |
| ------------------ | ------------------- | -------------------------------------------- |
| `isactive: string` | `isActive: boolean` | Corrected property name and updated its type |
| `icononly: string` | `iconOnly: boolean` | Corrected property name and updated its type |

## Steps (Stepper) `BREAKING_CHANGES`

One of the highlights of DSv4 is the update of PrimeReact components from v6 to v10. While this change brings new features and a lot of improvements, it also brings some changes for the Steps component previusly called Stepper.

In this section we will highlight some features that come with this update. It is important to note that we slimmed down our interference with the native component. To know all the things the Steps has to offer, it is highly encouraged to check [PrimeReact's official documentation](https://primereact.org/datatable/).

### Main highlight

- **Templates:** new feature that allows to add icons in the steps without changing any CSS.

### Prop updates

On v3 Stepper component there is a property that manages all the different variants of the component:
`'circle' | 'square' | 'circle-number' | 'square-number' | 'square-icon' | 'square-icon-centered'`

On the v4 component, we have splited those variants by combining three different properties:

| Name      | Comment                               | Values                                                 |
| --------- | ------------------------------------- | ------------------------------------------------------ |
| variant   | Shows different layouts for the steps | `'circle', 'square', 'circle-number', 'square-number'` |
| size      | Defines the size of the step          | `'default', 'large`                                    |
| placement | Justify the Steps component           | `'left', 'center'`                                     |

### Known issues

Here you will find a list of known issues with the Steps component.

- When using templates, arrow keys are not working for focusing previous/next

## Treeview `PROPS_CLEANUP`

Fixed casing on `setsize` and `posinset`.

### Prop updates

| Name     | Comment                            | Values |
| -------- | ---------------------------------- | ------ |
| setsize  | Property corrected, use `setSize`  |
| posinset | Property corrected, use `posInSet` |

## Upload `BREAKING_CHANGES`

One of the highlights of DSv4 is the update of PrimeReact components from v6 to v10. While this change brings new features and a lot of improvements, it also brings some changes for the Upload.

In this section we will highlight some features that come with this update. It is important to note that we slimmed down our interference with the native component. To know all the things the Upload has to offer, it is highly encouraged to check [PrimeReact's official documentation](https://primereact.org/fileupload/).
