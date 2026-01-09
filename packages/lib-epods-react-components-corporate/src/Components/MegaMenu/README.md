# MegaMenu Component

The `MegaMenu` component is a responsive, multi-level navigation menu
used for rendering complex hierarchical structures.\
It provides separate implementations for **Desktop** (three-level
expandable menu) and **Mobile** (drill-down navigation).

## Import

```tsx
import { MegaMenu } from '@epo/epods-react-components-corporate/lib/MegaMenu';
import { MobileMegaMenu } from '@epo/epods-react-components-corporate/lib/MegaMenu';
```

## Component Overview

### Desktop MegaMenu (`MegaMenuComponent`)

A three-level navigation panel:

- **Level 1**: main categories\
- **Level 2**: sub-categories\
- **Level 3**: additional nested items\
- Supports:\
  ✔ heading\
  ✔ custom classnames\
  ✔ dynamic column layout\
  ✔ in-focus placeholder container\
  ✔ close button callback\
  ✔ arbitrary React nodes

### Mobile MegaMenu (`MobileMegaMenu`)

A simpler **drill-down navigation**:

- Supports nesting
- Back button shows parent label
- Handles navigation using internal path state
- Uses the same item type (`TMegaMenuItem`)

## Usage Example --- Desktop

```tsx
<MegaMenuComponent
  items={menuItems}
  heading="Products"
  headingContainerClassname="menu-heading"
  containerClassname="mega-menu-container"
  inFocusContainer={<div>Select a category</div>}
  onClose={() => console.log('Closed')}
  level1ContainerClassname="lvl1"
  level2ContainerClassname="lvl2"
  level3ContainerClassname="lvl3"
/>
```

## 📱 Usage Example --- Mobile

```tsx
<MobileMegaMenu
  items={menuItems}
  heading="Menu"
  headingContainerClassname="mobile-heading"
  onRootBackClick={() => console.log('Go back root')}
/>
```

## Item Structure (`TMegaMenuItem`)

```ts
export type TMegaMenuItem = {
  id: number | string;
  className?: string;
  label?: string;
  reactNode?: ReactNode;
  subItems?: TMegaMenuItem[];
  link?: string;
};
```

## Props --- Desktop (`TMegaMenuProps`)

---

Prop Type Description

---

`heading` `ReactNode` Header text or JSX node

`headingContainerClassname` `string` Class for heading wrapper

`containerClassname` `string` Class for main container

`inFocusClassname` `string` Class for placeholder container

`inFocusContainer` `ReactNode` Placeholder when Level2/Level3 are
empty

`level1ContainerClassname` `string` Class for Level 1 column

`level2ContainerClassname` `string` Class for Level 2 column

`level3ContainerClassname` `string` Class for Level 3 column

`items` `TMegaMenuItem[]` Array of hierarchical menu items

`onClose` `() => void` Callback for close icon

---

## Props --- Mobile (`MobileMegaMenu`)

---

Prop Type Description

---

`items` `TMegaMenuItem[]` Root level items

`heading` `ReactNode` Top heading

`headingContainerClassname` `string` CSS class for heading

`onRootBackClick` `() => void` Back button callback for root level

---

## Example Menu Data

```ts
const menuItems: TMegaMenuItem[] = [
  {
    id: 1,
    label: 'Products',
    subItems: [
      {
        id: 'p1',
        label: 'Category A',
        subItems: [
          { id: 'p1-1', label: 'Item 1', link: '/item1' },
          { id: 'p1-2', label: 'Item 2', link: '/item2' },
        ],
      },
      {
        id: 'p2',
        label: 'Category B',
        link: '/category-b',
      },
    ],
  },
];
```

## Summary

The **MegaMenu** component provides:

- Fully responsive desktop and mobile versions\
- Flexible customization with classnames and custom nodes\
- Support for any nesting depth\
- Controlled navigation logic internally\
- Clean, extendable TypeScript typings
