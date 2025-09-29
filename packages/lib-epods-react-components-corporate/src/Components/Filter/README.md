# Filter Component Documentation

## Overview

The Filter component is a versatile, dropdown-based filtering interface from the Design System that supports multiple filter types including radio buttons and multi-level checkboxes with optional date pickers. It provides a clean UI for complex filtering operations with built-in state management through the `useFilter` hook.

## Features

- **Multiple Filter Types**: Supports radio button and multi-level checkbox filtering
- **Built-in State Management**: Includes `useFilter` hook for simplified state handling
- **Date Picker Integration**: Optional date picker items for date-based filtering
- **Multi-level Selection**: Hierarchical checkbox items with parent-child relationships
- **Action Buttons**: Built-in Save and Reset functionality with smart disabling
- **Selection Counter**: Visual badge showing number of selected items (multi-level mode)
- **Customizable**: Extensive prop support for customization

## Props Reference

### FilterProps (Union Type)

The component accepts either `RadioFilterProps` or `MultiLevelFilterProps` based on the `type` prop.

### Common Props (`FilterBaseProps`)

| Prop                     | Type                                         | Required | Description                                                  |
| ------------------------ | -------------------------------------------- | -------- | ------------------------------------------------------------ |
| `type`                   | `multi-level`, `radio`                       | yes      | Identifies the Filter type                                   |
| `onSelectAll`            | `React.MouseEventHandler<HTMLAnchorElement>` | No       | Callback when "Select all" is clicked (multi-level only)     |
| `onResetFilter`          | `(e: SyntheticEvent) => any`                 | No       | Callback when "Reset Filter" button is clicked               |
| `onSaveFilter`           | `(e: SyntheticEvent) => any`                 | No       | Callback when "Save" button is clicked                       |
| `disableActionButtons`   | `DisabledActionButtons`                      | No       | Control disabled state of action buttons                     |
| `listRef`                | `React.Ref<any>`                             | No       | Ref for the List component                                   |
| `popoverProps`           | `Partial<PopoverProps>`                      | No       | Props to override default popover behavior                   |
| `actionButtonsOverrides` | `ActionButtonsOverrides`                     | No       | Overrides for the default action buttons                     |
| `children`               | `React.ReactNode`                            | No       | Custom content to be rendered just below the selection group |

### Radio Filter Props (`RadioFilterProps`)

| Prop    | Type          | Required | Description          |
| ------- | ------------- | -------- | -------------------- |
| `items` | `RadioItem[]` | Yes      | Array of radio items |

### Multi-level Filter Props (`MultiLevelFilterProps`)

| Prop                    | Type                                             | Required | Description                                      |
| ----------------------- | ------------------------------------------------ | -------- | ------------------------------------------------ |
| `items`                 | `CheckboxItem[]`                                 | Yes      | Array of checkbox items (with optional subitems) |
| `parentCheckboxHandler` | `(e: SyntheticEvent, item: CheckboxItem) => any` | No       | Handler for parent checkbox selection            |

## useFilter Hook

The `useFilter` hook provides comprehensive state management for filter operations.

### Hook API

```tsx
const {
  items, // Current items state
  selectedItems, // Array of selected items (flat list)
  toggleItem, // Function to toggle item selection
  toggleSubItems, // Function to toggle all subitems at once
  selectAll, // Function to select all items
  resetFilter, // Function to reset all selections
  isAllSelected, // Boolean indicating if all items are selected
  hasSelections, // Boolean indicating if any items are selected
} = useFilter(initialItems);
```

### Hook Methods

| Method           | Description                             | Parameters                                                                                                   |
| ---------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `toggleItem`     | Toggles the selection state of an item. | `itemId`: string or number – ID of the item<br> `type`: 'multi-level' or 'radio' (defaults to 'multi-level') |
| `toggleSubItems` | Toggles all subitems of a parent item.  | `parentId`: string or number – ID of the parent item                                                         |
| `selectAll`      | Selects all items in the filter.        | None                                                                                                         |
| `resetFilter`    | Deselects all items in the filter.      | None                                                                                                         |

## Quick Start (Recommended Approach)

The recommended way to use the Filter component is with the provided `useFilter` hook:

```tsx
import React from 'react';
import { Filter, useFilter } from '../Filter';

const initialItems = [
  { id: 1, label: 'Option 1', checked: false },
  { id: 2, label: 'Option 2', checked: false },
  { id: 3, label: 'Option 3', checked: false },
];

function MyFilterExample() {
  const { items, toggleItem, selectAll, resetFilter, hasSelections } = useFilter(initialItems);
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Filter
      type="multi-level"
      items={items}
      onItemSelect={({ item: { id } }) => toggleItem(id, 'multi-level')}
      onSelectAll={selectAll}
      onResetFilter={resetFilter}
    />
  );
}
```

