export const argTypes = {
  icon: {
    description: 'Defines the rendered icon',
    type: {
      required: true,
    },
    control: {
      type: 'text',
    },
    table: {
      category: 'Appearance',
      type: {
        summary: 'String',
      },
    },
  },
  size: {
    description: 'Defines the size of the icon',
    control: {
      type: 'select',
      options: ['x-small', 'small', 'medium', 'large', 'x-large'],
    },
    type: {
      required: false,
    },
    table: {
      category: 'Appearance',
      type: {
        summary: "'x-small' | 'small' | 'medium' | 'large' | 'x-large' | String",
      },
      defaultValue: {
        summary: 'small',
      },
    },
  },
  color: {
    description: 'Defines the color of the icon',
    control: {
      type: 'text',
    },
    type: {
      required: false,
    },
    table: {
      category: 'Appearance',
      type: {
        summary: "'success' | 'error' | 'warning' | 'info' | String",
      },
      defaultValue: {
        summary: 'inherit',
      },
    },
  },
};
