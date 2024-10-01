export const argTypes = {
  variant: {
    table: { category: 'Theming and layout', disable: false },
    options: ['regular', 'promotional', 'social-media'],
    description: 'Controls the variant',
    control: { type: 'select', options: ['regular', 'promotional', 'social-media'] },
    defaultValue: 'regular',
  },
  position: {
    table: { category: 'Theming and layout', disable: false },
    options: ['left', 'right'],
    description: 'Controls how to position the label.',
    control: { type: 'select', options: ['left', 'right'] },
    defaultValue: 'right',
  },
  mediaIcon: {
    table: { category: 'Theming and layout' },
    options: ['Facebook', 'Twitter', 'Linkedin', 'Youtube', 'TikTok', 'Instagram'],
    description:
      'Icon to use for social-media variant. It will be displayed if (variant == social-media) and (mediaIcon is not empty). Otherwise labelText will be displayed instead.',
      control: { type: 'select', options: ['Facebook', 'Twitter', 'Linkedin', 'Youtube', 'TikTok', 'Instagram']},
    defaultValue: 'Facebook',
  },
  labelText: {
    table: { category: 'Content' },
    description:
      'Content of the label. It will be displayed if (variant is not social-media) or (mediaIcon is empty empty). Otherwise mediaIcon will be displayed instead.',
    control: { type: 'text' },
    defaultValue: 'Label text',
  },
  story: { table: { disable: true }, hide: true },
};
