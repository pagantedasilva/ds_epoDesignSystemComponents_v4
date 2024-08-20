export const argTypes = {
  id: {
    description: 'Unique identifier for the component',
    table: {
      category: 'General',
      type: {
        summary: 'String',
      },
    },
    control: {
      type: 'text',
    },
    defaultValue: 'accordion-id',
    hide: true,
  },
  hideSeparator: {
    description: 'Hide the separator between the header and the body',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Boolean',
      },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
  },
  hideVerticalSpacing: {
    description: 'Hide the vertical spacing between the header and the body',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Boolean',
      },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
  },
  hideHorizontalSpacing: {
    description: 'Hide the horizontal spacing for the selected container',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Boolean',
      },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
  },
  theme: {
    description: 'Themes attribute',
    table: {
      category: 'Theme',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'default',
      },
    },
    control: {
      type: 'select',
      options: ['default', 'light-grey', 'dark-grey'],
    },
    defaultValue: 'default',
  },
  size: {
    description: 'Sets the size density for the panel',
    table: {
      category: 'Appearance',
      type: {
        summary: 'String',
      },
    },
    control: {
      type: 'select',
      options: ['large', 'default', 'compact', 'mini'],
    },
    defaultValue: 'default',
  },
  rounded: {
    description: 'Rounding of the corners',
    table: {
      category: 'Appearance',
      type: {
        summary: 'String',
      },
    },
    control: {
      type: 'select',
      options: ['rounded', 'rounded-sm', 'rounded-lg', 'rounded-0'],
    },
    defaultValue: 'rounded',
  },
  contentBackground: {
    description: 'Set the content background color',
    table: {
      category: 'Appearance',
      type: {
        summary: 'String',
      },
    },
    control: {
      type: 'color',
    },
  },
  secondLevel: {
    description: 'Set a panel as the second level panel',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Boolean',
      },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
  },
  transparentContent: {
    description: 'Set content background to transparent',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Color',
      },
    },
    control: {
      type: 'color',
    },
  },
  wrapperClassName: {
    description: 'Injects a className attribute in the root tag',
    table: {
      category: 'General',
      type: {
        summary: 'String',
      },
    },
    control: {
      type: 'text',
    },
    defaultValue: 'wrapper-class',
  },
  accordion: {
    description: 'Sets the panel as an accordion',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Boolean',
      },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: true,
  },
  disabled: {
    description: 'Disables the panel',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Boolean',
      },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
  },
  initialState: {
    description: 'Initial state of the accordion or panel',
    table: {
      category: 'State',
      type: {
        summary: 'Object',
      },
    },
    control: {
      type: 'object',
    },
    defaultValue: {},
  },
  overrides: {
    description: 'Allows to override the default styles and components',
    table: {
      category: 'Style',
      type: {
        summary: 'Object',
      },
    },
    control: {
      type: 'object',
    },
    defaultValue: {},
  },
  renderPanelContent: {
    description: 'Determines whether to render the panel content',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Boolean',
      },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: true,
  },
  renderAll: {
    description: 'Determines whether to render all content at once',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Boolean',
      },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
  },
  space: { table: { disable: true }, hide: true },
  fit: { table: { disable: true }, hide: true },
  engine: { table: { disable: true }, hide: true },
  headerEllipsis: { table: { disable: true }, hide: true },
  hideShadow: { table: { disable: true }, hide: true },
  hideBorder: { table: { disable: true }, hide: true },
  hideBorderTop: { table: { disable: true }, hide: true },
  hideBorderBottom: { table: { disable: true }, hide: true },
  chevronPlacement: { table: { disable: true }, hide: true },
  headerBackground: { table: { disable: true }, hide: true },
  cardBackground: { table: { disable: true }, hide: true },
  onExpand: { table: { disable: true }, hide: true },
};
