export const argTypes = {
  theme: {
    description: 'Defines the variant of the component',
    table: { category: 'Theme and layout' },
    control: {
      type: 'select',
      options: ['light', 'dark'],
      defaultValue: 'light',
    },
  },
  children: {
    description: 'Content of the badge',
    table: {
      category: 'Content',
    },
    control: { type: 'text' },
  },
  outline: {
    description: 'Set an outline on the element',
    table: { category: 'Theme and layout' },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  ariaLabel: { table: { disable: true } },
  id: { table: { disable: true } },
  ref: { table: { disable: true } },
  className: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  story: { table: { disable: true }, hide: true },
};
