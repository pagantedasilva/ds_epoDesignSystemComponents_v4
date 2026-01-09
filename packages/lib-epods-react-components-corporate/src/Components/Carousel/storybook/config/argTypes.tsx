export const argTypes = {
  circular: {
    description: 'Set if the carousel loops',
    table: {
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: true,
      },
    },
    defaultValue: true,
    control: { type: 'boolean' },
  },
  overrides: { table: { disable: true }, type: 'object', description: 'To override component`s styles' },
  type: {
    description: 'Type of the carousel indicator dots',
    table: {
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'default',
      },
    },
    defaultValue: 'default',
    control: { type: 'radio', options: ['default', 'inverted'] },
  },
  responsiveOptions: {
    description: 'Responsive breakpoints and visible items configuration.',
    table: {
      type: {
        summary: 'Array<{ breakpoint: string; numVisible: number; numScroll: number }>',
      },
      defaultValue: {
        summary: `[]`,
      },
    },
    control: { type: 'object' },
  },
};
