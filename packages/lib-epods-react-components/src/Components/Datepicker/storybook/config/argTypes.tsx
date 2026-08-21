const CATEGORY_THEME_AND_LAYOUT = 'Theme and layout';

export const argTypes = {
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
  warning: {
    description: 'Renders component in error state',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    type: 'boolean',
  },
  error: {
    description: 'Renders component in error state',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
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
    type: 'boolean',
  },
  disabled: {
    description: 'Renders the list in a disabled mode',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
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
    type: 'boolean',
  },
  readOnly: {
    description: 'Renders the list in a readonly mode',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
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
    type: 'boolean',
  },
  positive: {
    description: 'Renders component in positive state',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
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
    type: 'boolean',
  },
  password: {
    description: 'Renders selected dates in hidden password mode',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    type: 'boolean',
  },
  size: {
    description: 'Defines the size of the component based on a list of presets',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
      type: {
        summary: '"mini" | "compact" | "default" | "large"',
      },
      defaultValue: {
        summary: 'default',
      },
    },
    options: ['mini', 'compact', 'default', 'large'],
    defaultValue: 'default',
    type: 'select',
  },
  range: {
    description: 'Defines if the user can select a range of dates',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    type: 'boolean',
  },
  clearable: {
    description: 'If true, a clear input icon button is added',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    type: 'boolean',
  },
  disableClearTooltip: {
    description: 'Clear tooltip is not displayed',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    type: 'boolean',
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
    },
  },
  filterDate: {
    description:
      'A filter function (Date => boolean) that is called to check the disabled state of a day. If false is returned, the day is disabled.',
    table: {
      disable: true,
    },
  },
  formatString: {
    description: 'String format passed to date-fns',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'dd.MM.yyyy',
      },
    },
    type: 'string',
  },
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
    },
  },
  locale: {
    description: 'A locale object. See date-fns for more details.',
    table: {
      disable: true,
    },
  },
  mask: {
    description: 'Mask used for the text input that is passed to a react-input-mask',
    table: {
      disable: true,
    },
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
    },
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
    },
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
    },
  },
  monthsShown: {
    description: 'Number of months rendered in the calendar',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
      type: {
        summary: 'Number',
      },
      defaultValue: {
        summary: 1,
      },
    },
    defaultValue: 1,
    type: 'number',
  },
  orientation: {
    description: 'Sets the orientation of the calendar when multiple months are displayed',
    defaultValue: 'horizontal',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'horizontal',
      },
    },
    control: {
      type: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
  onChange: {
    table: { disable: true },
  },
  onDayClick: {
    table: { disable: true },
  },
  onDayMouseLeave: {
    table: { disable: true },
  },
  onDayMouseOver: {
    table: { disable: true },
  },
  onMonthChange: {
    table: { disable: true },
  },
  onYearChange: {
    table: { disable: true },
  },
  onClose: {
    table: { disable: true },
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
    },
    control: {
      type: 'boolean',
    },

    defaultValue: false,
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
    },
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
    },
    control: {
      type: 'boolean',
    },

    defaultValue: false,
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
    },
    control: {
      type: 'boolean',
    },

    defaultValue: false,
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
    },
    control: {
      type: 'boolean',
    },

    defaultValue: false,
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
    },
  },
  placeholder: {
    description: 'Placeholder for the datepicker',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'dd.mm.yyyy',
      },
    },
    control: { type: 'text' },
    defaultValue: 'dd.mm.yyyy',
  },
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
    },
    control: {
      type: 'boolean',
    },

    defaultValue: false,
  },
  icon: {
    description: 'Icon for the Input',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'calendar_today',
      },
    },
    control: { type: 'text' },
    defaultValue: 'calendar_today',
  },
  iconPosition: {
    description: 'Position of the icon',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
      type: {
        summary: '"before" | "after"',
      },
      defaultValue: {
        summary: 'before',
      },
    },
    options: ['before', 'after'],
    control: { type: 'select' },
    defaultValue: 'before',
  },
  clickableIcon: {
    description: 'if true, shows up calendar while clicking icon area',
    table: {
      category: CATEGORY_THEME_AND_LAYOUT,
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
  openOnFocus: {
    control: 'boolean',
    description: 'When false, focusing the input does not open the calendar.',
    table: {
      category: 'Options',
      type: {
        summary: 'Boolean',
      },
      defaultValue: { summary: 'true' },
    },
    defaultValue: true,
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
