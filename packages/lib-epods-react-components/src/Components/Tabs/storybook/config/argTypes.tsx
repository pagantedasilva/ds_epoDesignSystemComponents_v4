export const argTypes = {
  disabled: {
    description: 'Renders component in disabled state',
    table: { category: 'Theme and layout' },
    control: { type: 'boolean' },
  },
  reverse: {
    description: 'Toggles the position of the tabs and content',
    table: { category: 'Theme and layout' },
    control: { type: 'boolean' },
  },
  headerColor: {
    description: 'Sets a background for the tabs',
    table: { category: 'Theme and layout' },
    control: { type: 'boolean' },
  },
  fill: {
    description: 'If true, the tabs will use the available width',
    table: { category: 'Theme and layout' },
    options: ['fixed', 'intrinsic'],
    control: {
      type: 'radio',
    },
    defaultValue: 'intrinsic',
  },
  orientation: {
    description: 'The orientation of the tab component',
    table: { category: 'Theme and layout' },
    options: ['horizontal', 'vertical'],
    control: {
      type: 'radio',
    },
    defaultValue: 'horizontal',
  },
  arrows: {
    description: 'Shows arrows to move through the tabs',
    table: { disable: false, category: 'Theme and layout' },
    control: { type: 'boolean' },
  },
  fitTabs: {
    description: 'TBD',
    table: { category: 'Theme and layout' },
    control: { type: 'boolean' },
  },
  noUnderline: {
    description: 'Hides underline decorator',
    table: { category: 'Theme and layout' },
    control: { type: 'boolean' },
  },
  size: {
    description: 'Defines the size of the component based on a list of presets',
    table: {
      category: 'Theme and Layout',
      type: {
        summary: "'mini', 'compact', 'large', 'default'",
      },
    },
    options: ['mini', 'compact', 'large', 'default'],
    control: { type: 'select' },
    defaultValue: 'default',
  },
  children: {
    description: 'List of Tab component',
    table: { disable: true },
  },
  items: {
    description: 'List of Tab components definded via JSON',
    table: { disable: true },
  },
  activeKey: {
    description: 'Sets the selected tab',
    table: { category: 'Control' },
    control: { type: 'text' },
  },
  initTab: {
    description: 'Sets the default selected tab',
    table: { category: 'Control' },
    control: { type: 'number' },
  },
  activateOnFocus: {
    description: 'Activate tabs when they receive focus',
    table: { category: 'Control' },
    control: { type: 'boolean' },
  },
  onChange: {
    description: 'Calls an onChange event',
    table: { category: 'Events' },
  },
  renderAll: {
    description: 'Renders all tab content for SEO purposes regardless of tab active state',
    table: { disable: true },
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
