export const argTypes = {
  soMeIconsVariant: {
    table: { category: 'Theming and layout', disable: false },
    options: ['Facebook', 'Twitter', 'Linkedin', 'Youtube', 'TikTok', 'Instagram'],
    description: 'Controls the variant',
    control: { type: 'select', options: ['Facebook', 'Twitter', 'Linkedin', 'Youtube', 'TikTok', 'Instagram'] },
    defaultValue: 'Facebook',
  },
};
