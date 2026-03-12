// Storybook argTypes for Grid/Container stories
export const argTypes = {
  selected2: {
    name: 'Layout Mode',
    description: 'Controls the layout mode (Default, Sidebar, No Gutter)',
    control: {
      type: 'select',
      options: ['default', 'sidebar', 'no-gutter'],
    },
    defaultValue: 'sidebar',
    table: {
      category: 'State',
    },
  },
  selected3: {
    name: 'Display Options',
    description: 'Controls display options (Grid, Background, Cards)',
    control: {
      type: 'check',
      options: ['show-grid', 'show-background', 'show-cards'],
    },
    defaultValue: ['show-grid', 'show-cards'],
    table: {
      category: 'State',
    },
  },
  container: {
    name: 'Container Type',
    description: 'Container class name',
    control: {
      type: 'select',
      options: ['container', 'container-fluid', 'container-xl', 'container-fixed'],
    },
    defaultValue: 'container',
    table: {
      category: 'State',
    },
  },
};
