# Breadcrumbs

## Design

For the UX design behind the `Breadcrumbs` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=5823-2063&m=dev).

## Features

The `Breadcrumbs` component is a type of secondary navigation scheme that shows the user’s location in a website or web app.

## Props

Below are the primary props available for the `Breadcrumbs` component:

| Property           | Type      | Default | Description                                                                           |
| ------------------ | --------- | ------- | ------------------------------------------------------------------------------------- |
| `collapse`         | `boolean` | `false` | On a mobile viewport should be set to `true`, on desktop it should be set to `false`. |
| `uncollapsedItems` | `number`  | `2`     | How many items to collapse if `collapse` attribute is set to `true`.                  |

All other props from `BreadcrumbsProps`, except `collapsePopover` - Inherits standard link properties such as href, target, rel, etc., from BaseLinkProps.

---

## Accessibility (A11y) Guidelines

The `Breadcrumbs` component inherits accessibility features from the Neutral `Breadcrumbs` component.

- `nav` Element with an `aria-label="Breadcrumbs navigation"`.
- Use of an Ordered List `ol`.

---

## Recommended Usage

### 1. Desktop viewport Breadcrumbs.

```tsx
<Breadcrumbs
  collapse={false}
  items={[
    {
      href: 'javascript:void(0)',
      label: 'Home',
      home: true,
    },
    {
      href: 'javascript:void(0)',
      label: 'Services',
    },
    {
      href: 'javascript:void(0)',
      label: 'Technologies',
    },
    {
      href: 'javascript:void(0)',
      label: 'Prices',
    },
    {
      href: 'javascript:void(0)',
      label: 'Offers',
    },
    {
      label: 'Current',
    },
  ]}
></Breadcrumbs>
```

### 2. Mobile viewport Breadcrumbs.

```tsx
<Breadcrumbs
  collapse={true}
  uncollapsedItems={2}
  items={[
    {
      href: 'javascript:void(0)',
      label: 'Home',
      home: true,
    },
    {
      href: 'javascript:void(0)',
      label: 'Services',
    },
    {
      href: 'javascript:void(0)',
      label: 'Technologies',
    },
    {
      href: 'javascript:void(0)',
      label: 'Prices',
    },
    {
      href: 'javascript:void(0)',
      label: 'Offers',
    },
    {
      label: 'Current',
    },
  ]}
></Breadcrumbs>
```

### 3. Breadcrumbs with truncated text.

```tsx
<Breadcrumbs
  {...args}
  collapse={false}
  items={[
    {
      href: 'javascript:void(0)',
      label: 'Home',
      home: true,
    },
    {
      href: 'javascript:void(0)',
      label: 'Searching for patents',
    },
    {
      href: 'javascript:void(0)',
      label: 'This is a very long text that should be truncated because it is longer than 150px',
    },
    {
      href: 'javascript:void(0)',
      label: 'Bibliographic coverage in Espacer',
    },
  ]}
></Breadcrumbs>
```
