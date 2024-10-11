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
    description: "Icon: Only for the 'List' variant",
    control: { type: 'text' },
    defaultValue: 'open_in_new',
  },
  children: {
    table: { category: 'Content' },
    description: 'Describes where the user is linked or what the link contains',
    control: { type: 'string' },
    defaultValue: 'Label content',
  },
  href: {
    table: { category: 'Content' },
    description: 'Href direction',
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
