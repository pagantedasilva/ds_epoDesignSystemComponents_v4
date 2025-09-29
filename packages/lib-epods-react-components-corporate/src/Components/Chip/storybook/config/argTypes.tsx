export const argTypes = {
  theme: {
    description: 'Defines the variant of the component',
    table: {
      category: 'Theme and layout',
    },
    control: {
      type: 'select',
      options: ['light', 'dark'],
    },
    defaultValue: 'light',
  },
  children: {
    description: 'Content of the Chip',
    table: {
      category: 'Content',
      type: { summary: 'ReactNode | string' },
      defaultValue: { summary: 'undefined' },
    },
    control: { type: 'text' },
    defaultValue: 'ChipText',
  },
  isDisabled: {
    description: 'Renders component in disabled state',
    table: {
      category: 'Status',
      type: { summary: 'Boolean' },
      defaultValue: { summary: false },
    },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  isDeletable: {
    description: 'Determines if the chip can be deleted (shows close button)',
    table: {
      category: 'Behavior',
      type: { summary: 'Boolean' },
      defaultValue: { summary: true },
    },
    control: { type: 'boolean' },
    defaultValue: true,
  },
  isTruncated: {
    description: 'Determines if the chip text will be truncated after reaching max width of 180px',
    table: {
      category: 'Behavior',
      type: { summary: 'Boolean' },
      defaultValue: { summary: true },
    },
    control: { type: 'boolean' },
    defaultValue: true,
  },
  size: {
    description: 'Defines the size of the chip',
    table: {
      category: 'Theme and layout',
      type: { summary: 'tiny | small | medium' },
      defaultValue: { summary: 'small' },
    },
    control: {
      type: 'select',
      options: ['tiny', 'small', 'medium'],
    },
    defaultValue: 'small',
  },
  iconAfter: {
    description: 'Icon displayed after the text',
    table: {
      category: 'Content',
      type: { summary: 'string' },
      defaultValue: { summary: 'undefined' },
    },
    control: { type: 'text' },
    defaultValue: '',
  },
  iconBefore: {
    description: 'Icon displayed before the text',
    table: {
      category: 'Content',
      type: { summary: 'string' },
      defaultValue: { summary: 'undefined' },
    },
    control: { type: 'text' },
    defaultValue: '',
  },
  ariaLabel: { table: { disable: true } },
  id: { table: { disable: true } },
  ref: { table: { disable: true } },
  className: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  story: { table: { disable: true }, hide: true },
  onClick: {
    description:
      'Callback function triggered when the chip or close button is clicked. If it has isDeletable state, triggered by the close button, otherwise by the chip body.',
    table: {
      category: 'Events',
      type: { summary: '(event: Event | React.SyntheticEvent<HTMLButtonElement>) => unknown' },
      defaultValue: { summary: 'undefined' },
    },
    control: { type: 'action' },
    defaultValue: undefined,
  },
  onKeyDown: {
    description:
      'Callback function triggered when a key is pressed while the chip or close button is focused. If it has isDeletable state, triggered by the close button, otherwise by the chip body.',
    table: {
      category: 'Events',
      type: { summary: '(event: Event | React.SyntheticEvent<HTMLButtonElement>) => unknown' },
      defaultValue: { summary: 'undefined' },
    },
    control: { type: 'action' },
    defaultValue: undefined,
  },
};
