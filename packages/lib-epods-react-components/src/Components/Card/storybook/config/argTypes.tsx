export const argTypes = {
  icon: {
    description: 'Icon for the header',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'ReactNode',
      },
    },
    defaultValue: 'home',
    control: { type: 'text' },
  },
  header: {
    description: 'Header of the card',
    table: {
      category: 'Content',
      type: {
        summary: 'ReactNode',
      },
    },
    control: { type: 'text' },
    defaultValue: 'Card title',
  },
  size: {
    description: 'Changes spacing of card',
    table: {
      category: 'Theme and layout',
      type: {
        summary: ['default', 'compact'],
      },
    },
    control: { type: 'select', options: ['default', 'compact'] },
    defaultValue: 'default',
  },
  hideHeader: {
    description: 'Hides the header',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'boolean',
      },
    },
    control: { type: 'boolean' },
  },
  headerEllipsis: {
    description: 'Cuts the header text and adds "..." at the end',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'boolean',
      },
    },
    control: { type: 'boolean' },
  },
  headerBackground: {
    description: 'Header background color',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'string',
      },
    },
    control: { type: 'color' },
  },
  bodyBackgroundColor: {
    description: 'Body background color',
    table: {
      category: 'Theme and layout',
    },
    control: {
      type: 'color',
    },
  },
  expanded: {
    description: 'Expands the card using all the available height',
    table: {
      disable: true,
    },
  },
  hideSeparator: {
    description: 'Hides the horizontal separator of the header',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'boolean',
      },
    },
    control: { type: 'boolean' },
  },
  children: {
    description: 'Content of the card',
    table: {
      category: 'Content',
      type: {
        summary: 'ReactNode',
      },
    },
    control: { type: 'object' },
  },
  contentProps: {
    description: 'Injects properties',
    table: {
      category: 'Control',
      type: {
        summary: 'Object',
      },
    },
    control: { type: 'object' },
  },
  contentStyles: {
    description: 'Injects styles',
    table: {
      category: 'Control',
      type: {
        summary: 'Object',
      },
    },
    control: { type: 'object' },
  },
  // -----------------------------------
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
  story: { table: { disable: true }, hide: true },
};
