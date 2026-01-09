# Corporate Header Components

A collection of reusable components for building the corporate header in the DS.  
The component provides a flexible structure that supports both desktop and mobile layouts, including logo section, search, hamburger menu, adaptive item visibility, and a fully accessible mobile menu system.

---

# CorporateHeader

## Import

```ts
import { CorporateHeader } from '@epo/epods-react-components-corporate/lib/CorporateHeader';
```

## Description

`CorporateHeader` is a container component that provides the structural foundation for building header layouts.  
It renders child components and provides context for interaction and state management.

The library includes a set of ready-to-use subcomponents:

- CorporateHeaderLogoSection
- CorporateHeaderSearch
- CorporateHeaderHamburgerButton
- HideInItems
- MobileHeaderSectionItems
- MobileMenuLayout

Individual imports:

```ts
import {
  CorporateHeaderLogoSection,
  CorporateHeaderSearch,
  CorporateHeaderHamburgerButton,
  HideInItems,
  MobileHeaderSectionItems,
  MobileMenuLayout,
} from '@epo/epods-react-components-corporate/lib/CorporateHeader';
```

---

# CorporateHeaderLogoSection

## Description

`CorporateHeaderLogoSection` renders the logo area of the header.  
It supports:

- Dynamic resizing (depending on scroll or menu state)
- Optional title
- Click handlers for both logo and title
- Custom children
- Style overrides

**Important:** Must be used inside `CorporateHeaderFunctionalProvider`.

## Props

| Name         | Type                            | Default | Description                            |
| ------------ | ------------------------------- | ------- | -------------------------------------- |
| children     | React.ReactNode                 | —       | Custom content inside the logo section |
| title        | string                          | —       | Title text displayed next to the logo  |
| logoLabel    | string                          | —       | ARIA label for the logo                |
| onClick      | () => void                      | —       | Logo click handler                     |
| onTitleClick | () => void                      | —       | Title click handler                    |
| className    | string                          | ''      | Additional className                   |
| overrides    | { style?: React.CSSProperties } | —       | Custom style overrides                 |
| ref          | ForwardedRef<HTMLElement>       | —       | Ref to the root container              |

---

# CorporateHeaderSearch

## Description

A dual-mode search component for the header:

- overlay (desktop)
- inline (mobile)

Supports:

- Controlled/uncontrolled active state
- Dropdown selector
- Search callbacks
- Custom labels and overrides

## Props

| Name                      | Type                                                                           | Default  | Description                     |
| ------------------------- | ------------------------------------------------------------------------------ | -------- | ------------------------------- |
| placeholder               | string                                                                         | —        | Input placeholder               |
| onSearchEnter             | (params: { inputValue: string; selectorValue?: DropdownSelectorOptionObject }) | —        | Fired when search is executed   |
| onInputChange             | (value: string) => void                                                        | —        | Fired on input change           |
| children                  | React.ReactNode                                                                | —        | DropdownSelectorOption elements |
| className                 | string                                                                         | ''       | Additional className            |
| searchButtonLabel         | string                                                                         | 'Search' | ARIA label                      |
| variant                   | 'overlay' \| 'inline'                                                          | 'inline' | Search mode                     |
| isActive                  | boolean                                                                        | —        | Controlled active state         |
| onActiveChange            | (active: boolean) => void                                                      | —        | Fired when active state changes |
| dropdownSelectorOverrides | SelectOverrides                                                                | —        | Overrides for dropdown selector |
| ref                       | ForwardedRef<HTMLElement>                                                      | —        | Ref to container                |

---

# CorporateHeaderHamburgerButton

## Description

Renders a hamburger button for mobile and responsive layouts.

## Props

| Name      | Type                            | Description                  |
| --------- | ------------------------------- | ---------------------------- |
| onClick   | () => void                      | Click handler                |
| ariaLabel | string                          | ARIA label for accessibility |
| ref       | ForwardedRef<HTMLButtonElement> | Forwarded ref                |

---

# HideInItems

## Description

A wrapper used to hide specific header items on smaller screens.

---

# MobileHeaderSectionItems

## Description

Used to declare elements that appear inside the mobile header section within the mobile menu layout.

---

# MobileMenuLayout

## Description

Manages the full mobile navigation drawer.  
It provides:

1. **Dynamic view rendering** using the `view` prop
2. **Accessible focus trap** when opened
3. **Header actions** (Home, Close, extra items)
4. **Support for <MobileHeaderSectionItems>** passed as children

---

## Import

```ts
import { MobileMenuLayout } from '@epo/epods-react-components-corporate/lib/CorporateHeader';
```

## Props

| Prop     | Type                                 | Required | Description                               |
| -------- | ------------------------------------ | -------- | ----------------------------------------- |
| isOpen   | boolean                              | ✓        | Whether menu is open                      |
| view     | EMobileView                          | ✓        | Current view                              |
| onClose  | () => void                           | ✓        | Close handler                             |
| onHome   | () => void                           | ✓        | Navigate to root view                     |
| content  | Record<EMobileView, () => ReactNode> | ✓        | Content mapping                           |
| children | ReactNode                            | ✗        | Usually contains MobileHeaderSectionItems |

---

## Example

```tsx
import {
  MobileMenuLayout,
  MobileHeaderSectionItems,
  EMobileView,
} from '@epo/epods-react-components-corporate/lib/CorporateHeader';

export function Example() {
  const [isOpen, setOpen] = useState(false);
  const [view, setView] = useState(EMobileView.Root);

  return (
    <MobileMenuLayout
      isOpen={isOpen}
      view={view}
      onHome={() => setView(EMobileView.Root)}
      onClose={() => setOpen(false)}
      content={{
        root: () => <RootContent />,
        megaMenu: () => <MegaMenuContent />,
        language: () => <LanguageSelector />,
      }}
    >
      <MobileHeaderSectionItems>
        <span>Custom header items</span>
      </MobileHeaderSectionItems>
    </MobileMenuLayout>
  );
}
```
