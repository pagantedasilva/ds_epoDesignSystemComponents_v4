export const argTypes = {
  variant: {
    table: { category: 'Theming and layout', disable: false },
    options: ['Standalone', 'External', 'List', 'Inline'],
    description: 'Use the links (either variant) to connect users to a different page or further information',
    control: { type: 'select', options: ['Standalone', 'External', 'List', 'Inline'] },
    defaultValue: 'Standalone',
  },
  icon: {
    table: { category: 'Content' },
    description:
      'Icon: Only for the \'LIst\' variant',
    control: { type: 'text' },
    defaultValue: 'open_in_new',
  },
  label: {
    table: { category: 'Content' },
    description:
      'Label: describes where the user is linked or what the link contains',
    control: { type: 'text' },
    defaultValue: 'Label text',
  },
  url: {
    table: { category: 'Content' },
    description:
      'URL',
    control: { type: 'text' },
    defaultValue: '#',
  },
  size: {
    table: { category: 'Theming and layout', disable: false },
    options: ['normal', 'small'],
    description: 'Link size',
    control: { type: 'select', options: ['normal', 'small'] },
    defaultValue: 'normal',
  },
  // story: { table: { disable: true }, hide: true },
};
