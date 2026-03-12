# Select

## Overview

The `Select` component is a form control that allows users to choose an option from a dropdown list. It provides a clean interface for selecting values with built-in search, validation states, and customizable behavior.

## Design

For the UX design behind the `Select` component, please refer to this [Figma file](https://www.figma.com/design/ATjqNjtm0jGruK4Hshaena/Corporate-UI-Kit-2--beta-?node-id=2130-1907).

## Features

- **Searchable Options**: built-in search functionality to filter through options.
- **Clearable Values**: optional clear button to reset selected values.
- **Validation States**: error and positive state indicators.
- **Size Variants**: supports `dense` and `regular` spacing options.
- **Customizable**: placeholder text and tooltip configurations.

## Props

| Property              | Type                                                                                                             | Default                                                       | Description                                                                                          |
| --------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `options`             | [Options](https://github.com/uber/baseweb/blob/v13.0.0/src/select/types.ts#L36)                                  | required                                                      | Sets the options to be displayed in the dropdown                                                     |
| `value`               | [Value](https://github.com/uber/baseweb/blob/v13.0.0/src/select/types.ts#L30)                                    | optional                                                      | Sets the currently selected value(s)                                                                 |
| `onChange`            | (params: [OnChangeParams](https://github.com/uber/baseweb/blob/v13.0.0/src/select/types.ts#L38-L42) ) => unknown | optional                                                      | Callback fired when the selected value is changed                                                    |
| `size`                | `'dense' \| 'regular'`                                                                                           | `regular`                                                     | Controls the spacing and size of the component                                                       |
| `placeholder`         | `string`                                                                                                         | optional                                                      | Placeholder text displayed when no value is selected                                                 |
| `disabled`            | `boolean`                                                                                                        | `false`                                                       | Renders the component in a disabled mode                                                             |
| `clearable`           | `boolean`                                                                                                        | `true`                                                        | Defines whether the select value can be cleared. If true, a clear icon is rendered when value is set |
| `searchable`          | `boolean`                                                                                                        | `false`                                                       | Enables search functionality to filter options                                                       |
| `disableClearTooltip` | `boolean`                                                                                                        | `false`                                                       | Clear tooltip is not displayed when hovering over the clear icon                                     |
| `customTranslations`  | `Translations`                                                                                                   | `{ clearIconTooltip: 'Clear', placeholder: 'Please choose' }` | An object containing custom translation strings.                                                     |
| `locale`              | `string`                                                                                                         | `"en"`                                                        | The locale code used to determine which language translations to display.                            |

## Basic Usage

```typescript
import { Select } from '@epo/epods-react-components-corporate/lib/Components/Select';
import { FormControl } from '@epo/epods-react-components-corporate/lib/Components/FormControl';

const SelectComponent = () => {
  const [value, setValue] = React.useState();

  const options = [
    { label: 'Option 1', id: 1 },
    { label: 'Option 2', id: 2 },
    { label: 'Option 3', id: 3 }
  ];

  return (
    <FormControl label="Choose an option" required>
      <Select
        value={value}
        options={options}
        onChange={({ value: paramValue }) => setValue(paramValue)}
        placeholder="Please choose"
        size="regular"
      />
    </FormControl>
  );
};
```

### Extended Props

The Select component also inherits props from the base [`SelectProps`](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Components/Select/index.tsx#L4), providing additional customization options for behavior, styling, and accessibility.
