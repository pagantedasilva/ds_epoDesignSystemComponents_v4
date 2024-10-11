export const argTypes = {
  variant: {
    description: 'Controls the variant',
    table: { category: 'Theming and layout'},
    control: { 
      type: 'select', 
      options: ['Calendar flyout', 'Month-year-picker'] 
    },
    defaultValue: 'Calendar flyout',
  },
  dataType: {
    description: 'Controls the type of selection. Only needed for Calendar flyout variant',
    table: { category: 'Theming and layout'},
    control: { 
      type: 'select', 
      options: ['Single date', 'Dates range'] 
    },
    defaultValue: 'Single date',
  },
  value: {
    description: 'Selected date',
    table: {
      category: 'Options',
      type: {
        summary: 'Date()',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    defaultValue: undefined,
  },
  // position: {
  //   table: { category: 'Theming and layout', disable: false },
  //   options: ['left', 'right'],
  //   description: 'Controls how to position the label.',
  //   control: { type: 'select', options: ['left', 'right'] },
  //   defaultValue: 'left',
  // },
  // labelText: {
  //   table: { category: 'Content' },
  //   description:
  //     'Content of the label',
  //   control: { type: 'text' },
  //   defaultValue: 'Label text',
  // },
  // story: { table: { disable: true }, hide: true },
};
