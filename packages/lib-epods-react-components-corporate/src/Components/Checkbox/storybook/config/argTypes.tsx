export const argTypes = {
  children: {
    description: 'Indicates the text children',
    table: {
      type: { summary: 'string' },
    },
    defaultValue: 'This is a checkbox!',
    control: {
      type: 'text',
    },
  },
  checked: {
    description: 'Indicates if the checkbox is checked',
    table: {
      category: 'State',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  disabled: {
    description: 'Indicates if the checkbox is disabled',
    table: {
      category: 'State',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  required: {
    description: 'Indicates if the checkbox is required',
    table: {
      category: 'Validation',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  error: {
    description: 'Indicates if there is an error associated with the checkbox',
    table: {
      category: 'State',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  isIndeterminate: {
    description: 'Indicates if the checkbox is in an indeterminate state',
    table: {
      category: 'State',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  value: {
    description: 'Value attribute of the checkbox input',
    table: {
      category: 'Form',
      type: { summary: 'string' },
    },
    control: {
      type: 'text',
    },
  },
};
