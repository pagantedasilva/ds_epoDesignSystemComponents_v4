# @epo/epods-react-components-corporate (according to [UI-kit v2](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=0-1&p=f&t=WVpRorkvzMjrF6DI-0))

## The [Corporate Storybook](https://designsystem.apps.epo.org/storybook/corporate/4/)

Enforced usage of version-specific aliases for `@epo/epods-react-components-corporate` to comply with EPO Google Artifact Registry (GAR) retention policy.
All consumers `@epo/epods-react-components-corporate` starting from version 4 must install the package using an alias that targets the appropriate major version:

```
  npm install @epo/epods-react-components-corporate@npm:@epo/epods-react-components-corporate-v4@^4.3.0
```

Please update your package.json accordingly.

> ⚠️ **IMPORTANT!**
> Omitting the alias may result in incorrect version resolution or package unavailability due to GAR cleanup routines.

## 4.3.0 (2026-08-04)

### Feat

- **Tabs**: introduced a new component that allows quick navigation between a small number of equally important views ([README](../packages/lib-epods-react-components-corporate/src/Components/Tabs/README.md))
- **TextArea**: introduced a new component that captures multiline user text input ([README](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Textarea/README.md))
- **EventSummary**: introduced a new pattern that shows an overview of the most crucial event information ([#688](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/688))
- **Breadcrumbs**: enabled a custom navigation handler via `onNavigate` prop ([#781](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/781))

### Bug fixes

- **Filter**: fixed a circular dependency ([#698](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/698))
- **Carousel**: fixed the styles ([#700](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/700))
- **Checkbox**: fixed an issue where a label positioned to the left of a checkbox had incorrect padding ([#709](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/709))
- **Typography**: updated the viewport breakpoint from L to XL for changing the `font-size` and `line-height` CSS variables of `h1`–`h4` to align with Figma ([#784](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/784))

---

## 4.3.0-rc.0 (2026-05-28)

### Feat

- **CarouselHero**: introduced a new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/5a38c829454363baf73cc3027377a4c79b08cb32/packages/lib-epods-react-components-corporate/src/Components/CarouselHero/README.md))
- **Cookies**: introduced a new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Cookies/README.md))
- **Cover**: introduced a new pattern ([#566](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/566))
- **MegaMenu**: improved a [keyboard navigation](https://www.figma.com/design/SjiKRKRgGWoZQ2soQsbICW/Components-documentation-workspace?node-id=2520-109857&m=dev) ([#605](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/605)):
  - added an arrow key navigation on whole list items for desktop and mobile
  - made more items focusable
  - added the focus groups, tab order and `ESC` handlers
  - fixed the minor accessibility bugs both in package and Storybook
- **CorporateHeader**: implemented the minor accessibility and keyboard navigation improvements ([#605](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/605))
- **Link** ([#443](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/443)):
  - refactored a component
  - added a `color` prop for inverted colour support
- **CategoryLabel**: added a [`position`](../packages/lib-epods-react-components-corporate/src/Components/CategoryLabel/README.md#props) prop to enable quickly aligning a component to the left or right ([#666](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/666))

### Bug fixes

- **Breadcrumbs**: truncated a long title of a breadcrumbs' last item ([#583](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/583))
- **FormControl** ([#635](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/635)):
  - changed a label top margin from `4px` to `0px`
  - changed a container bottom margin from `16px` to `0px`
- **CSS**: fixed the selectors order to apply correct components styles in the shadow DOM ([#660](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/660))

---

## 4.2.0-rc.1 (2026-03-11)

### Feat

- **FileUpload**: introduced a new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/tree/develop/packages/lib-epods-react-components-corporate/src/Components/FileUpload#fileupload))
- **Select**: introduced a new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Select/README.md#select))
- **EventDate**: introduced a new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/tree/develop/packages/lib-epods-react-components-corporate/src/Components/EventDate#eventdate))
- **TableOfContents**: introduced a new component that displays hierarchical navigation structures ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/tree/develop/packages/lib-epods-react-components-corporate/src/Components/TableOfContents/README.md))

- **SearchField**: added a clear function and icon so the users can remove entered input with a single click ([#532](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/532))

### Bug fixes

- **Grid** ([#572](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/572)):

  - updated grid gutter and `.container` margin for the corresponding breakpoints
  - fixed the columns' responsive behaviour

- **Button**: updated paddings ([#486](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/486)):
  - for large buttons, horizontal paddings are now 16 px (instead of 18 px), vertical - 12 px (instead of 14 px)
  - for medium and small buttons, horizontal paddings are now 8 px (instead of 12 px)

### Documentation

- **DropdownButton** (Storybook): added **Sorting** pattern story that shows how to implement a sorting functionality by utilising a `DropdownButton` component
- **Filter** (Storybook): fixed incorrect parent checkbox behaviour for multi-level filter in **Playground Lite** story

---

## 4.2.0-rc.0 (2025-12-22)

### Feat

- **Carousel Simple**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/tree/develop/packages/lib-epods-react-components-corporate/src/Components/Carousel#carousel)).
- **CategoryLabel**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/tree/develop/packages/lib-epods-react-components-corporate/src/Components/CategoryLabel#categoryLabel)).
- **Corporate Header** ([#464](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/464)):
  - improved component accessibility;
  - added a scrollbar to the mobile header menu container.
- **Mega Menu** ([#464](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/464)):
  - added an active state color to menu items to indicate selected items;
  - added a close button;
  - refactored and improved the desktop layout: added a root container, centered the entire menu consistently, ensured all columns shrink uniformly with equal width.
- **Notification** ([#445](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/445)):
  - increased the icon's customizability, `iconProps` and `customIcon` props were added,
  - added a Storybook story `Overlays\Notification\Custom Content\Custom Icon` - to demonstrate the custom icon functionality.
- **SnackBar**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/tree/develop/packages/lib-epods-react-components-corporate/src/Components/Snackbar#snackbar)).
- **Switch**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Switch/README.md#switch)).

### Bug fixes

- **Button**:
  - updated usage of incorrect `aria-label` attributes in examples. Updated to real labels like `"Close"`, `"Remove"` instead of `"action_name"` ([#439](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/439)).
  - change minimal button hover state color according to the updated designs ([figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=4726-2279&m=dev), [#487](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/487)).
- **Corporate Header**: fixed alignments and paddings in the mobile header layout ([#464](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/464)).
- **Input**: updated styles for input type `password`, visibility toggle icon styles were changed ([#410](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/410)).
- **Filter**: added i18n support, default `en` locale object, support for the list overrides, and support for the checkbox overrides ([#419](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/419)).
- **Mega Menu** ([#464](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/464)):
  - fixed alignments and paddings,
  - fixed the visited link color in menu items (removed default anchor blue).

---

## 4.1.0 (2025-09-29)

### Features

- **Badge**: updated component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Badge/README.md)).
- **Breadcrumbs**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Breadcrumbs/README.md)).
- **Button** ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Button/README.md)):
  - updated `iconBefore` and `iconAfter` props to accept `ReactNode` in addition to string icon names, allowing for custom icon elements;
  - added `first` and `last` options to the `shape` prop;
  - implemented standard focus styling using the updated `focusRing`.
- **Checkbox** new component.
- **Chip**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Chip/README.md)).
- **CorporateHeader**: a composite component, which includes subcomponents `CorporateHeaderLogoSection`, `CorporateHeaderSearch`, `CorporateHeaderHamburgerButton`, `CorporateHeaderRootBorderBottom` and a mobile layout as sidebar menu.
- **Dropdown**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Dropdown/README.md))
- **DropdownButton**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/DropdownButton/README.md))

- **Filter**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Filter/README.md)).
- **Footer**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Footer/README.md)).
- **FormCorntrol** and **Input**: new components [readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Input/README.md)).
- **IconButton**: a wrapper for `Button` component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/IconButton/README.md)).
- **Link**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Link/README.md)).
- **MegaMenu**: new component was added for the Header web apps navigation, displaying the navigational menu (max 3 levels), exported as separate components for desktop and mobile layouts.
- **ModalDialog**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/ModalDialog/README.md)).
- **Notification**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Notification/README.md)).
- **Paginator**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Paginator/README.md)).
- **Panel** & **Accordion**: new components ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Panel/README.md)).
- **Popover**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Popover/README.md)).
- **Profile**: a `DropdownButton` pattern.
- **Radio** & **RadioGroup**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Radio/README.md)).
- **SearchField**: new component ([#308](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/303/commits/e6136ded199de2dda1d952a58d848cdd58c2e74e)).
- **Skeleton**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Skeleton/README.md)).
- **Tooltip**: new component ([readme](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components-corporate/src/Components/Tooltip/README.md)).
- **CSS stylesheets**: added essential neutral CSS stylesheets to the corporate bundle ([#390](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/303/commits/2120e1bdb6b9351b325671391daa08d8ac0c5cc7)).
- **Grid**: updated breakpoints for corporate layout.
