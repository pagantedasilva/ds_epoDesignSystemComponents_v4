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
  size: {
    description: 'Sets the size density for the panel',
    table: {
      category: 'Appearance',
      type: {
        summary: 'default | compact',
      },
    },
    control: {
      type: 'select',
      options: ['default', 'compact'],
    },
    defaultValue: 'default',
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
    description:
      'Determines how many panels may be expanded at a time. If set to true it will collapse a current panel when a new panel is expanded. If set to false more than one panel may be expanded at a time.',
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
