import React from 'react';

export const argTypes = {
  theme: {
    description: 'Define the colour code for a feedback variant',
    table: { category: 'Theming and layout' },
    options: ['positive', 'info', 'warning', 'negative', 'nuetral'],
    type: 'select',
  },
  showIcon: {
    table: { category: 'Theming and layout' },
    type: 'boolean',
  },
  closeable: {
    description: 'If true, adds a close feedback icon button',
    table: { category: 'Theming and layout' },
    type: 'boolean',
  },
  disableClearTooltip: {
    description: 'Clear tooltip is not displayed',
    table: {
      table: { category: 'Theming and layout' },
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    type: 'boolean',
  },
  autoHideDuration: {
    description:
      'The number of milliseconds to wait before automatically dismissing a feedback message. This behaviour is disabled when the value is set to 0.',
    table: { category: 'Theming and layout' },
    type: 'number',
    name: (
      <>
        {'autoHideDuration'} <small style={{ color: '#666' }}>{'(ms)'}</small>
      </>
    ),
  },
  shadow: { description: 'Notification box shadow', table: { category: 'Theming and layout' }, type: 'boolean' },
  title: {
    description: 'Title text on the header',
    table: { category: 'Content' },
    type: 'string',
  },
  text: {
    description: 'Main text that displays the feedback message',
    table: { category: 'Content' },
    type: 'string',
  },
  externalLink: { table: { disable: true } },
  link: { table: { disable: true } },
  children: {
    description: 'Additional uncontrolled elements to render',
    table: { disable: true },
  },
  onClose: {
    description: 'Calls an onClose event',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
  },
  onFocus: {
    description: 'Calls an onFocus event',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
  },
  onBlur: {
    description: 'Calls an onBlur event',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
  },
  onMouseEnter: {
    description: 'Calls an onMouseEnter event',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
  },
  onMouseLeave: {
    description: 'Calls an onMouseLeave event',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
  },
  // -----------------------------------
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
