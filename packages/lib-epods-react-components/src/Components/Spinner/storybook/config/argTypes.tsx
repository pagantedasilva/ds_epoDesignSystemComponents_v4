export const argTypes = {
  size: {
    description: 'Defines the size of the component based on a list of presets',
    table: { category: 'Theme and size', type: { summary: ['small', 'medium', 'large'] } },
    options: ['small', 'medium', 'large'],
    type: 'select',
  },
  theme: {
    description: 'Defines the variant of the component',
    table: { category: 'Theme and size', type: { summary: ['default', 'error', 'warning', 'inherit', 'success'] } },
    options: ['default', 'error', 'warning', 'inherit', 'success'],
    type: 'select',
  },
  loadingText: {
    description: 'For the medium and large spinner, shows a label',
    table: { category: 'Theme and size', type: { summary: 'boolean' } },
    control: { type: 'boolean' },
  },
  customSize: {
    description: 'Defines the size of the component',
    table: { category: 'Theme and size', type: { summary: 'string' } },
    type: 'string',
  },
  customWidth: {
    description: 'TBD',
    table: { category: 'Theme and size', type: { summary: 'string' } },
    type: 'string',
  },
  customTrackColor: {
    description: 'TBD',
    table: { category: 'Theme and size', type: { summary: 'string' } },
    type: 'string',
  },
  customActiveColor: {
    description: 'TBD',
    table: { category: 'Theme and size', type: { summary: 'string' } },
    type: 'string',
  },
  story: { table: { disable: true } },
  id: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  className: { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
};
