export const argTypes = {
  type: {
    description: 'Define the notification variant.',
    table: {
      category: 'Theming and layout',
      type: { summary: 'String' },
    },
    control: {
      type: 'select',
      options: ['message', 'information', 'warning', 'error'],
    },
    defaultValue: 'message',
  },

  closeable: {
    description: 'If true, allows the user to dismiss the notification.',
    table: {
      category: 'Theming and layout',
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: true,
  },

  autoHideDuration: {
    description:
      'The number of milliseconds to wait before automatically dismissing a feedback message. This behaviour is disabled when the value is set to 0.',
    table: {
      category: 'Theming and layout',
      type: { summary: 'Number' },
    },
    control: {
      type: 'number',
    },
  },

  title: {
    description: 'Title text on the header.',
    table: {
      category: 'Content',
      type: { summary: 'String' },
    },
    control: {
      type: 'text',
    },
  },

  children: {
    description: 'Content that is rendered below the notification header.',
    table: {
      type: { summary: 'ReactNode' },
    },
    control: {
      disable: true,
      type: 'object',
    },
  },

  showIcon: {
    description: 'If true, shows the icon next to the message.',
    table: {
      category: 'Theming and layout',
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: true,
  },

  link: {
    description: 'Props passed to the optional action link.',
    table: {
      category: 'Content',
      type: {
        summary: '{ text: string; url?: string; action?: (e?: any) => void }',
      },
    },
    control: {
      type: 'object',
    },
  },

  stylesOverrides: {
    description: 'Overrides for styles applied to the notification structure.',
    table: {
      category: 'Theming and layout',
      type: {
        summary: 'StylesOverrides',
      },
    },
    control: {
      type: 'object',
    },
  },

  onClose: {
    description: 'Calls an onClose event',
    table: {
      category: 'Events',
      type: { summary: '(event) => void' },
    },
    control: {
      disable: true,
    },
  },
  onFocus: {
    description: 'Calls an onFocus event',
    table: {
      category: 'Events',
      type: { summary: '(event) => void' },
    },
    control: {
      disable: true,
    },
  },
  onBlur: {
    description: 'Calls an onBlur event',
    table: {
      category: 'Events',
      type: { summary: '(event) => void' },
    },
    control: {
      disable: true,
    },
  },
  onMouseEnter: {
    description: 'Calls an onMouseEnter event',
    table: {
      category: 'Events',
      type: { summary: '(event) => void' },
    },
    control: {
      disable: true,
    },
  },
  onMouseLeave: {
    description: 'Calls an onMouseLeave event',
    table: {
      category: 'Events',
      type: { summary: '(event) => void' },
    },
    control: {
      disable: true,
    },
  },

  story: { table: { disable: true } },
  id: { table: { disable: true } },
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
