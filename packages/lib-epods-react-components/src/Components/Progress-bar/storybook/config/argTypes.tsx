export const argTypes = {
  value: {
    description: 'Progress bar value (between 0 to 100)',
    table: { category: 'Progress control', type: { summary: 'number' } },
    control: { disable: true },
  },
  successValue: {
    description: 'Sets a custom completion value (100 by default)',
    table: { category: 'Progress control', type: { summary: 'number' } },
    control: { type: 'number' },
    defaultValue: 100,
  },
  steps: {
    description: 'Defines the number of steps included in the progress bar (min value 1) ',
    table: { category: 'Progress control', type: { summary: 'number' } },
    control: { type: 'number', min: 1 },
    defaultValue: 1,
  },
  infinite: {
    description: 'Shows an infinite progress bar',
    table: { category: 'Theming and layout', type: { summary: 'boolean' } },
    control: { type: 'boolean' },
    defaultValue: 0,
  },
  size: {
    description: 'Defines the size of the component',
    table: { category: 'Theming and layout' },
    options: ['small', 'large'],
    control: { type: 'select' },
    defaultValue: 'large',
  },
  barcolor: {
    description: 'Defines the colour of the progress bar',
    table: { category: 'Theming and layout' },
    control: { type: 'color' },
  },
  showLabel: {
    description: 'Shows the progress bar label',
    table: { category: 'Content', type: { summary: 'boolean' } },
    control: { type: 'boolean' },
    defaultValue: 1,
  },
  getProgressLabel: {
    description: 'Allows a custom label to be displayed',
    table: {
      category: 'Methods',
      type: {
        summary: '((value: number, maxValue: number, minValue: number) => ReactNode)',
      },
    },
    control: { disable: true },
  },
  // -----------------------------------
  id: { table: { disable: true } },
  story: { table: { disable: true } },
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
