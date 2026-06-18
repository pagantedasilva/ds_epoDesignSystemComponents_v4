export const argTypes = {
  required: {
    description: 'Renders component in required state',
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
  disabled: {
    description: 'Renders the input in a disabled mode',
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
    defaultValue: false,
    control: { type: 'boolean' },
  },
  warning: {
    description: 'Renders component in warning state',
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
    defaultValue: false,
    control: { type: 'boolean' },
  },
  size: {
    description: 'Defines the size of the component based on a list of presets',
    table: {
      category: 'Theme and layout',
      type: {
        summary: '"mini" | "compact" | "default" | "large"',
      },
      defaultValue: {
        summary: 'default',
      },
    },
    control: {
      type: 'select',
      options: ['mini', 'compact', 'default', 'large'],
    },
    defaultValue: 'default',
  },
  isCaptionOverlay: {
    description: 'Renders caption as an overlay',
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
  caption: {
    description: 'Text displayed below the input',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    defaultValue: 'Optional help text',
    control: { type: 'text' },
  },
  overlayCaptionMaxWidth: {
    description: 'Max width of the caption when isCaptionOverlay is true',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    defaultValue: '',
    control: { type: 'text' },
  },
  overlayCaptionMinWidth: {
    description: 'Min width of the caption when isCaptionOverlay is true',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    defaultValue: '100%',
    control: { type: 'text' },
  },
  label: {
    description: 'Text displayed above the input',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    defaultValue: 'Form control label',
    control: { type: 'text' },
  },
  // ----------------------------------------
  inputRef: {
    description: '',
    table: { disable: true },
  },
  'aria-errormessage': {
    description: '',
    table: { disable: true },
  },
  'aria-describedby': {
    description: '',
    table: { disable: true },
  },
  'aria-label': {
    description: '',
    table: { disable: true },
  },
  'aria-labelledby': {
    description: '',
    table: { disable: true },
  },
  id: { table: { disable: true } },
  key: { table: { disable: true } },
  ref: { table: { disable: true } },
  className: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  name: { table: { disable: true } },
  tabIndex: { table: { disable: true } },
  'input-props': { table: { disable: true } },
  'label-props': { table: { disable: true } },
  'caption-props': { table: { disable: true } },
  story: { table: { disable: true }, hide: true },
};
