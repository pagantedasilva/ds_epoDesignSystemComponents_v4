export const argTypes = {
  autoComplete: {
    description: 'Determines if the browser should provide value suggestions',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  autoFocus: {
    description: 'Sets focus when the component is rendered',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  buttonIcon: {
    description: 'The icon rendered at the button',
    defaultValue: 'search',
    table: {
      category: 'Theme and layout',
      disable: false,
      type: {
        summary: 'ReactNode | String',
      },
      defaultValue: {
        summary: 'search',
      },
    },
    type: {
      required: false,
    },
    control: { type: 'text' },
  },
  buttonLabel: {
    description: 'The label for the button accessibility',
    defaultValue: 'Search',
    table: {
      category: 'Theme and layout',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'Search',
      },
    },
    type: {
      required: false,
    },
    control: { type: 'text' },
  },
  clearOnEscape: {
    description: 'If true, clears the SearchField when the Escape button is pressed with the SearchField focused',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  disabled: {
    description: 'Renders the SearchField in a disabled mode',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  disableClearTooltip: {
    description: 'Clear tooltip is not displayed',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  maxLength: {
    description: 'Maximum number of characters accepted in the SearchField',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Number',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: { type: 'number' },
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
    type: {
      required: false,
    },
    control: {
      disable: true,
    },
  },
  onChange: {
    description: 'Calls an onChange event',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    type: {
      required: false,
    },
    control: {
      disable: true,
    },
  },
  onClearClick: {
    description: 'Calls an event when the input is cleared',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    type: {
      required: false,
    },
    control: {
      disable: true,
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
    type: {
      required: false,
    },
    control: {
      disable: true,
    },
  },
  onKeyDown: {
    description: 'Calls an onKeyDown event',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    type: {
      required: false,
    },
    control: {
      disable: true,
    },
  },
  onKeyPress: {
    description: 'Calls an onKeyPress event',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    type: {
      required: false,
    },
    control: {
      disable: true,
    },
  },
  onKeyUp: {
    description: 'Calls an onKeyUp event',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    type: {
      required: false,
    },
    control: {
      disable: true,
    },
  },
  onSearch: {
    description: 'Calls an onSearch event',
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
  placeholder: {
    description: 'Placeholder for the SearchField',
    table: {
      category: 'Theme and layout',
    },
    defaultValue: 'Placeholder',
    control: { type: 'text' },
  },
  size: {
    description: 'Render the input as an editable title',
    table: {
      category: 'Theme and layout',
      type: { summary: "'medium', 'large'" },
      defaultValue: {
        summary: 'medium',
      },
    },
    defaultValue: 'medium',
    control: { type: 'select', options: ['medium', 'large'] },
  },
  value: {
    description: 'The value of the SearchField',
    table: { disable: true },
  },
  className: { table: { disable: true } },
  id: { table: { disable: true } },
  key: { table: { disable: true } },
  name: { table: { disable: true } },
  ref: { table: { disable: true } },
  tabIndex: { table: { disable: true } },
  readOnly: { table: { disable: true } },
  disableFocusRing: { table: { disable: true } },
  'aria-describedby': {
    description: '',
    table: { disable: true },
  },
  'aria-errormessage': {
    description: '',
    table: { disable: true },
  },
  'aria-label': {
    description: '',
    table: { disable: true },
  },
  'aria-labelledby': {
    description: '',
    table: { disable: true },
  },
  clearTooltipContent: {
    table: { disable: true },
  },
  'input-props': {
    table: { disable: true },
  },
  onlyIcon: {
    table: { disable: true },
  },
  'root-props': { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'SearchField-props': { table: { disable: true } },
  SearchFieldRef: {
    table: { disable: true },
  },
  SearchFieldMode: {
    description:
      'Hint for the type of data that might be entered by the user while editing the element or its contents',
    table: { disable: true },
  },
  story: { table: { disable: true }, hide: true },
};
