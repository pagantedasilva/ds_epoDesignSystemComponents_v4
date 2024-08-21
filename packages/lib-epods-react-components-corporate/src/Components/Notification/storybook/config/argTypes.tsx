export const argTypes = {
  theme: {
    description: 'Define the colour code for a feedback variant',
    table: {
      category: 'Theming and layout',
      type: { summary: 'String' },
    },
    control: {
      type: 'select',
      options: ['message', 'info', 'warning', 'error'],
    },
    defaultValue: 'message',
  },
  closeable: {
    description: 'If true, adds a close feedback icon button',
    table: {
      category: 'Theming and layout',
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: true,
  },
  disableClearTooltip: {
    description: 'Clear tooltip is not displayed',
    table: {
      category: 'Theming and layout',
      type: { summary: 'Boolean' },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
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
  shadow: {
    description: 'Adds a shadow effect to the feedback component',
    table: {
      category: 'Theming and layout',
      type: { summary: 'Boolean' },
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
  },
  title: {
    description: 'Title text on the header',
    table: {
      category: 'Content',
      type: { summary: 'String' },
    },
    control: {
      type: 'text',
    },
    defaultValue: 'Feedback Title',
  },
  text: {
    description: 'Main text that displays the feedback message',
    table: {
      category: 'Content',
      type: { summary: 'String' },
    },
    control: {
      type: 'text',
    },
    defaultValue: 'This is an example of a feedback message',
  },
  externalLink: {
    description: 'External link that displays the feedback message',
    table: {
      category: 'Content',
      type: {
        summary: `{
        text: string;
        action?: (e?: any) => void;
      }`,
      },
    },
    control: {
      type: 'object',
      disable: true,
    },
  },
  link: {
    description: 'Link that displays the feedback message',
    table: {
      category: 'Content',
      type: {
        summary: `{
        text: string;
        url?: string;
        action?: (e?: any) => void;
      }`,
      },
    },
    control: {
      type: 'object',
    },
    defaultValue: {
      text: 'More information',
    },
  },
  children: {
    description: 'Additional uncontrolled elements to render',
    table: {
      disable: true,
      type: { summary: 'ReactNode' },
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
  story: {
    table: { disable: true },
  },
  id: {
    table: { disable: true },
  },
  key: {
    table: { disable: true },
  },
  ref: {
    table: { disable: true },
  },
  className: {
    table: { disable: true },
  },
  'root-ref': {
    table: { disable: true },
  },
  'root-role': {
    table: { disable: true },
  },
  'root-tabindex': {
    table: { disable: true },
  },
  'root-props': {
    table: { disable: true },
  },
  name: {
    table: { disable: true },
  },
  tabIndex: {
    table: { disable: true },
  },
  'input-props': {
    table: { disable: true },
  },
};
