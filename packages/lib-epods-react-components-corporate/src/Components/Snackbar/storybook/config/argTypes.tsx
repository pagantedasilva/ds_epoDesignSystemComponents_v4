import React from 'react';

export const argTypes = {
  theme: {
    description: 'Define the colour code for a feedback variant',
    table: { category: 'Theming and layout' },
    control: { type: 'select', options: ['positive', 'info', 'warning', 'negative'] },
  },
  closeable: {
    description: 'If true, adds a close feedback icon button',
    type: 'boolean',
    defaultValue: {
      summary: true,
    },
    table: { disable: true },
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
  title: {
    description: 'Title text that appears in bold',
    table: {
      category: 'Content',
      type: {
        summary: 'React.Node',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: { type: 'text' },
    defaultValue: undefined,
  },
  text: {
    description: 'Main text that displays the feedback message',
    table: {
      category: 'Content',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    defaultValue: 'This is an example of a feedback message',
    control: { type: 'text' },
  },
  multiline: {
    description: 'Render text in multiline or not (render as truncated)',
    table: {
      category: 'Content',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: 'false',
      },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  // linkOnFooter: {
  //   description:
  //     'Render link on footer below the main content (By default is false, But with undefined SnackBar component will render link at footer for small screen)',
  //   table: {
  //     category: 'Content',
  //     type: {
  //       summary: 'Boolean',
  //     },
  //     defaultValue: {
  //       summary: 'undefined',
  //     },
  //   },
  //   defaultValue: undefined,
  //   control: { type: 'boolean' },
  // },
  displayTitleOnTooltip: {
    description: 'Hide title in tooltip',
    table: {
      category: 'Content',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: 'true',
      },
    },
    defaultValue: true,
    control: { type: 'boolean' },
  },
  externalLink: {
    description: 'Link configuration object',
    table: { disable: true },
  },
  link: {
    description: 'Link configuration object',
    table: {
      category: 'Content',
      type: {
        summary: 'Object | Undefined',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    defaultValue: { text: `Undo`, url: 'javascript:void(0)' },
    control: { type: 'object' },
  },
  children: {
    description: 'Additional uncontrolled elements to render',
    table: { disable: true },
  },
  onClose: {
    description: 'Calls an onClose event',
    /* name: <>
            <h5 className="m-0 mb-xs">onFocus</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
    table: {
      category: 'Events',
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
    /* name: <>
            <h5 className="m-0 mb-xs">onFocus</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
    table: {
      category: 'Events',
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
    /* name: <>
            <h5 className="m-0 mb-xs">onBlur</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
    table: {
      category: 'Events',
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
  onMouseEnter: {
    description: 'Calls an onMouseEnter event',
    /* name: <>
            <h5 className="m-0 mb-xs">onBlur</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
    table: {
      category: 'Events',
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
  onMouseLeave: {
    description: 'Calls an onMouseLeave event',
    /* name: <>
            <h5 className="m-0 mb-xs">onBlur</h5>
            <div>
                <span className="table-tag">v2.0</span>
                <span className="table-tag">v3.0</span>
            </div>
        </>, */
    table: {
      category: 'Events',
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
  // -----------------------------------
  disableClearTooltip: { table: { disable: true } },
  displayBlock: { table: { disable: true } },
  onlyIcon: { table: { disable: true } },
  phantom: { table: { disable: true } },
  noEllipsis: { table: { disable: true } },
  hideIcon: { table: { disable: true } },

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
