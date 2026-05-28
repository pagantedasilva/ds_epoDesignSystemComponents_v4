### Link

## Design

For the UX design behind the `Link` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=2129-40778&t=xmbos98ogkAQEY8T-0).

---

## Features

The `Link` component is used to render navigational or actionable text links.  
It supports different visual sizes, color variants, and optional icons positioned before the text.

The component can be customized with a ligature or node-based icon when the `hasIcon` flag is enabled.  
It’s designed for flexibility within navigation bars, lists, or content blocks.

---

## Props

Below are the primary props available for the `Link` component:

| Property  | Type                                                                           | Default     | Description                                                                                    | Note                         |
| --------- | ------------------------------------------------------------------------------ | ----------- | ---------------------------------------------------------------------------------------------- | ---------------------------- |
| `size`    | `"small" \| "default"`                                                         | `"default"` | Defines the visual size of the link. The `small` variant renders a more compact version.       |                              |
| `color`   | `"default" \| "inverted"`                                                      | `"default"` | Determines the color variant of the link. Use `"inverted"` for dark or colored backgrounds.    | Available from version 4.2.0 |
| `hasIcon` | `"before" \| "list"`                                                           | `undefined` | Determines if and where the icon is rendered: before the text or in a list-style layout.       |                              |
| `icon`    | `React.ReactNode`                                                              | `undefined` | The icon to display if `hasIcon` is provided. Can be a ligature, SVG, or React node.           |                              |
| ...       | All other props from `BaseLinkProps`, except `size`, `iconBefore`, `iconAfter` | -           | Inherits standard link properties such as `href`, `target`, `rel`, etc., from `BaseLinkProps`. |                              |

---

## Accessibility (A11y) Guidelines

The `Link` component supports various accessibility features.  
To ensure a11y compliance, follow these best practices when using it.

### Required props for A11y

| Property     | Type     | Description                                                         |
| ------------ | -------- | ------------------------------------------------------------------- |
| `aria-label` | `string` | Describe the link purpose, especially when it contains only an icon |
| `title`      | `string` | Tooltip and assistive info – adds redundant context for all users   |
| `role`       | `string` | Use `"link"` if not using native `<a>` tag or no `href` is provided |

---

## Recommended Usage

### 1. Inline Link

```tsx
<Link href="https://inline-example.com" aria-label="Open Example site" title="Opens Example site in the same tab">
  Visit Example
</Link>
```

### 2. Link with Icon Before

```tsx
<Link
  href="https://external.com"
  hasIcon="before"
  icon="open_in_new"
  target="_blank"
  aria-label="Open External site (opens in a new tab)"
  title="External site – opens in a new tab"
/>
```

### 3. Link in List Mode

```tsx
<Link href="/search-results" hasIcon="list" icon="check" aria-label="Search results" title="Search Results" />
```

### 4. Link with inverted color

```tsx
<Link href="/search-results" color="inverted" aria-label="Search results" title="Search Results" />
```

> Note. If the link is visually only an icon (no `children` provided), always provide an `aria-label` prop.
