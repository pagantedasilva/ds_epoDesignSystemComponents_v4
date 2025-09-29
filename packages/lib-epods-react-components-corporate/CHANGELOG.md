# @epo/epods-react-components-corporate (according to [UI-kit v2](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=0-1&p=f&t=WVpRorkvzMjrF6DI-0))

## The [Corporate Storybook](https://designsystem.apps.epo.org/storybook/corporate/4/)


Enforced usage of version-specific aliases for `@epo/epods-react-components-corporate` to comply with EPO Google Artifact Registry (GAR) retention policy.
All consumers `@epo/epods-react-components-corporate` starting from version 4 must install the package using an alias that targets the appropriate major version:

```
  npm install @epo/epods-react-components-corporate@npm:@epo/epods-react-components-corporate-v4@^4.1.0
```

Please update your package.json accordingly.

> ⚠️ **IMPORTANT!**
> Omitting the alias may result in incorrect version resolution or package unavailability due to GAR cleanup routines.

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
