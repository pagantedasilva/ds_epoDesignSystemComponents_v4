export const argTypes = {
  variant: {
    table: { category: 'Theming and layout', disable: false },
    options: ['facebook', 'twitter', 'linkedin', 'youtube', 'tiktok', 'instagram'],
    description: 'Controls the variant',
    control: { type: 'select', options: ['facebook', 'twitter', 'linkedin', 'youtube', 'tiktok', 'instagram'] },
    defaultValue: 'facebook',
  }
};