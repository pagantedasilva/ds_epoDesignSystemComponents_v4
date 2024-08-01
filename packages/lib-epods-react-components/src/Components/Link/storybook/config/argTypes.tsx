export const argTypes = {
  disabled: {
    table: { category: 'Theme and layout', type: { summary: 'boolean' } },
    description: 'Renders component in disabled state',

    control: { type: 'boolean' },
  },
  iconBefore: {
    table: { category: 'Theme and layout', type: { summary: 'ReactNode' } },
    control: { type: 'text' },
    description: 'An icon rendered at the start of the input',
  },
  iconAfter: {
    table: { category: 'Theme and layout', type: { summary: 'ReactNode' } },
    description: 'An icon rendered at the end of the input',
    control: { type: 'text' },
    defaultValue: 'open_in_new',
  },
  children: { table: { disable: true } },
  size: {
    table: { category: 'Theme and layout', type: { summary: 'string' } },
    description: 'Sizes of the link',
    control: { type: 'select', options: ['mini', 'compact', 'default'] },
    defaultValue: 'default',
  },
  as: {
    table: {
      category: 'Theme and layout',
      type: {
        summary: `e.g. 'button'`,
      },
    },
    control: { type: 'text' },
  },
  // -----------------------------------
  to: { table: { disable: true } },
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
