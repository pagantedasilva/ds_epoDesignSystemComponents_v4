export const argTypes = {
  variant: {
    table: { category: 'Theming and layout', disable: false },
    options: ['variantOne', 'variant 2'],
    description: 'Controls the variant',
    control: { type: 'select', options: ['variantOne', 'variant 2'] },
    defaultValue: 'variantOne',
  },
  position: {
    table: { category: 'Theming and layout', disable: false },
    options: ['left', 'right'],
    description: 'Controls how to position the label.',
    control: { type: 'select', options: ['left', 'right'] },
    defaultValue: 'left',
  },
  labelText: {
    table: { category: 'Content' },
    description:
      'Content of the label',
    control: { type: 'text' },
    defaultValue: 'Label text',
  },
  // story: { table: { disable: true }, hide: true },
};
