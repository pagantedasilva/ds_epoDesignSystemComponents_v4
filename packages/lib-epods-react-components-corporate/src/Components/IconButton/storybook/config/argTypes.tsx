export const argTypes = {
  theme: {
    description: 'Defines the variant of the component',
    defaultValue: 'primary',
    table: {
      category: 'Theme',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'primary',
      },
    },
    control: {
      type: 'select',
      options: ['primary', 'secondary', 'tertiary', 'minimal', 'inverted', 'minimal-inverted'],
    },
  },
  size: {
    description: 'Defines the component size.',
    defaultValue: undefined,
    table: {
      category: 'Theme',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'medium',
      },
    },
    control: {
      type: 'select',
      options: ['small', 'medium', 'large', 'tiny'],
    },
  },
  shape: {
    description: 'Defines the shape variant of the component',
    defaultValue: undefined,
    table: {
      category: 'Theme',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'rounded',
      },
    },
    control: {
      type: 'select',
      options: ['circular', 'rounded', 'first', 'last'],
    },
  },
  isSelected: {
    description: 'Renders component in selected state',
    defaultValue: undefined,
    table: {
      category: 'Status',
      disable: false,
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: {
      type: 'boolean',
    },
  },
  disabled: {
    description: 'Renders component in disabled state',
    defaultValue: undefined,
    table: {
      category: 'Status',
      disable: false,
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: {
      type: 'boolean',
    },
  },
  type: {
    description: 'Defines the type of the component',
    defaultValue: undefined,
    table: {
      category: 'Internal',
      disable: true,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'button',
      },
    },
    control: {
      type: 'select',
      options: ['submit', 'reset', 'button'],
    },
  },
  isLoading: {
    description: 'Defines if the button is in a loading (async) state',
    defaultValue: undefined,
    table: {
      category: 'Status',
      disable: false,
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: {
      type: 'boolean',
    },
  },
  icon: {
    description: 'An icon rendered in the button',
    defaultValue: undefined,
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'ReactNode | String',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: {
      type: 'text',
    },
  },
  $as: {
    description: 'Allows to create a link with a button appareance',
    defaultValue: undefined,
    table: {
      category: 'Internal',
      disable: true,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: {
      type: 'text',
    },
  },
  onClick: {
    description: 'Calls an onClick event',
    defaultValue: undefined,
    table: {
      category: 'Events',
      disable: true,
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: {
      disable: true,
    },
  },
  onFocus: {
    description: 'Calls an onFocus event',
    defaultValue: undefined,
    table: {
      category: 'Events',
      disable: true,
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: {
      disable: true,
    },
  },
  onBlur: {
    description: 'Calls an onBlur event',
    defaultValue: undefined,
    table: {
      category: 'Events',
      disable: true,
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: {
      disable: true,
    },
  },
  story: { table: { disable: true }, hide: true },
  parentTheme: { table: { disable: true }, hide: true },
  groupPosition: { table: { disable: true }, hide: true },
  buttongroupShape: { table: { disable: true }, hide: true },
  key: { table: { disable: true }, hide: true },
  mode: { table: { disable: true }, hide: true },
};
