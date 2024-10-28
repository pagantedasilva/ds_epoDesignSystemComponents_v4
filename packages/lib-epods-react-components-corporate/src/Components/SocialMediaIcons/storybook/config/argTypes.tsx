export const argTypes = {
  variant: {
    table: { category: 'Theming and layout', disable: false },
    options: ['Facebook', 'Twitter', 'LinkedIn', 'Youtube', 'TikTok', 'Instagram'],
    description: 'Controls the variant',
    control: { type: 'select', options: ['Facebook', 'Twitter', 'LinkedIn', 'Youtube', 'TikTok', 'Instagram'] },
    defaultValue: 'Facebook',
  },
};
