export const argTypes = {
  closeable: {
    description: 'If true, adds a close tag icon button',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
    },
    type: 'boolean',
  },
  disabled: {
    description: 'Renders component in a disabled state',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
    },
    type: 'boolean',
  },
  variant: {
    description: '',
    table: { category: 'Theme and layout', disable: true },
  },
  theme: {
    description: 'Defines the variant of the component',
    table: {
      category: 'Theme and layout',
      type: {
        summary: ['indigo', 'cyan', 'blue-grey', 'outline', 'outline-indigo', 'outline-cyan', 'outline-blue-grey'],
      },
    },
    options: ['indigo', 'cyan', 'blue-grey', 'outline', 'outline-indigo', 'outline-cyan', 'outline-blue-grey'],
    type: 'select',
  },
  size: {
    description: 'Defines the size of the component based on a list of presets',
    table: {
      category: 'Theme and layout',
      type: {
        summary: ['default', 'compact', 'mini', 'large'],
      },
    },
    type: 'select',
    options: ['default', 'compact', 'mini', 'large'],
  },
  customColor: {
    description: 'The background colour applied to a tag',
    table: { category: 'Theme and layout' },
    control: { type: 'color' },
  },
  textColor: {
    description: 'The label colour applied to a tag',
    table: { category: 'Theme and layout' },
    control: { type: 'color' },
  },
  hoverColor: {
    description: 'The hover colour for the button element',
    table: { category: 'Theme and layout' },
    control: { type: 'color' },
  },
  activeColor: {
    description: 'The active colour for the button element',
    table: { category: 'Theme and layout' },
    control: { type: 'color' },
  },
  actionIconColor: {
    description: 'The icon colour for the action button element',
    table: { category: 'Theme and layout' },
    control: { type: 'color' },
  },
  title: {
    description: '',
    table: { disable: true },
  },
  onActionClick: {
    description: 'Calls an onActionClick event',
    table: {
      category: 'Events',
      type: {
        summary: '((e: Event, children?: ReactNode) => void)',
      },
    },
  },
  onActionKeyDown: {
    description: 'Calls an onActionKeyDown event',
    table: {
      category: 'Events',
      type: {
        summary: '((e: Event, children?: ReactNode) => void)',
      },
    },
  },
  onClick: {
    description: 'Calls an onClick event',
    table: {
      category: 'Events',
      type: {
        summary: '((event: Event) => any)',
      },
    },
  },
  onKeyDown: {
    description: 'Calls an onKeyDown event',
    table: {
      category: 'Events',
      type: {
        summary: '((event: Event) => any)',
      },
    },
  },
  actionHoverColor: {
    description: 'The hover colour for the action button element',
    table: { disable: true },
  },
  actionActiveColor: {
    description: 'The active colour for the action button element',
    table: { disable: true },
  },
  story: { table: { disable: true } },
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
};
