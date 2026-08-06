# Tabs

## Design

For the UX design behind the `Tabs` component, please refer to the [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=43-38319&p=f&m=dev)

## Features

The `Tabs` component organises and allows navigation between groups of related content at the same level of hierarchy. It comes in two visual variants:

- **`Tabs`** - a standard horizontal tab bar with an animated active-tab underline indicator.
- **`ChipTabs`** - a chip/tag-based variant where each tab is rendered as a pill-shaped chip.

Both variants support:

- Overflow scrolling with left/right reveal arrows that appear automatically when the tab list overflows its container.
- Optional leading icons on individual tabs.
- Disabled state per tab or for the entire tab group.
- Controlled (`activeKey`) and uncontrolled (`initTab`) selection modes.

---

## Components

### `Tabs`

Standard tab navigation with an underline indicator below the active tab.

```tsx
import { Tabs } from '@epo/epods-react-components-corporate/lib/Components/Tabs';
import { Tab } from '@epo/epods-react-components-corporate/lib/Components/Tab';
```

### `ChipTabs`

Chip-style tab navigation. Each child must be a `ChipTab`.

```tsx
import { ChipTabs } from '@epo/epods-react-components-corporate/lib/Components/Tabs';
import { ChipTab } from '@epo/epods-react-components-corporate/lib/Components/Tab';
```

---

## Props

### `TabsProps` / `ChipTabsProps`

Both `Tabs` and `ChipTabs` accept the same set of props.

| Property          | Type                      | Default       | Description                                                              |
| ----------------- | ------------------------- | ------------- | ------------------------------------------------------------------------ |
| `children`        | `ReactNode`               | required      | A list of `Tab` (or `ChipTab`) components.                               |
| `activeKey`       | `string \| number`        | optional      | Controls the currently selected tab (controlled mode).                   |
| `initTab`         | `string \| number`        | `0`           | Sets the initially selected tab index (uncontrolled mode).               |
| `disabled`        | `boolean`                 | `false`       | Disables all tabs in the group.                                          |
| `onChange`        | `({ activeKey }) => void` | optional      | Callback fired when the selected tab changes.                            |
| `fill`            | `'fixed' \| 'intrinsic'`  | `'intrinsic'` | Whether tabs use the full available width or only their intrinsic width. |
| `activateOnFocus` | `boolean`                 | `false`       | If `true`, tabs are activated as soon as they receive keyboard focus.    |
| `renderAll`       | `boolean`                 | `false`       | Renders all tab panel content regardless of the active tab.              |
| `id`              | `string`                  | optional      | Sets the `id` attribute on the root element.                             |

### `TabProps`

Props for the `Tab` child component used inside `Tabs`.

| Property   | Type        | Default  | Description                                                                              |
| ---------- | ----------- | -------- | ---------------------------------------------------------------------------------------- |
| `title`    | `ReactNode` | required | The label shown in the tab button. Accepts text or any React element (e.g. text + icon). |
| `children` | `ReactNode` | optional | Content rendered in the tab panel when this tab is active.                               |
| `disabled` | `boolean`   | `false`  | Disables this individual tab.                                                            |

### `ChipTabProps`

Props for the `ChipTab` child component used inside `ChipTabs`. Extends `TabProps`.

| Property      | Type                                                                                                          | Default     | Description                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------- | ----------- | ----------------------------------------------------------- |
| `title`       | `ReactNode`                                                                                                   | required    | The label shown inside the chip.                            |
| `children`    | `ReactNode`                                                                                                   | optional    | Content rendered in the tab panel when this chip is active. |
| `disabled`    | `boolean`                                                                                                     | `false`     | Disables this individual chip tab.                          |
| `tagSize`     | `'mini' \| 'compact' \| 'default' \| 'large'`                                                                 | `'default'` | Size of the chip.                                           |
| `theme`       | `'indigo' \| 'cyan' \| 'blue-grey' \| 'outline' \| 'outline-indigo' \| 'outline-cyan' \| 'outline-blue-grey'` | optional    | Colour variant of the chip.                                 |
| `customColor` | `string`                                                                                                      | optional    | Custom background colour for the chip.                      |
| `textColor`   | `string`                                                                                                      | optional    | Custom text colour for the chip.                            |
| `hoverColor`  | `string`                                                                                                      | optional    | Custom hover background colour.                             |

---

## Recommended Usage

### 1. Basic tabs

```tsx
<Tabs>
  <Tab title="First">Content 1</Tab>
  <Tab title="Second">Content 2</Tab>
  <Tab title="Third">Content 3</Tab>
</Tabs>
```

### 2. Tabs with icons

Icons can be added to tab labels by passing a React element as the `title`.

```tsx
<Tabs>
  <Tab
    title={
      <>
        <MIcon icon="home" size="small" className="mr-xs" />
        Home
      </>
    }
  >
    Content 1
  </Tab>
  <Tab
    title={
      <>
        <MIcon icon="search" size="small" className="mr-xs" />
        Search
      </>
    }
  >
    Content 2
  </Tab>
</Tabs>
```

### 3. Default selected tab

Use `initTab` to open a specific tab on first render (zero-based index).

```tsx
<Tabs initTab={2}>
  <Tab title="First">Content 1</Tab>
  <Tab title="Second">Content 2</Tab>
  <Tab title="Third — opens by default">Content 3</Tab>
</Tabs>
```

### 4. Controlled tabs

```tsx
const [activeKey, setActiveKey] = React.useState(0);

<Tabs activeKey={activeKey} onChange={({ activeKey }) => setActiveKey(activeKey)}>
  <Tab title="First">Content 1</Tab>
  <Tab title="Second">Content 2</Tab>
  <Tab title="Third">Content 3</Tab>
</Tabs>;
```

### 5. Disabled tabs

An individual tab can be disabled by passing `disabled` to `Tab`.

```tsx
<Tabs>
  <Tab title="Active">Content 1</Tab>
  <Tab title="Disabled" disabled>
    Content 2
  </Tab>
  <Tab title="Active">Content 3</Tab>
</Tabs>
```

To disable the entire tab group, pass `disabled` to `Tabs`.

```tsx
<Tabs disabled>
  <Tab title="Tab 1">Content 1</Tab>
  <Tab title="Tab 2">Content 2</Tab>
</Tabs>
```

### 6. Scrollable tabs

When the tab list is wider than its container, scroll arrows appear automatically. Use `initTab` to open the initially active tab even when it is outside the visible viewport.

```tsx
<div style={{ width: '500px' }}>
  <Tabs initTab={5}>
    <Tab title="Tab Item 1">Content 1</Tab>
    <Tab title="Tab Item 2">Content 2</Tab>
    {/* ...more tabs... */}
    <Tab title="Tab Item 10">Content 10</Tab>
  </Tabs>
</div>
```

### 7. ChipTabs

```tsx
<ChipTabs>
  <ChipTab title="Chip 1">Content 1</ChipTab>
  <ChipTab title="Chip 2">Content 2</ChipTab>
  <ChipTab title="Chip 3">Content 3</ChipTab>
</ChipTabs>
```

### 8. ChipTabs with custom chip style

```tsx
<ChipTabs>
  <ChipTab title="Indigo" theme="indigo">
    Content 1
  </ChipTab>
  <ChipTab title="Cyan" theme="cyan">
    Content 2
  </ChipTab>
  <ChipTab title="Custom" customColor="#e8f4ff" textColor="#0262ca">
    Content 3
  </ChipTab>
</ChipTabs>
```
