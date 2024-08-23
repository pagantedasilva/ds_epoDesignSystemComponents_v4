export const argTypes = {
  disabled: {
    description: 'Renders component in disabled state',
    table: {
      category: 'Theme and layout',
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
  },
  reverse: {
    description: 'Toggles the position of the tabs and content',
    table: {
      category: 'Theme and layout',
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
  },
  headerColor: {
    description: 'Sets a background for the tabs',
    table: {
      category: 'Theme and layout',
      type: { summary: 'String' },
    },
    control: {
      type: 'color',
    },
  },
  fill: {
    description: 'If true, the tabs will use the available width',
    table: {
      category: 'Theme and layout',
      type: { summary: 'String' },
    },
    control: {
      type: 'radio',
      options: ['fixed', 'intrinsic'],
    },
    defaultValue: 'intrinsic',
  },
  orientation: {
    description: 'The orientation of the tab component',
    table: {
      category: 'Theme and layout',
      type: { summary: 'String' },
    },
    control: {
      type: 'radio',
      options: ['horizontal', 'vertical'],
    },
    defaultValue: 'horizontal',
  },
  arrows: {
    description: 'Shows arrows to move through the tabs',
    table: {
      disable: true,
      category: 'Theme and layout',
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: true,
  },
  fitTabs: {
    description: 'TBD',
    table: {
      category: 'Theme and layout',
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  noUnderline: {
    description: 'Hides underline decorator',
    table: {
      category: 'Theme and layout',
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  size: {
    description: 'Defines the size of the component based on a list of presets',
    table: {
      category: 'Theme and Layout',
      type: {
        summary: "'mini', 'compact', 'large', 'default'",
      },
    },
    control: {
      type: 'select',
      options: ['mini', 'compact', 'large', 'default'],
    },
    defaultValue: 'default',
  },
  children: {
    description: 'List of Tab components',
    table: {
      disable: true,
      type: { summary: 'ReactNode' },
    },
    control: {
      type: 'object',
    },
  },
  items: {
    description: 'List of Tab components defined via JSON',
    table: {
      disable: true,
      type: { summary: 'Array' },
    },
    control: {
      type: 'object',
    },
  },
  activeKey: {
    description: 'Sets the selected tab',
    table: {
      category: 'Control',
      type: { summary: 'String | Number' },
    },
    control: {
      type: 'text',
    },
  },
  initTab: {
    description: 'Sets the default selected tab',
    table: {
      category: 'Control',
      type: { summary: 'String | Number' },
    },
    control: {
      type: 'text',
    },
  },
  activateOnFocus: {
    description: 'Activate tabs when they receive focus',
    table: {
      category: 'Control',
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  onChange: {
    description: 'Calls an onChange event',
    table: {
      category: 'Events',
      type: { summary: 'Function' },
    },
    control: {
      type: 'function',
    },
  },
  renderAll: {
    description: 'Renders all tab content for SEO purposes regardless of tab active state',
    table: {
      disable: true,
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  // -----------------------------------
  id: { table: { disable: true } },
  story: { table: { disable: true } },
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
};
