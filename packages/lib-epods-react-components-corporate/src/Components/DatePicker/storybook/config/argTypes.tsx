export const argTypes = {
  variant: {
    description: 'Controls the variant',
    table: { category: 'Theme and layout', disable: true },
    control: {
      type: 'select',
      options: ['Calendar flyout', 'Month-year-picker'],
    },
    hide: true,
  },
  dataType: {
    description: 'Controls the type of selection. Only needed for Calendar flyout variant',
    table: { category: 'Theme and layout', disable: true },
    control: {
      type: 'select',
      options: ['Single date', 'Dates range'],
    },
    hide: true,
  },
  range: {
    description: 'Defines if the user can select a range of dates',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
      disable: true,
    },
    control: { type: 'boolean' },
    hide: true,
  },
  error: {
    description: 'Renders component in error state',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
      control: {
        type: 'boolean',
      },
    },
    defaultValue: false,
  },
  disabled: {
    description: 'Renders the list in a disabled mode',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
      control: {
        type: 'boolean',
      },
    },
    defaultValue: false,
  },
  // readonly: {
  //   description: 'Renders the list in a readonly mode',
  //   table: {
  //     category: 'Theme and layout',
  //     type: {
  //       summary: 'Boolean',
  //     },
  //     defaultValue: {
  //       summary: false,
  //     },
  //     control: {
  //       type: 'boolean',
  //     },
  //   },
  //   defaultValue: false,
  // },
  positive: {
    description: 'Renders component in positive state',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
      control: {
        type: 'boolean',
      },
    },
    defaultValue: false,
  },
  autoFill: {
    description: 'Renders component in autoFill state',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
      control: {
        type: 'boolean',
      },
      disable: true
    },
    defaultValue: false,
    hide:true
  },
  // icon: {
  //   description: 'Icon for the Input',
  //   table: {
  //     category: 'Theme and layout',
  //     type: {
  //       summary: 'String',
  //     },
  //     defaultValue: {
  //       summary: 'calendar_today',
  //     },
  //   },
  //   control: { type: 'text' },
  //   defaultValue: 'calendar_today',
  // },
  // iconPosition: {
  //   description: 'Position of the icon',
  //   table: {
  //     category: 'Theme and layout',
  //     type: {
  //       summary: '"before" | "after"',
  //     },
  //     defaultValue: {
  //       summary: 'calendar_today',
  //     },
  //   },
  //   control: { type: 'select' },
  //   defaultValue: 'before',
  // },

  'aria-label': {
    description: '',
    table: {
      disable: true,
    },
  },
  'aria-describedby': {
    description: '',
    table: {
      disable: true,
    },
  },
  'aria-labelledby': {
    description: '',
    table: {
      disable: true,
    },
  },
  displayValueAtRangeIndex: {
    description: '',
    table: {
      disable: true,
    },
  },
  formatDisplayValue: {
    description: '',
    table: {
      disable: true,
    },
  },
  // position: {
  //   table: { category: 'Theming and layout', disable: false },
  //   options: ['left', 'right'],
  //   description: 'Controls how to position the label.',
  //   control: { type: 'select', options: ['left', 'right'] },
  //   defaultValue: 'left',
  // },
  labelText: {
    table: { category: 'Content', disable: true },
    description: 'Content of the label',
    control: { type: 'text' },
    hide: true,
  },
  warningMessage: {
    table: { category: 'Content', disable: true },
    description: 'Content of the Warning message',
    control: { type: 'text' },
    hide: true,
    defaultValue: 'Warning message',
  },
  //   size: {
  //   description: 'Defines the size of the component based on a list of presets',
  //   table: {
  //     category: 'Theme and layout',
  //     type: {
  //       summary: '"mini" | "compact" | "default"',
  //     },
  //     defaultValue: {
  //       summary: 'default',
  //     },
  //   },
  //   control: {
  //     type: 'select',
  //     options: ['mini', 'compact', 'default'],
  //   },
  //   defaultValue: 'default',
  // },

  // clearable: {
  //   description: 'If true, a clear input icon button is added',
  //   table: {
  //     category: 'Theme and layout',
  //     type: {
  //       summary: 'Boolean',
  //     },
  //     defaultValue: {
  //       summary: false,
  //     },
  //   },
  //   defaultValue: false,
  //   control: { type: 'boolean' },
  // },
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
      disable: true,
    },
    defaultValue: false,
    control: { type: 'boolean' },
    hide: true,
  },
  excludeDates: {
    description: 'A list of dates to disable',
    table: {
      category: 'Options',
      type: {
        summary: 'Date()[]',
      },
      defaultValue: {
        summary: 'undefined',
      },
      disable: true,
    },
    defaultValue: undefined,
    hide: true,
  },
  filterDate: {
    description:
      'A filter function (Date => boolean) that is called to check the disabled state of a day. If false is returned, the day is disabled.',
    table: {
      disable: true,
    },
  },
  // formatString: {
  //   description: 'String format passed to date-fns',
  //   table: {
  //     category: 'Theme and layout',
  //   },
  // },
  highlightDate: {
    description: 'Indicates a highlighted date on hover and keyboard navigation',
    table: {
      disable: true,
    },
  },
  includesDates: {
    description: 'A list array of selectable dates',
    table: {
      category: 'Options',
      type: {
        summary: 'Date()[]',
      },
      defaultValue: {
        summary: 'undefined',
      },
      disable: true,
    },
    defaultValue: undefined,
  },
  locale: {
    description: 'A locale object. See date-fns for more details.',
    table: {
      disable: true,
    },
    hide: true,
  },
  mask: {
    description: 'Mask used for the text input that is passed to a react-input-mask',
    table: {
      disable: true,
    },
    hide: true,
  },
  maxDate: {
    description: 'A max date that is selectable',
    table: {
      category: 'Options',
      type: {
        summary: 'Date()',
      },
      defaultValue: {
        summary: 'undefined',
      },
      disable: true,
    },
    defaultValue: undefined,
    hide: true,
  },
  minDate: {
    description: 'A minimum date that is selectable',
    table: {
      category: 'Options',
      type: {
        summary: 'Date()',
      },
      defaultValue: {
        summary: 'undefined',
      },
      disable: true,
    },
    defaultValue: undefined,
    hide: true,
  },
  mountNode: {
    description: 'Sets an HTML element where the calendar will be mounted',
    table: {
      category: 'Options',
      type: {
        summary: 'Reference',
      },
      defaultValue: {
        summary: 'undefined',
      },
      disable: true,
    },
    defaultValue: undefined,
    hide: true,
  },
  monthsShown: {
    description: 'Number of months rendered in the calendar',
    table: {
      category: 'Theme and layout',
      disable: true,
    },
    control: { type: 'number' },
    hide: true,
  },
  onChange: {
    table: { disable: true },
    hide: true,
  },
  onDayClick: {
    table: { disable: true },
    hide: true,
  },
  onDayMouseLeave: {
    table: { disable: true },
    hide: true,
  },
  onDayMouseOver: {
    table: { disable: true },
    hide: true,
  },
  onMonthChange: {
    table: { disable: true },
    hide: true,
  },
  onYearChange: {
    table: { disable: true },
    hide: true,
  },
  onClose: {
    table: { disable: true },
    hide: true,
  },
  orientation: {
    description: 'Sets the orientation of the calendar when multiple months are displayed',
    table: {
      category: 'Options',
      type: {
        summary: 'Enum',
      },
      defaultValue: {
        summary: 'horizontal',
      },
      disable: true,
    },
    control: { type: 'select', options: ['horizontal', 'vertical'] },
    defaultValue: 'horizontal',
    hide: true,
  },
  peekNextMonth: {
    description: 'Defines if dates outside of the range of the current month are displayed',
    table: {
      category: 'Options',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
      disable: true,
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
    hide: true,
  },
  quickSelect: {
    description: 'Display select for quickly choosing date ranges. range must be true as well',
    table: {
      category: 'Options',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
      disable: true,
    },
    control: {
      type: 'boolean',
    },

    defaultValue: false,
  },
  quickSelectOptions: {
    description:
      'TBD: Array of custom options (Array<{ id: string; beginDate: Date; endDate?: Date }>) displayed in the quick select. Overrides default options if provided',
    table: {
      category: 'Options',
      type: {
        summary: 'Array',
      },
      defaultValue: {
        summary: 'undefined',
      },
      disable: true,
    },
    defaultValue: undefined,
    hide: true,
  },
  timeSelectEnd: {
    description: 'Determines if TimePicker component will be enabled for end time',
    table: {
      category: 'Options',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
      disable: true,
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
    hide: true,
  },
  timeSelectStart: {
    description: 'Determines if TimePicker component will be enabled for start time',
    table: {
      category: 'Options',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
      disable: true,
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
    hide: true,
  },
  trapTabbing: {
    description: 'Defines if tabbing inside the calendar is circled within it',
    table: {
      category: 'Options',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
      disable: true,
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
    hide: true,
  },
  value: {
    description: 'Selected date',
    table: {
      category: 'Options',
      type: {
        summary: 'Date()',
      },
      defaultValue: {
        summary: 'undefined',
      },
      disable: true,
    },
    defaultValue: undefined,
    hide: true,
  },
  // placeholder: {
  //   description: 'Placeholder for the datepicker',
  //   table: {
  //     category: 'Content',
  //     type: {
  //       summary: 'String',
  //     },
  //     defaultValue: {
  //       summary: 'DD.MM.YYYY',
  //     },
  //   },
  //   control: { type: 'text' },
  //   defaultValue: 'DD.MM.YYYY',
  // },
  required: {
    description: 'Renders component in a required state',
    table: {
      category: 'Options',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
      disable: true,
    },
    control: {
      type: 'boolean',
    },
    defaultValue: false,
    hide: true,
  },

  //*/
  // -----------------------------------
  id: { table: { disable: true } },
  ref: { table: { disable: true } },
  className: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  name: { table: { disable: true } },
  tabIndex: { table: { disable: true } },
  story: { table: { disable: true }, hide: true },
  'input-props': {
    description: '',
    table: {
      disable: true,
    },
  },
};
