export const argTypes = {
  children: {
    description: 'Used to get the child elements of the component.',
    table: {
      disable: true,
      category: 'content',
    },
  },
  gutterSize: {
    description: 'Size of the divider in pixels.',
    table: {
      disable: true,
      category: 'content',
      defaultValue: { summary: 1 },
    },
    type: 'number',
  },
  layout: {
    description: 'Orientation of the panels, valid values are "horizontal" and "vertical".',
    table: {
      category: 'content',
      defaultValue: { summary: 'horizontal' },
    },
    type: 'select',
    options: ['horizontal', 'vertical'],
  },
  allowResize: {
    description: 'Enable resizing functionality in the Splitter.',
    table: {
      category: 'behavior',
      defaultValue: { summary: 'true' },
    },
    type: 'boolean',
  },
  stateKey: {
    description: 'Storage identifier of a stateful Splitter.',
    table: {
      disable: true,
      category: 'state',
      defaultValue: { summary: 'null' },
    },
    type: 'string',
  },
  stateStorage: {
    description:
      'Defines where a stateful splitter keeps its state, valid values are "session" for sessionStorage and "local" for localStorage.',
    table: {
      disable: true,
      category: 'state',
      defaultValue: { summary: 'session' },
    },
    type: 'select',
    options: ['local', 'session'],
  },
  step: {
    description: 'Step factor to increment/decrement the size of the panels while pressing the arrow keys.',
    table: {
      category: 'behavior',
      defaultValue: { summary: 5 },
    },
    type: 'number',
  },
  unstyled: {
    description: 'When enabled, it removes component-related styles in the core.',
    table: {
      category: 'styling',
      defaultValue: { summary: false },
    },
    type: 'boolean',
  },
  pt: {
    description: 'Uses to pass attributes to DOM elements inside the component.',
    table: {
      disable: true,
      category: 'advanced',
      defaultValue: { summary: 'null' },
    },
  },
  ptOptions: {
    description: 'Used to configure passthrough (pt) options of the component.',
    table: {
      disable: true,
      category: 'advanced',
      defaultValue: { summary: 'null' },
    },
  },
  onGutterDoubleClick: {
    description: 'A callback function triggered on a gutter double-click event.',
    table: {
      disable: true,
      category: 'advanced',
      defaultValue: { summary: 'null' },
    },
  },
};
