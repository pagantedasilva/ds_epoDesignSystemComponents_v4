# EventDate

## Design

For the UX design behind the `EventDate` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=6179-503&m=dev)

## Features

The `EventDate` component provides a flexible way to display **single dates**, **date ranges**, and **month ranges** in a consistent style.

The component supports two visual variants:

- **`simple`** – minimal style with shadows
- **`color`** – badge-style visual emphasis

The component handles three types:

- **`date`** – single month/day
- **`date-range`** – one month label with a start–end date
- **`month-range`** – start–end month layout (with optional day range)

### Key features:

- **Custom styles via `overrides`** (merged with design system styles)
- **`className` extension** for CSS integration
- **`ref` forwarding** to the root `div`
- **Prop spreading** for native HTML attributes (`data-*`, `onClick`, `aria-*`, etc.)
- **Comprehensive tests** for single date, date ranges, month ranges, class merging, events, and ref forwarding

## Props

### `EventDate`

| Name         | Type                                                                                   | Default    | Description                                                    |
| ------------ | -------------------------------------------------------------------------------------- | ---------- | -------------------------------------------------------------- |
| `variant`    | `'simple' \| 'color'`                                                                  | `'simple'` | Visual variant of the component.                               |
| `type`       | `'date' \| 'date-range' \| 'month-range'`                                              | `'date'`   | Type of date display.                                          |
| `month`      | `string`                                                                               | —          | Month label (single date type).                                |
| `date`       | `string`                                                                               | —          | Day number (single date type).                                 |
| `startDate`  | `string`                                                                               | —          | Start date (range types).                                      |
| `endDate`    | `string`                                                                               | —          | End date (range types).                                        |
| `startMonth` | `string`                                                                               | —          | Start month (range types).                                     |
| `endMonth`   | `string`                                                                               | —          | End month (range types).                                       |
| `children`   | `ReactNode`                                                                            | —          | Optional custom content inside the root.                       |
| `className`  | `string`                                                                               | —          | Custom CSS class applied to the root element.                  |
| `overrides`  | `{ style?: StyleObject; month?: {style?: StyleObject}; day?: {style?: StyleObject}; }` | —          | Allows overriding styles per element.                          |
| `ref`        | `Ref<HTMLDivElement>`                                                                  | —          | Forwards ref to the root `div`.                                |
| `...rest`    | `HTMLDivElementProps`                                                                  | —          | Other standard HTML attributes are spread to the root element. |

---

## Events

Since props are spread to the root `div`, you can attach standard DOM events:

| Event     | Type        | Description                                 |
| --------- | ----------- | ------------------------------------------- |
| `onClick` | `() => any` | Triggered when the date element is clicked. |

---

## Examples

**Single date (simple)**

```tsx
<EventDate variant="simple" type="date" month="Jan" date="25" />
```

**Date range (simple)**

```tsx
<EventDate variant="simple" type="date-range" startDate="25" endDate="15" month="JAN" />
```

**Month range (simple)**

```tsx
<EventDate variant="simple" type="month-range" startDate="25" endDate="15" startMonth="JAN" endMonth="DEC" />
```

**Single date (color)**

```tsx
<EventDate variant="color" type="date" month="Jan" date="25" />
```

**Date range (color)**

```tsx
<EventDate variant="color" type="date-range" startDate="25" endDate="15" month="JAN" />
```

**Month range (color)**

```tsx
<EventDate variant="color" type="month-range" startDate="25" endDate="15" startMonth="JAN" endMonth="DEC" />
```