## Basic Usage Examples

### Multi-level Filter

```tsx
import React from 'react';
import { Filter, useFilter } from '../Filter';

const multiLevelItems = [
  {
    id: 1,
    label: 'Category 1',
    checked: false,
    subItems: [
      { id: 11, label: 'Subcategory 1.1', checked: false },
      { id: 12, label: 'Subcategory 1.2', checked: false },
    ],
  },
  {
    id: 2,
    label: 'Category 2',
    checked: false,
  },
];

function MultiLevelExample() {
  const { items, toggleItem, toggleSubItems, selectAll, resetFilter, hasSelections } = useFilter(multiLevelItems);

  return (
    <Filter
      type="multi-level"
      items={items}
      onItemSelect={({ item: { id } }) => toggleItem(id, 'multi-level')}
      onSelectAll={selectAll}
      onResetFilter={resetFilter}
      parentCheckboxHandler={(e, item) => toggleSubItems(item.id)}
    />
  );
}
```

### Radio Filter

```tsx
import React from 'react';
import { Filter, useFilter } from '../Filter';

const radioItems = [
  { id: 1, label: 'All items', checked: true, value: 'all' },
  { id: 2, label: 'Active items', checked: false, value: 'active' },
  { id: 3, label: 'Inactive items', checked: false, value: 'inactive' },
];

function RadioExample() {
  const { items, toggleItem, resetFilter } = useFilter(radioItems);

  return (
    <Filter
      type="radio"
      items={items}
      onItemSelect={({ item: { id } }) => toggleItem(id, 'radio')}
      onResetFilter={resetFilter}
    />
  );
}
```

### DatePicker Filter

```tsx
import React from 'react';
import { Filter, useFilter } from '../Filter';

const radioItems = [
  { id: 1, label: 'All items', checked: true, value: 'all' },
  { id: 2, label: 'Active items', checked: false, value: 'active' },
  { id: 3, label: 'Inactive items', checked: false, value: 'inactive' },
];

function RadioExample() {
  const { items, toggleItem, resetFilter } = useFilter(radioItems);

  return (
    <Filter
      type="radio"
      items={items}
      datePickerItems={[
        { id: '1', label: 'Label' },
        { id: '2', label: 'Label' },
      ]}
      onItemSelect={({ item: { id } }) => toggleItem(id, 'radio')}
      onResetFilter={resetFilter}
    />
  );
}
```

## Advanced Usage

### With Date Pickers

```tsx
const datePickerItems = [
  {
    id: 'startDate',
    label: 'Start Date',
    onChange: ({ date }) => {
      console.log('Start date changed to:', date);
    },
    datePickerProps: {
      placeholder: 'Select start date',
    },
  },
  {
    id: 'endDate',
    label: 'End Date',
    onChange: ({ date }) => {
      console.log('End date changed to:', date);
    },
    datePickerProps: {
      placeholder: 'Select end date',
    },
  },
];

function DateFilterExample() {
  const { items, toggleItem, resetFilter, hasSelections } = useFilter(initialItems);

  return (
    <Filter items={items} type="radio" onItemSelect={({ item: { id } }) => toggleItem(id, 'radio')} {...props}>
      <div>
        {datePickerItems.map(({ id, label, onChange, datePickerProps }) => (
          <div key={id}>
            {label}
            <Datepicker onChange={onChange} {...datePickerProps} />
          </div>
        ))}
      </div>
    </Filter>
  );
}
```

### Custom Popover Behavior

```tsx
function CustomPopoverExample() {
  const { items, toggleItem, resetFilter } = useFilter(initialItems);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Filter
      type="multi-level"
      items={items}
      onItemSelect={({ item: { id } }) => toggleItem(id, 'multi-level')}
      onResetFilter={resetFilter}
      popoverProps={{
        isOpen,
        placement: 'bottomRight',
        onClick: () => setIsOpen(!isOpen),
        onClickOutside: () => setIsOpen(false),
        showArrow: true,
      }}
    />
  );
}
```

## Item Types

### RadioItem

```tsx
interface RadioItem {
  id: string | number; // Unique identifier
  label: string; // Display label
  checked: boolean; // Selection state
  value?: string; // Optional value
}
```

### CheckboxItem

```tsx
interface CheckboxItem {
  id: string | number; // Unique identifier
  label: string; // Display label
  checked: boolean; // Selection state
  subItems?: GenericItem[]; // Optional nested items
}
```
