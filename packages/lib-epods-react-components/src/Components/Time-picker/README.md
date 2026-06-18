# TimePicker

`TimePicker` lets the users pick a time from a dropdown.

Figma: [UI kit v4 - TimePicker](https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=25661-194083&t=TFjKiXKXO2fSXue1-4)

## Props

| Prop                | Type                                          | Notes                                                          |
| ------------------- | --------------------------------------------- | -------------------------------------------------------------- |
| `value`             | `Date \| null`                                | Selected time                                                  |
| `onChange`          | `(date: Date \| null) => void`                | Called when the value changes                                  |
| `size`              | `'mini' \| 'compact' \| 'default' \| 'large'` | Component size                                                 |
| `step`              | `number`                                      | Seconds between options. Default: `900`                        |
| `timeZoneLabel`     | `string`                                      | Adds a time zone label like `CET` to the selected value        |
| `maxDropdownHeight` | `string`                                      | Max height of the dropdown list                                |
| `minTime`           | `Date`                                        | The earliest allowed time                                      |
| `maxTime`           | `Date`                                        | The latest allowed time                                        |
| `nullable`          | `boolean`                                     | Allows an empty value                                          |
| `placeholder`       | `string`                                      | Placeholder text                                               |
| `disabled`          | `boolean`                                     | Disables the component                                         |
| `error`             | `boolean`                                     | Shows the error state                                          |
| `positive`          | `boolean`                                     | Shows the positive state                                       |
| `popoverProps`      | `PopoverProps`                                | Extra props for the popover                                    |
| `clearable`         | `boolean`                                     | Defines if the selected value can be cleared                   |
| `noResultsMsg`      | `React.ReactNode`                             | Message displayed when no options are found for a search query |

### Controlled mode behavior

`TimePicker` supports controlled usage and keeps an internal mirrored value.

- In `onChange`, both callbacks are executed internally in this order:
  - `onChange?.(date)`
  - `setValue(date)`
- External `value` updates are synced back into the internal state.

This means that when you pass `value` + `onChange`, they must be controlled together by the consumer.

### Format behavior

`TimePicker` uses a fixed 24-hour format (`format="24"`).

## Usage examples

### Basic

```tsx
import React from 'react';
import { TimePicker } from '@epo/epods-react-components/lib/Components/Time-picker';

export default function Example() {
  const [value, setValue] = React.useState<Date | null>(new Date('2026-01-01T16:20:00'));

  return <TimePicker id="tp-basic" value={value} onChange={setValue} />;
}
```

### With time zone label

```tsx
<TimePicker id="tp-timezone" value={value} onChange={setValue} timeZoneLabel="CET" />
```

### With custom step

```tsx
<TimePicker id="tp-step" value={value} onChange={setValue} step={900} />
```

### With custom dropdown height

```tsx
<TimePicker id="tp-dropdown" value={value} onChange={setValue} maxDropdownHeight="240px" />
```

## Most important features

- Time-only selection
- 24-hour format
- `mini`, `compact`, `default` and `large` sizes
- Optional time zone label in the selected value
