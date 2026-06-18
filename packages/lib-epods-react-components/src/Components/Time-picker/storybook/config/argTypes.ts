import type { ArgTypes } from '@storybook/react';
import { TimePickerProps } from '../../types';

export const argTypes: ArgTypes<TimePickerProps> = {
  creatable: {
    description: 'Allows typing a time that is not in the list.',
    table: {
      category: 'Control',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  nullable: {
    description: 'Allows clearing the value.',
    table: {
      category: 'Control',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  step: {
    description: 'Sets the number of seconds between time options.',
    table: {
      category: 'Control',
      type: {
        summary: 'Number',
      },
      defaultValue: {
        summary: 900,
      },
    },
    control: { type: 'number' },
    defaultValue: 900,
  },
  clearable: {
    description: 'Defines if the select value can be cleared.',
    table: {
      category: 'Control',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: true,
      },
    },
    control: { type: 'boolean' },
    defaultValue: true,
  },
  noResultsMsg: {
    description: 'Message to be displayed if no options is found for a search query.',
    table: {
      category: 'Control',
      type: {
        summary: 'React.ReactNode',
      },
      defaultValue: {
        summary: 'Enter a valid time in hh:mm format. | No value.',
      },
    },
    control: { type: 'text' },
  },
  value: {
    description: 'Selected time value.',
    table: {
      category: 'Control',
      type: {
        summary: 'Date | null',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: { type: 'number' },
  },
  minTime: {
    description: 'Earliest allowed time.',
    table: {
      category: 'Control',
      type: {
        summary: 'Date',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: { type: 'number' },
  },
  maxTime: {
    description: 'Latest allowed time.',
    table: {
      category: 'Control',
      type: {
        summary: 'Date',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: { type: 'number' },
  },
  error: {
    description: 'Shows the error state.',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  positive: {
    description: 'Shows the positive state.',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  disabled: {
    description: 'Disables the component.',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  placeholder: {
    description: 'Placeholder text for the empty state.',
    table: {
      category: 'Control',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'blank',
      },
    },
    control: { type: 'text' },
    defaultValue: '',
  },
  timeZoneLabel: {
    description: 'Adds a timezone label to the selected value.',
    table: {
      category: 'Control',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: { type: 'text' },
  },
  maxDropdownHeight: {
    description: 'Sets the max height of the dropdown list.',
    table: {
      category: 'Theme and layout',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: { type: 'text' },
  },
  size: {
    description: 'Sets the component size.',
    table: {
      category: 'Theme and layout',
      type: {
        summary: '"mini" | "compact" | "default" | "large"',
      },
      defaultValue: {
        summary: 'default',
      },
    },
    options: ['mini', 'compact', 'default', 'large'],
    control: { type: 'select' },
    defaultValue: 'default',
  },
  popoverProps: {
    description: 'Extra props passed to the popover.',
    table: {
      category: 'Customization',
      disable: true,
      type: {
        summary: 'PopoverProps',
      },
    },
  },
  overrides: {
    description: 'Custom overrides for the component.',
    table: {
      category: 'Customization',
      disable: true,
      type: {
        summary: 'object',
      },
    },
  },
  onChange: {
    table: { disable: true },
  },
  adapter: {
    table: { disable: true },
  },
  ignoreMinMaxDateComponent: {
    table: { disable: true },
  },
};
