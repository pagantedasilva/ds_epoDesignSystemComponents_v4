export const argTypes = {
  error: {
    description: 'Renders component in error state',
    table: {
      category: 'Theme and layout',
      type: { summary: 'Boolean' },
      defaultValue: { summary: false },
    },
    control: 'boolean',
    defaultValue: false,
  },
  disabled: {
    description: 'Renders the list in a disabled mode',
    table: {
      category: 'Theme and layout',
      type: { summary: 'Boolean' },
      defaultValue: { summary: false },
    },
    control: 'boolean',
    defaultValue: false,
  },
  positive: {
    description: 'Renders component in positive state',
    table: {
      category: 'Theme and layout',
      type: { summary: 'Boolean' },
      defaultValue: { summary: false },
    },
    control: 'boolean',
    defaultValue: false,
  },
  size: {
    description: 'Configures the height of input and list item elements.',
    table: {
      category: 'Theme and layout',
      type: { summary: '"mini" | "compact" | "default" | "large"' },
      defaultValue: { summary: 'default' },
    },
    control: {
      type: 'select',
      options: ['mini', 'compact', 'default', 'large'],
    },
    defaultValue: 'default',
  },
  clearable: {
    description: 'Defines whether the select value can be cleared. If true, a clear icon is rendered when the value is set.',
    table: {
      category: 'Theme and layout',
      type: { summary: 'Boolean' },
      defaultValue: { summary: false },
    },
    control: 'boolean',
    defaultValue: false,
  },
  autoSelectOnFocus: {
    description: 'Automatically selects on focus the existing content and prepares the field for replacement with the next key press.',
    table: {
      category: 'Behavior',
      type: { summary: 'Boolean' },
      defaultValue: { summary: false },
    },
    control: 'boolean',
    defaultValue: false,
  },
  readOnly: {
    description: 'Defines if the control is not editable.',
    table: {
      category: 'Behavior',
      type: { summary: 'Boolean' },
      defaultValue: { summary: false },
    },
    control: 'boolean',
    defaultValue: false,
  },
  listBoxLabel: {
    description: 'Label used for the listbox/popup with options.',
    table: {
      category: 'Accessibility',
      disable: true,
      type: { summary: 'String' },
    },
  },
  mapOptionToString: {
    description: 'Maps an option to a visible string in the list item.',
    table: {
      category: 'Functions',
      disable: true,
      type: { summary: '(option: Option) => string' },
    },
  },
  mapOptionToNode: {
    description: 'Used to render a custom node besides the default.',
    table: {
      category: 'Functions',
      disable: true,
      type: { summary: 'React.ComponentType<{ isSelected: boolean, option: Option }>' },
    },
  },
  inputRef: {
    description: 'A ref to access the inner Input component.',
    table: {
      category: 'Accessibility',
      disable: true,
      type: { summary: 'React.RefObject<HTMLElement>' },
    },
  },
  onBlur: {
    description: 'Called when the input loses focus.',
    table: {
      category: 'Events',
      disable: true,
      type: { summary: '(event: React.ChangeEvent<HTMLInputElement>) => void' },
    },
  },
  onChange: {
    description: 'Called when input value changes or an option is selected.',
    table: {
      category: 'Events',
      disable: true,
      type: { summary: '(value: string, option: Option | null) => void' },
    },
  },
  onFocus: {
    description: 'Called when the input enters focus.',
    table: {
      category: 'Events',
      disable: true,
      type: { summary: '(event: React.ChangeEvent<HTMLInputElement>) => void' },
    },
  },
  onSubmit: {
    description: 'Called when no option is selected, and the enter key is pressed.',
    table: {
      category: 'Events',
      disable: true,
      type: { summary: '(params: { closeListbox: () => void, value: string }) => void' },
    },
  },
  options: {
    description: 'Data to populate list items in the dropdown menu.',
    table: {
      category: 'Data',
      disable: true,
      type: { summary: 'Option[]' },
    },
  },
  overrides: {
    description: 'Custom overrides for the Combobox component.',
    table: {
      category: 'Theming',
      disable: true,
      type: { summary: 'ComboboxOverrides' },
    },
  },
  PopoverProps: {
    description: 'Object for adding properties to the popover.',
    table: {
      category: 'Customization',
      disable: true,
      type: { summary: 'object' },
    },
  },
  PopoverBodyProps: {
    description: 'Object for adding properties to the popover body.',
    table: {
      category: 'Customization',
      disable: true,
      type: { summary: 'object' },
    },
  },
  ListBoxStyle: {
    description: 'Add or override styles in the ListBox.',
    table: {
      category: 'Styling',
      disable: true,
      type: { summary: 'object' },
    },
  },
  ListItemStyle: {
    description: 'Add or override styles in the ListItem.',
    table: {
      category: 'Styling',
      disable: true,
      type: { summary: 'object' },
    },
  },
  InputContainerStyle: {
    description: 'Add or override styles in the InputContainer.',
    table: {
      category: 'Styling',
      disable: true,
      type: { summary: 'object' },
    },
  },
  value: {
    description: 'Initial text provided to the input element.',
    table: {
      category: 'Controlled Props',
      disable: true,
      type: { summary: 'String' },
    },
  },
};
