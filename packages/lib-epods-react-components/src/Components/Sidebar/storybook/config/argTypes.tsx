export const argTypes = {
  widthExpanded: {
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'string',
      },
    },
    control: { type: 'text' },
    description: 'Set the width when the sidebar is expanded',
    defaultValue: '300px',
  },
  defaultIsCollapsed: {
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'boolean',
      },
    },
    control: { type: 'boolean' },
    description: 'Sets the default state (opened/collapsed) for the sidebar',
    defaultValue: true,
  },
  collapseButtonPlacement: {
    table: {
      category: 'Theme and layout',
      type: {
        summary: ['top', 'bottom'],
      },
    },
    control: { type: 'select' },
    description: 'Defines the placement of the collapse/expand button on the sidebar',
    options: ['top', 'bottom'],
    defaultValue: 'top',
  },
  fit: {
    description: 'Specifies if the sidebar should fit the parent container',
    table: { category: 'Layout', disable: true },
    control: { type: 'boolean' },
  },
  items: {
    description: 'List of items to display in the sidebar',
    table: { category: 'Content', disable: true },
    control: { type: 'object' },
  },
  bottomGroup: {
    description: 'SidebarGroup that stays fixed at the bottom part of the sidebar (before the collapse button)',
    table: { category: 'Content', disable: true },
    control: { type: 'object' },
  },
  onIsCollapsedChange: {
    description: 'Callback function triggered when sidebar collapsed state changes',
    table: { category: 'Events', disable: true },
  },
  hideCollapseButton: {
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'boolean',
      },
    },
    control: { type: 'boolean' },
    description: 'Hides the collapse/expand button from the component',
    defaultValue: false,
  },
  asOverlay: {
    description: 'Shows the sidebar as an overlay',
    table: { category: 'Theme and layout' },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  expandAsOverlay: {
    description: 'Shows the sidebar as an overlay',
    table: { category: 'Theme and layout' },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  onlyExpandOnClick: {
    description: 'Expands the sidebar only when clicked the expand button and not on hover',
    table: { category: 'Theme and layout' },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  size: {
    description: 'Defines the size of the component based on a list of presets',
    table: { category: 'Theme and layout' },
    control: {
      type: 'select',
      options: ['mini', 'compact', 'default', 'large'],
    },
    defaultValue: 'default',
  },
  story: { table: { disable: true } },
};
