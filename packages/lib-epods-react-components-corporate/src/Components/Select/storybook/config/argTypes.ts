export const argTypes = {
  error: {
    description: 'Renders component in error state',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: 'boolean',
    defaultValue: false,
  },
  positive: {
    description: 'Renders component in positive state',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: 'boolean',
    defaultValue: false,
  },
  disabled: {
    description: 'Renders the list in a disabled mode',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: 'boolean',
    defaultValue: false,
  },
  size: {
    description: 'Defines the size of the component based on a list of presets',
    table: {
      category: 'Theme and layout',
      type: {
        summary: '"dense" | "regular"',
      },
      defaultValue: {
        summary: 'regular',
      },
    },
    control: {
      type: 'select',
      options: ['dense', 'regular'],
    },
    defaultValue: 'regular',
  },
  placeholder: {
    description: 'Placeholder for the input',
    table: { category: 'Theme and layout', type: { summary: 'String' } },
    control: {
      type: 'text',
    },
    defaultValue: 'Please choose',
  },

  disableClearTooltip: {
    description: 'Clear tooltip is not displayed',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  searchable: {
    description: 'Defines if the select should be searchable.',
    table: {
      category: 'Behaviour',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: 'boolean',
    defaultValue: false,
  },
  clearable: {
    description:
      'Defines whether the select value can be cleared. If true, a clear icon is rendered when the value is set',
    table: { category: 'Behaviour', type: { summary: 'Boolean' }, defaultValue: { summary: true } },
    control: 'boolean',
    defaultValue: true,
  },
};
