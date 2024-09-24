export const argTypes = {
  footerVariant: {
    table: { category: 'Theming and layout', disable: false },
    options: ['minimal', 'full'],
    description: 'Controls the variant',
    control: { type: 'select', options: ['minimal', 'full'] },
    defaultValue: 'minimal',
  },
  story: { table: { disable: true }, hide: true },
};
