export const argTypes = {
  type: {
    table: { category: 'Theming & Layout' },
    description: 'Select the type of the `CategoryLabel`',
    control: { type: 'select', options: ['regular', 'special-promo', 'social-media'] },
    defaultValue: 'regular',
    options: ['regular', 'special-promo', 'social-media'],
  },
  platform: {
    table: { category: 'Theming & Layout' },
    description: 'Select the social media platform icon to display. Only used when `type` is "social-media".',
    control: { type: 'select', options: ['Facebook', 'X', 'LinkedIn', 'Youtube', 'TikTok', 'Instagram'] },
    defaultValue: 'Facebook',
    options: ['Facebook', 'X', 'LinkedIn', 'Youtube', 'TikTok', 'Instagram'],
  },
  children: {
    table: { category: 'Content' },
    description: 'Text content of the label. Ignored when `type` is "social-media".',
    control: { type: 'text' },
    defaultValue: 'Label text',
  },
  story: {
    table: { disable: true },
    control: false,
    hide: true,
  },
};
