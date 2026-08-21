# Changelog @epo/epods-react-components version 4

Enforced usage of version-specific aliases for `@epo/epods-react-components` to comply with EPO Google Artifact Registry (GAR) retention policy.
All consumers `@epo/epods-react-components` starting from version 4 must install the package using an alias that targets the appropriate major version:

```
  npm install @epo/epods-react-components@npm:@epo/epods-react-components-v4@^4.12.0
```

Please update your package.json accordingly.

> ⚠️ **IMPORTANT!**
> Omitting the alias may result in incorrect version resolution or package unavailability due to GAR cleanup routines.

## 4.12.0 (2026-08-20)

### Feat

- **Panel** ([#742](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/742)):
  - added a `headerActions` prop to render the header controls next to the toggle, avoiding nested interactive elements
  - changed a default header content background to `--epods--color-bg`
  - fixed a clipped focus outline on accordion headers
 
- **HeaderNeutral** ([#764](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/764)):
  - added an utility AI icon
  - added an `isActive` prop to `IUtilityButtonProps` to indicate externally whether the panel is open or closed

- **EPO-DS-Icon-Font-V3 (Experimental)** ([#792](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/792)): implemented updates from `EPO-DS-Icon-Font-V3` releases [v0.12.0 - v0.14.0](https://git.epo.org/design-system/icon-library/releases):
  - added the `cross_reference`, `info_off_outline` and `pencil_plus` icons

- **Tabs**: added a `tabsAlignment` prop to enable left and centre alignment of tabs ([#769](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/769))

- **Checkbox**, **Radio**: added a `warning` prop to render component in warning state with new colour ([#714](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/714))
- **Datepicker**: added an `openOnFocus` prop for controlling whether the calendar opens when the input receives focus ([#745](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/745))

### Bug fixes

- **ApplicationNumber**: fixed a height of component ([#746](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/746))
- **List**: fixed the issues reported by SonarQube ([#751](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/751))
- **ItemList**: fixed the issues reported by SonarQube ([#750](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/750))
- **ToggleDropdownButton** (from PriorityContainer): fixed an `ignoreBoundary` prop to be properly forwarded to the underlying dropdown component ([#770](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/770/))
- **FocusManager**: added the unit tests ([#785](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/785))
- **SimpleFocusManager** ([#785](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/785)):
  - added the unit tests
  - fixed a focusable selector
 
### Documentation

- **ButtonGroup** patterns (Storybook): introduced a `Contextual Help` pattern
- **Tabs** (Storybook): added the alignment stories:
    - `Navigation/Tabs/Patterns/Alignment/Tabs Alignment`
    - `Navigation/Tabs/Patterns/Alignment/Tabs Alignment With Children`

---

## 4.11.0 (2026-07-14)

### Feat

- **ButtonGroup**: introduced a new **filter button** pattern that enables users to select values from a predefined list of filter options or enter their own value ([README](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Components/FilterButton/README.md), [#728](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/728))
- **Tooltip**: added an `accessibilityRelation` prop to control the ARIA relationship between the trigger and the tooltip. Use `"description"` (default) for `aria-describedby` or `"label"` for `aria-labelledby` when the tooltip serves as the accessible name, e.g. in icon-only buttons ([#673](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/673))

- **Typography** ([README](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Components/Typography/README.md), [#661](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/661)):

  - refactored the typography components, added missed `C4` for large label caption
  - introduced `EllipsisTooltip`, a low-level render-prop wrapper for truncation detection and tooltip orchestration
  - deprecated `SPAN` and `TParagraph`

- **HeaderNeutral** ([#708](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/708)):

  - made a product logo focusable
  - enabled tooltips for the extra utility buttons
  - reworked the collapsed utilities dropdown to use the accessible menu-button pattern (`FloatingDropdownMenu`), providing it with the full keyboard support: arrow keys and `Home`/`End` to move between items, typeahead, `Enter`/`Space` to activate, and `Escape` to close and return focus to the trigger

- **DropdownButton** ([#728](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/728)):
  - added an `onClose()` callback to `onItemSelect` that is invoked after an item is selected
  - added an `onClose()` callback to the popover `onClick` prop that is invoked after the popover closes
- **FileNumberInput**: added an `iconBefore` prop support ([#725](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/725))
- **SideCanvas**: added the `offsetContainer` prop that positions the whole panel below the `offset`, e.g. below a fixed header ([#708](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/708))
- **Checkbox**: updated a background colour for disabled checkbox to transparent ([#710](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/710))
- **ApplicationNumber**: made the `ProcedureColors` border colours optional ([#737](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/737))

### Bug fixes

- **ButtonGroup** ([#728](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/728)):

  - fixed a crash that occurred when `children` contained fewer than two items
  - adjusted styling so a single child is rendered correctly
  - fixed a `ToolbarButton` so the `onClick` prop is applied correctly
  - fixed keyboard navigation in button group items when pressing the `Space` or `Enter` keys

- **Feedback** ([#697](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/697)):

  - deprecated a `kind` prop, use `theme` instead
  - fixed a **Close** button height to fixed `24px`
  - fixed a truncated focus ring in link and information icon

- **Select**: fixed a slight input movement when switching between editing and single-value modes ([#707](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/707))
- **Badge**: prevented the custom styling props, such as `backgroundColor`, `textColor` and `theme`, from leaking into DOM elements ([#739](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/739))
- **TimePicker**: fixed an interaction issue in MFE environment ([#743](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/743))
- **EPO-DS-Icon-Font-V3 (Experimental)**: fixed a string format of the font resource ([#756](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/756))
- **Checkbox**, **Radio**: updated a caption colour to `bluegrey-600` ([#661](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/661))

### Documentation

- **ButtonGroup** patterns (Storybook): introduced a new **FilterButton** pattern with the following variants:
  - `Basics/ButtonGroup/Patterns/FilterButton/Single-Select`
  - `Basics/ButtonGroup/Patterns/FilterButton/Single-Value Input`
  - `Basics/ButtonGroup/Patterns/FilterButton/Multi-Select`
  - `Basics/ButtonGroup/Patterns/FilterButton/Multi-Select with Search`

---

## 4.10.0 (2026-06-17)

### Feat

- **TimePicker**: introduced a new component ([README](../packages/lib-epods-react-components/src/Components/Time-picker/README.md), [#657](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/657))
- **Keyboard Shortcuts**: added a `showActiveToggle` prop to manage the visibility of the toggle to activate/deactivate shortcuts ([#678](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/678))
- **AppSwitcherWrapper**: added the `awb_case_manager`, `awb_task_manager` and `awb_bds` application cards ([#686](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/686))
- **ApplicationNumber**: extended a `phase?: TPhaseTypes | CustomPhase;` prop by accepting custom phase ([#654](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/654))
- **EPO-DS-Icon-Font-V3** (Experimental): implemented updates from `EPO-DS-Icon-Font-V3` releases [v0.9.0 - v0.11.0](https://git.epo.org/design-system/icon-library/releases) ([#713](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/713)):
  - added new icons: `CDM_logo` (`client_data_management`), `image_search`, `xml_doc`, `request_acceleration`, `ampersand` and `standard_deficiency`
  - updated the `english_language`, `french_language`, `deutsch_language`, `standard_clauses` and `strikethrough_s` icons
- **Tabs** ([#683](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/683)):
  - added an `arrowsOverrides` prop for overriding the tab overflow arrows
  - added a `tabsWrapperProps` prop for passing the props to the `div` wrapper around the tabs and arrows

### Bug fixes

- **Dependencies**: added the `@radix-ui/react-id` and replaced React 18 `useId()` implementations across components to maintain support for React 17 ([#649](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/649))
- **Tag**: fixed the border and background colours for all tags with `outline` theme in `disabled` state ([#502](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/502))
- **DropdownButton**: fixed an inconsistent behaviour in the popover controlled mode ([#693](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/693))

### Documentation

- **DataTable** (Storybook): refined the stories:
  - `Information/DataTable/Selection/Checkbox`
  - `Information/DataTable/Selection/Radio`
  - `Information/DataTable/Selection/Multiple`
  - `Information/DataTable/Selection/Single`
  - `Information/DataTable/Edit/Edit Row`
- **HeaderNeutral** (Storybook): enhanced the UX copy, i.e. button and tooltip content, across the stories

---

## 4.9.1 (2026-05-07)

### Feat

- **PrimeReact styling**: refactored the styling structure for the `primereact-sass-theme` integration ([#589](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/589)):

  - simplified `extensions.scss` to act only as an import entry point for component-level styles
  - moved the custom overrides into dedicated partials, e.g. `_carousel.scss`
  - stopped modifying base theme files directly (treated as read-only)
  - improved a separation between vendor theme and custom overrides

- **Utilities**: extended a `ComponentWrapper` map with a `nav` tag and a theming `borderRadius` utility ([#656](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/656))

### Bug fixes

- **Avatar**: set the photo image `alt` to an empty string so assistive technologies treat it as a decorative element and ignore it ([#624](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/624))
- **Button**: changed a loading spinner colour according to the design ([#630](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/630))
- **HeaderNeutral**: fixed a divider logic ([#603](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/603))
- **Slider**: passed a thumb index to slider thumb to correctly render thumb style ([#628](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/628))
- **TabsAdvanced** ([#626](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/626)):
  - fixed the incorrect cursor styles for tabs
  - adjusted a type for `item.name` to accept React.ReactNode
  - made the types `swapSession` and `editName` optional

### Documentation

- **Typography**: added a documentation [section](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Technical/FONTS.md) that covers font usage and troubleshooting
- **DataTable** (Storybook): refactored and enhanced the stories to ensure consistency with the UI kit
- **HeaderNeutral** (Storybook): enhanced the stories to ensure consistency with the UI kit

---

## 4.9.0 (2026-04-16)

### Feat

- **ApplicationNumber**: added `onCopyCallback` prop, switched from keydown to keyup for copying number ([#553](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/553))

- **EPO-DS-Icon-Font-V3 (Experimental)** ([#597](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/597)): implemented updates from `EPO-DS-Icon-Font-V3` releases [v0.6.0 - v0.8.0](https://git.epo.org/design-system/icon-library/releases):

  - added new icons: `approval_delegation` (with additional ligatures `general_authorisation`, `GENA`), `insert_content`, `insert_document_number`, `insert_document_reference`, `insert_reference`, `insert_to_cursor`, `insert_to_section`, `stamp`, `zoom_in_alt`, `zoom_out_alt`, `save_zoom_alt`, `plus` (analog `add`), `minus` (analog `remove`)

- **HeaderNeutral**: extended utility buttons functionality by adding `disableDefaultBehavior` property ([#622](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/622))
- **Link**: added configurable link `isUnderlined` prop and new CSS utility classes ([#519](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/519))

- **Panel** ([#555](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/555)):

  - fixed header title truncation — `headerEllipsis` property now works correctly
  - slightly changed Panel header height for both sizes due to padding and line-height adjustments (matches [Figma specs](https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=1167-1422&p=f&m=dev))
  - refactored `phantom` theme: removed separator between header and content for expanded panel (separator moved to bottom, next to the content); removed panel content `top`, `left`, `right` padding
  - added new property `hasTreeViewLine` to support TreeView inside panels (works only with `phantom` theme)

- **Sidebar** ([#578](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/578)):

  - added a `subComponentsOverrides` prop to override the sidebar's split item sub-components (v3 PR [#206](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/206)):
    - added `splitButtonOverrides` prop to override the chevron trigger that opens a sub-menu
    - added `buttonWidthOverrides` prop to override the width of the split buttons
  - updated keyboard navigation and styles of the sidebar's split items (v3 PR [#107](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/107)):
    - implemented new sidebar keyboard navigation options: when an entire item is focused, press `Right arrow` to open sub-items and `Space` to trigger main action

### Bug fixes

- **Checkbox**: fixed internal props leaking to the DOM when `children` (label) is provided, causing React console warnings ([#627](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/627))

- **Feedback** ([#575](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/575)):

  - replaced hardcoded spacing values with the DS variables:

    - for the icon, updated right margin to `s` (instead of 10 px)
    - for the icon, updated size to `small` (24px)
    - for the link, updated horizontal margin to `s` (instead of `s2`)

  - aligment: "Container" layer aligned to top instead of center

- **FileNumberInput**: addressed sonarqube issues and improved code quality ([#623](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/623))

- **Input**: fixed font size of input type "mini" from 12 px to 14 px ([#619](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/619))

- **Sidebar** ([#578](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/578)):

  - updated keyboard navigation and styles of the sidebar's split items (v3 PR [#107](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/107)):
    - added missing keyboard navigation in sub-items of sidebar split navigation items
    - fixed a lost focus once the sidebar **Expand** button was selected
    - fixed a bug that prevented a tooltip from hiding automatically
  - deprecated properties:
    - `icononly: string` in favor of `iconOnly: boolean`
    - `isactive: string` in favor of `isActive: boolean`

- **Spacings** ([#571](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/571)): replaced hardcoded values with the DS variables:

  - **FormControl**:
    - updated bottom margin to `m` (instead of 16 px) - for the whole component
    - updated top margin to `s` (instead of 8 px) and bottom margin to `xs2` (instead of 5 px) - for the label
    - updated top margin to `xs2` (instead of 5 px) and bottom margin to `s` (instead of 8 px) - for the caption
  - **Input**: set input right padding to `s`
  - _variables legend_:
    - the `xs2` spacing equals 4 px for all the viewports
    - the `s` spacing equals 7 px for <1600 px and 8 px for >1600 px viewports
    - the `m` spacing equals 14 px for <1600 px and 16 px for >1600 px viewports

- **TreeView**: address SonarQube issues and improve code quality ([#599](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/599))

### Documentation

- **Panel** (Storybook):

  - added stories: **Panel/Patterns/Tree View Panels**; **Panel/Patterns/Nested Panels** (replaces **Panel/Patterns/Accordion/Ansera Accordion**).

  - removed stories: **Panel/Patterns/Accordion/Ansera Accordion**; **Panel/Variants/Editable Header**; **Panel/Variants/Overlay**; **Panel/Theme And Layout/Animation**.

---

## 4.8.0 (2026-03-05)

### Feat

- **Aside** ([#496](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/496)):

  - improved orientation support. By using `orientation : "left" | "right"`, now you can:
    - place the component to the right
    - use both left and right sidebar layouts on the same page
  - enhanced controlled mode support:
    - added `expanded` prop to control open/closed state for the existing uncontrolled `defaultIsExpanded`
    - added `pinned` prop to control the pinned state for the existing uncontrolled `pinMode`
    - added `sizeIndex` prop to control the active size index for the existing uncontrolled `defaultSizeIndex`
  - added `maximumOverlayWidth` prop that defines the overlay's maximum resizable width
  - added resize callbacks `onDragging` and `onKeyDownResize`
  - **breaking changes**: updated signatures to improve maintainability:
    - updated to `onClose({ event, isOpen })` instead of `onClose({ isOpen: boolean & event })`
    - updated to `onPinModeChanged({ event, isPinned })` instead of `onPinModeChanged(event, isPinned)`
    - updated to `onSizeChanged({ event, selectedIndex })` instead of `onSizeChanged(event, selectedIndex)`

- **FloatingUI** ([#536](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/536), [original DS v3 PR](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/196)):

  - enhanced the control over the component to prevent the styles from breaking in the MFE applications:
    - added a possibility to override `root` for `FloatingPortal` component via `portalRoot` prop
    - added a container wrapper `ulListWrapperStyles` to the list items and style overrides for it
  - updated overrides syntax for style overrides
  - re-exported popular types from the `index.ts`

- **HeaderNeutral**: added `sideCanvasProps` to enable managing drawer focus lock ([#588](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/588))
- **Tag**: added `onActionKeyDown` prop to handle keydown event on the action button tag ([#528](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/528))

### Bug fixes

- **DossierInput**: deprecated `DossierInput` component in favour of `FileNumberInput` as its substitute ([#584](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/584))
- **SideCanvas**: added ability to lock focus ([#498](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/498))
- **Datepicker**: fixed an issue when date picker didn't open after selecting an icon by extending `onClick` focus and adding `clickableIcon` prop whole input ([#561)](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/561))
- **DropdownButton**: added optional `separator` prop to the `item` type to prevent errors when rendering a separator between the items ([#573](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/573), [original DS v3 PR](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/203/files))
- **Link**: fixed global styles issue for the link icon ([#585](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/585))
- **Checkbox**: fixed the padding of the label when it's placed to the left of the checkbox ([#569](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/569))

### Documentation

- **Drafter product patterns** (Storybook): updated the **Insert Clause Pattern** story:
  - added labels and attributes to buttons and icons to ensure compliance with accessibility guidelines and proper announcements for screen reader users
  - disabled keyboard navigation using `Tab` key in card list focus group. Navigation is now restricted to the arrow keys only, consistent with the list behaviour
- **Card** (Storybook): updated the **Patterns/Insert Card** story:
  - added labels and attributes to buttons and icons
  - changed card header to h3
  - added tooltips to buttons
- **Utilities** (Storybook): updated the **Example** story with additional columns type, group and status
- **Layout** (Storybook): cleaned up the **Examples** sub-stories and added **Columns** stories with different use cases

---

## 4.7.0 (2026-02-04)

### Feat

- **CSS utilities** ([#526](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/526)):
  - added new utility stylesheets (available also from main utility stylesheet): a11y, z-index, interactions (cursor, zoom and user-selecting)
  - updated shadow utility with DS elevations
- **HeaderNeutral** ([#483](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/483)):
  - added divider between sidebar button and app logo
  - changed icon wrapper size of app logo
- **FileUpload** ([#540](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/540)):
  - removed icon
  - updated variants
  - added corporate template
- **Header**: deprecated the legacy component ([#534](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/534))

### Bug fixes

- **Keyboard shortcut manager** ([#503](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/503)):
  - updated default shortcut to **Shift+F9** to open/close keyboard shortcut drawer
  - fixed issue with updating state for keys saved in `localStorage`
- **Grid** ([#478](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/478)):
  - updated `.container` margin for the corresponding responsive breakpoints
  - adjusted column gutter for different types of columns and set it to 24 px for all
  - cleaned up unused CSS variables
- **Breadcrumbs**: added custom navigation handler to support navigation links and perform smooth router navigation ([#520](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/520))
- **Slider** ([#518](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/518)):
  - added support for **Home** and **End** keys
  - addressed accessibility issues:
    - updated styles and behaviour in disabled mode
    - removed default `aria-label` values
    - updated interactive area size
- **SplitButton**: fixed the overrides in `actionButtonProps` affecting text alignment, long-text behaviour and icon spacing ([#485](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/485), v3 PR [#150](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/150))
- **ApplicationNumber** ([#500](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/500)):
  - added border radius when no language is selected
  - fixed z-index on tooltip
- **TreeView** ([#506](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/506)):
  - removed different colour for selected parent node
  - standardised the colour for parent and child node

### Documentation

- **Grid** (Storybook): updated the **Layout/Grid** story with a link to the Flex grid page of our website
- **Breadcrumbs** (Storybook): added the **Breadcrumbs/Variants/EventHandler** story with the custom navigation handler

---

## 4.6.0 (2025-12-22)

### Feat

- **AppSwitcherWrapper**: added smart wrapper component that transforms raw API payloads into the `ProjectData[]` format expected by the underlying `AppSwitcher` component ([#472](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/472), [README](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Components/AppSwitcherWrapper/README.md)).
- **Dropdown** ([#444](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/444)):
  - deprecated `Dropdown` component and its exports in favor of `Select` as its substitute,
  - updated the migration guide,
  - fixed component's imports,
  - utilized `Select` instead of `Dropdown` in the stories,
  - deprecated component props in favor of more consistent naming:
    - `dropdownTopElement` → use `selectTopElement` instead,
    - `dropdownBottomElement` → use `selectBottomElement` instead,
    - `DropdownContainerStyle` → use `selectStylesOverrides.DropdownContainer` instead,
    - `DropdownStyle` → use `selectStylesOverrides.Dropdown` instead.
- **FileNumberInput**:
  - Added controlled component support:
    - added props: `value` and `onChange` (for controlled behavior), preserveInputOnBlur (keep input value on popover close);
    - added `useSetInputValue` custom hook for handling the controlled/uncontrolled component state ([#489](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/489)).
  - Added new prop `ariaLabel` and marked prop `arialLabel` as deprecated ([#412](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/412)).
- **FloatingUI** ([#476](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/476)) synchronized changes from Design System v3:
  - added FloatingFocusManager overrides ([v3 PR](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/180)),
  - improved FloatingListMenu compoment and its responsiveness, add props - `onRefsReady` and `anchorEl` ([v3 PR](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/136)).

### Bug fixes

- **Breadcrumbs**: fixed when prop `collapsePopover` is true to show the correctly collapsed items ([#422](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/422)).
- **Button**: fixed improper buttons color scheme on inverted theme ([#413](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/413)).
- **ButtonGroup**: fixed typo in stories: `beha**r**viours` -> `behaviours` ([#412](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/412)).
- **Checkbox**: fixed keyboard navigation to check value by using `Enter` ([#462](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/462/)).
- **CSS Utilities**: added missing inset preset utility classes to `util-spacing.min.css` ([#492](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/492)).
- **DropdownButton**: fixed typo in stories: `beha**r**viours` -> `behaviours` ([#412](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/412)).
- **MIcon**: fixed small size according to UI-kit from `20px` to `18px` ([#501](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/501)).

### Documentation

- **Checkbox** (Storybook): fixed double focus in panel header in the story **Forms/Checkbox/Patterns/Nested Groups With Panels**.
- **DataTable** (Storybook): added stories **DataTable/Edit** and **Information/DataTable/ThemeAndLayout/Hover** with row cell edit support and double hover on cell.
- **Feedback** (Storybook): updated story **Overlays/Feedback/Playground Lite** so that the title is moved to the tooltip by default.
- **RadioGroup** (Storybook): added story **Forms/RadioGroup/Nested Checkboxes Group** for a complex nested combination of radioGroups and checkboxes.
- **Tanstack table** (Storybook): added story with resizable columns **Experimental/Tanstack/Resizable Sortable Table**.

---

## 4.5.0 (2025-11-03)

### Feat

- **Dialog**: add new prop that applies overrides to the dialog header: `headerProps` ([#436](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/436)).
- **EPO-DS-Icon-Font-V3 (Experimental)** ([#429](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/429)): implemented updates from `EPO-DS-Icon-Font-V3` releases [v0.4.0 - v0.5.0](https://git.epo.org/design-system/icon-library/releases):

  - added new icons: `BoA_logo`, `search_overview_logo`, `eDrex_logo`, `format_list_nested`, `legal_numbering`;
  - updated icon `ansera_logo`;
  - added `@epo/epods-react-components/lib/CSS/iconography-full.min.css` - css rules that supports both `EPO-DS-Custom-Icon-Font-V2` and `EPO-DS-Icon-Font-V3` icon fonts (see [docs](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Pages/Documentation/markdown/Technical/ICONOGRAPHY_V3.md#conventions-and-abbreviations)) to the `base-host.min.css` and `base-guest.min.css`.

- **Splitter**: extended overrides for the Splitter `gutter` ([#434](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/434)).

### Bug Fixes

- **FormControl**: fixed bug when form control rendered the label wrapper in DOM even when label prop was not passed as argument ([#437](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/437)).
- **Link**: added inheritance for the link icon colour ([#399](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/399), v3 PR [#149](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/149)).
- **Paginator**: fix reported Paginator accessibility issues ([#417](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/417)).
- **Select**: fixed component crash when `highlightedSearch` is enabled ([#421](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/421)).

### Documentation

- **Card** (Storybook): added story **Information/Card/Patterns/Insertcard** with custom layout, copy icon and expand button.
- **Dialog** (Storybook): added story **Overlays/Dialog/Patterns/Custom Header** with a custom header bottom border implementation using a new prop.
- **Product Patterns** (Storybook): added story **ProductPatterns/Drafter/InsertClausePattern** with a custom pattern of Clause Panel for Drafter, main features: `InsertCards` filtering, navigation, highlighting text, and displaying different types of content, should mainly be used to maintain InsertCard lists.
- **Splitter** (Storybook): added story **Navigation/Splitter/Patterns/Custom Keyboard Navigation** with custom keyboard navigation.

#

## 4.4.0 (2025-09-22)

### Feat Changes

- **Floating UI** ([#348](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/commit/8f62270ee810bb06e5365849dbfc72d9a74782b8)):
  - transfered Floating UI improvements from DS v3 (v3 PR [#88](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/88));
  - adjusted closing logic; now the menu closes if we click on item with no sub-items in the `FloatingDropdownMenu` component;
  - added union type to correctly support `separator` items;
  - added the option to disable portal rendering.

### Bug Fixes

- **Application number**: fixed invalid semantics for phase and language ([#307](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/commit/ef26c855e77c96b385ac4b7d940ab170f1fea95e), similar change in v3 PR: [#77](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/77)).

- **FloatingUI**:

  - added `overrides` prop to the `FloatingDropdownMenu` to be able to override parts of the Floating UI ([#347](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/commit/5ffc6474cf4cf299c01610cf0145ec0ecec2fc6d));
  - modified the styles overrides; now some styles accept object and the callback function with `item` parameter ([#347](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/commit/5ffc6474cf4cf299c01610cf0145ec0ecec2fc6d));
  - updated `buttonComponent` prop to accept a callback function for the `FloatingDropdownMenu` component ([#361](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/commit/33d5453c51fc47ea7c5af369d6b7714c68b76232));
  - updated `RootMenuContext` to store the opened menu state in `FloatingDropdownMenu` component ([#361](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/commit/33d5453c51fc47ea7c5af369d6b7714c68b76232)).

- **Paginator**:
  - removed hardcoded `rowsPerPageOptions` value, make it customizable ([#402](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/commit/3e504da2cfe3cdb5e2fb16f2dcc5ce83615773a9));
  - added `rowsPerPageDropdownLabel` prop to customize dropdown label text for `ButtonsItemsGoToCorporate` template ([#402](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/commit/3e504da2cfe3cdb5e2fb16f2dcc5ce83615773a9));
  - fixed the dropdown a11y issue by adding the `aria-label` to the trigger dropdown HTML element ([#404](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/commit/df5f867c7a9e68077718377b7f6593edac894c28)).

#

## 4.3.0 (2025-08-05)

### Feat

- **HeaderNeutral**: implemented improvements from DS v3 ([#319](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/319), v3 PRs: [#48](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/48), [#67](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/67)):

  - added optional elements for title and close button of the side canvas;
  - added open/close state for sidebar button;
  - added AppSwitcher component rendered as a prop;
  - added custom tooltips for utility buttons;
  - added open/close tooltips and sidebar persistent state when the component is loaded.

- **TabsAdvanced**: implemented improvements from DS v3 ([#352](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/352), v3 PR [#66](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/66)):

  - added a new prop, dropdownStylesOverrides for customizing different dropdown menus within the TabsAdvanced component;
  - the dot menu can now be activated using the `Space` key.

- **EPO-DS-Icon-Font-V3 (Experimental)** ([#375](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/375)):

  - added icon font base64 in formats ttf and woff2 `EPO-DS-Icon-Font-V3` [v0.3.1](https://git.epo.org/design-system/icon-library/releases);
  - added new icons: `edit_square`, `edit_square_outline`, `ai_stars`.

- **AppSwitcher**: implemented improvements from DS v3 ([#377](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/377), v3 PR [#65](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/65)):
  - added `target` and `useExternalNavigation` props to the application entity. The target prop `self` allows opening the application on the same browser tab (not SPA-optimized, the default browser transition). The `useExternalNavigation` prop disables the default anchor tag behavior, and the navigation can be customized with hooks for different navigation systems (e.g. React-Router, NextJS App Router) in the `eventHandlers` (onClick, onKeyDown (Enter key)).

### Bug Fixes

- **SplitButton**: updated `onClickActionButton` prop to pass the event up to the parent component and added an optional prop stopPropagation for event bubbling handling ([#350](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/350), v3 PR [#106](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/106)).

- **DropdownButton**: added an optional prop `stopPropagation` for event bubbling handling ([#350](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/350), v3 PR [#106](https://git.epo.org/design-system/ds_epoDesignSystemComponents/pull/106)).

- **ApplicationNumber** ([#351](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/351)):

  - fixed border radius when no phase, border colors;
  - added title attribute on language when fullname is specified in `languageProps`.

- **DrupalWrapper**:

  - changed `BASE_URL` constant from the hardcoded value to `window.location.origin` for the correct navigation; renamed `New home` tab to `Home` ([#356](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/356));
  - fixed incorrect text color on sidebar items hover ([#365](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/365)).

- **FileUpload**: fixed error message and uploaded files list styles ([#381](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/381)).

#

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
