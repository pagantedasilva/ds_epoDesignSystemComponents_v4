export const argTypes = {
  type: {
    description: 'Type identifier for the filter component.',
    table: {
      category: 'General',
      type: { summary: `'radio' | 'multi-level'` },
      defaultValue: { summary: 'radio' },
    },
    control: {
      type: 'select',
      options: ['radio', 'multi-level'],
    },
    defaultValue: 'radio',
  },
  items: {
    description: 'Array of items to display in the filter. Type depends on the "type" prop.',
    table: {
      category: 'Data',
      type: { summary: 'RadioItem[] | CheckboxItem[]' },
    },
    control: { type: 'array' },
  },
  datePickerItems: {
    description: 'Array of DatePickerItems to render date pickers in the filter component.',
    table: {
      category: 'Data',
      type: { summary: 'DatePickerItem[]' },
    },
    control: { type: 'array' },
  },
  disableActionButtons: {
    description: 'Controls the disabled state of the action buttons.',
    table: {
      category: 'Behavior',
      type: { summary: '{ saveButton?: boolean; resetButton?: boolean; }' },
    },
    control: { type: 'object' },
  },
  onSelectAll: {
    description: 'Callback triggered when "Select all" is clicked.',
    table: {
      category: 'Events',
      type: { summary: '(e: React.MouseEvent<HTMLAnchorElement>) => void' },
    },
    action: 'onSelectAll',
  },
  onResetFilter: {
    description: 'Callback triggered when "Reset Filter" button is clicked.',
    table: {
      category: 'Events',
      type: { summary: '(e: SyntheticEvent) => void' },
    },
    action: 'onResetFilter',
  },
  onSaveFilter: {
    description: 'Callback triggered when "Save" button is clicked.',
    table: {
      category: 'Events',
      type: { summary: '(e: SyntheticEvent) => void' },
    },
    action: 'onSaveFilter',
  },
  parentCheckboxHandler: {
    description: 'Handles parent checkbox selection in multi-level filters.',
    table: {
      category: 'Events',
      type: { summary: '(e: SyntheticEvent, item: CheckboxItem) => void' },
    },
    if: { arg: 'type', eq: 'multi-level' },
    action: 'parentCheckboxHandler',
  },
  listRef: {
    description: 'React ref for the List component.',
    table: {
      category: 'Advanced',
      type: { summary: 'React.Ref<any>' },
    },
    control: false,
  },
  popoverProps: {
    description: 'Popover props for overriding default popover behavior.',
    table: {
      category: 'Advanced',
      type: { summary: 'Partial<PopoverProps>' },
    },
    control: false,
  },
};
