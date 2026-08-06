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
    description: 'Toggles the position of the tab bar and the tab panel (e.g. panel above bar)',
    table: {
      category: 'Theme and layout',
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
  },
  fill: {
    description:
      "Controls how tabs are sized: 'intrinsic' uses each tab's natural width, 'fixed' distributes available width equally across all tabs",
    table: {
      category: 'Theme and layout',
      type: { summary: "'fixed' | 'intrinsic'" },
      defaultValue: { summary: 'intrinsic' },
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
      disable: true,
      category: 'Theme and layout',
      type: { summary: "'horizontal' | 'vertical'" },
      defaultValue: { summary: 'horizontal' },
    },
    control: {
      type: 'radio',
      options: ['horizontal', 'vertical'],
    },
    defaultValue: 'horizontal',
  },
  arrows: {
    description: 'Shows left/right scroll arrows when tabs overflow the container. Enabled by default.',
    table: {
      disable: true,
      category: 'Theme and layout',
      type: { summary: 'Boolean' },
      defaultValue: { summary: true },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: true,
  },
  fitTabs: {
    description: 'Stretches each tab to fill the available tab-bar width evenly',
    table: {
      category: 'Theme and layout',
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  noUnderline: {
    description: 'Hides the active-tab underline indicator',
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
      category: 'Theme and layout',
      type: { summary: "'mini' | 'compact' | 'default' | 'large'" },
      defaultValue: { summary: 'default' },
    },
    control: {
      type: 'select',
      options: ['mini', 'compact', 'large', 'default'],
    },
    defaultValue: 'default',
  },
  children: {
    description: 'List of `Tab` (or `ChipTab`) components',
    table: {
      disable: true,
      type: { summary: 'ReactNode' },
    },
    control: {
      type: 'object',
    },
  },
  items: {
    description: 'Alternative to `children`, defines tabs via a JSON array of `TItem` objects',
    table: {
      disable: true,
      type: { summary: 'TItem[]' },
    },
    control: {
      type: 'object',
    },
  },
  activeKey: {
    description: 'Controlled: sets the currently selected tab key',
    table: {
      category: 'Control',
      type: { summary: 'String | Number' },
    },
    control: {
      type: 'text',
    },
  },
  initTab: {
    description: 'Uncontrolled: sets the initially selected tab by index (zero-based)',
    table: {
      category: 'Control',
      type: { summary: 'Number' },
      defaultValue: { summary: 0 },
    },
    control: {
      type: 'number',
    },
  },
  activateOnFocus: {
    description: 'If true, a tab becomes selected as soon as it receives keyboard focus (automatic activation)',
    table: {
      category: 'Control',
      type: { summary: 'Boolean' },
      defaultValue: { summary: false },
    },
    control: {
      type: 'boolean',
    },
  },
  onChange: {
    description: 'Callback fired when the active tab changes, receives `{ activeKey: React.Key }`',
    table: {
      category: 'Events',
      type: { summary: '({ activeKey: React.Key }) => void' },
    },
    action: 'onChange',
  },
  onTabChange: {
    description: 'Callback fired when the active tab changes, receives `{ activeKey: React.Key }`',
    table: {
      category: 'Events',
      type: { summary: '({ activeKey: React.Key }) => void' },
    },
    action: 'onTabChange',
  },
  renderAll: {
    description: 'Renders all tab panel contents in the DOM at once, regardless of which tab is active.',
    table: {
      disable: true,
      type: { summary: 'Boolean' },
      defaultValue: { summary: false },
    },
    control: {
      type: 'boolean',
    },
  },
};
