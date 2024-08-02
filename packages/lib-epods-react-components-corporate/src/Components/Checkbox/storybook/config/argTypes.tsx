import { STYLE_TYPE } from 'baseui/checkbox';

export const argTypes = {
  errorMsg: {
    description: 'Indicates the error message',
    table: {
      type: { summary: 'string' },
    },
    defaultValue: 'This is a warning!',
    control: {
      type: 'text',
    },
  },
  text: {
    description: 'Indicates  the text children',
    table: {
      type: { summary: 'string' },
    },
    defaultValue: 'This is a checkbox!',
    control: {
      type: 'text',
    },
  },
  checked: {
    description: 'Indicates if the checkbox is checked',
    table: {
      category: 'State',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  disabled: {
    description: 'Indicates if the checkbox is disabled',
    table: {
      category: 'State',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  required: {
    description: 'Indicates if the checkbox is required',
    table: {
      category: 'Validation',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  isError: {
    description: 'Indicates if the checkbox is in an error state',
    table: {
      category: 'State',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  error: {
    description: 'Indicates if there is an error associated with the checkbox',
    table: {
      category: 'State',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  size: {
    description: 'Sizes of the checkbox label',
    defaultValue: 'default',
    table: {
      category: 'Theme',
      type: { summary: 'string' },
      defaultValue: { summary: 'default' },
    },
    control: {
      type: 'select',
      options: ['large', 'default', 'compact', 'mini'],
    },
  },
  checkboxSize: {
    description: 'Sizes of the checkbox',
    defaultValue: 'default',
    table: {
      category: 'Theme',
      type: { summary: 'string' },
      defaultValue: { summary: 'large' },
    },
    control: {
      type: 'select',
      options: ['large', 'default', 'compact', 'mini'],
    },
  },
  checkmarkIcon: {
    description: 'Defines custom icon to replace the check box',
    table: {
      category: 'Appearance',
      type: { summary: 'string' },
    },
    control: {
      type: 'text',
    },
  },
  checkmarkIconActive: {
    description: 'Defines the custom icon colour to replace the check box when checked',
    table: {
      category: 'Appearance',
      type: { summary: 'string' },
    },
    control: {
      type: 'color',
    },
  },
  labelPlacement: {
    description: 'Placement of the checkbox label',
    table: {
      category: 'Appearance',
      type: { summary: 'string' },
    },
    control: {
      type: 'select',
      options: ['top', 'right', 'bottom', 'left'],
    },
  },
  textDisplayMode: {
    description: 'Controls how the text is displayed: either truncated or wrapped into multiple lines',
    table: {
      category: 'Behavior',
      type: { summary: 'string' },
    },
    control: {
      type: 'select',
      options: ['truncated', 'wrapped'],
    },
  },
  isIndeterminate: {
    description: 'Indicates if the checkbox is in an indeterminate state',
    table: {
      category: 'State',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  autoFocus: {
    description: 'Automatically focuses the checkbox when the page loads',
    table: {
      category: 'Behavior',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  name: {
    description: 'Name attribute of the checkbox input',
    table: {
      category: 'Form',
      type: { summary: 'string' },
    },
    control: {
      type: 'text',
    },
  },
  value: {
    description: 'Value attribute of the checkbox input',
    table: {
      category: 'Form',
      type: { summary: 'string' },
    },
    control: {
      type: 'text',
    },
  },
  description: {
    description: 'A description below the label',
    table: {
      category: 'Content',
      type: { summary: 'reactnode' },
    },
    control: {
      type: 'text',
    },
  },
  containsInteractiveElement: {
    description: 'Indicates if the checkbox contains an interactive element',
    table: {
      category: 'Behavior',
      type: { summary: 'boolean' },
    },
    control: {
      type: 'boolean',
    },
  },
  'aria-describedby': {
    description: 'Identifies the element that describes the checkbox',
    table: {
      category: 'Accessibility',
      type: { summary: 'string' },
    },
    control: {
      type: 'text',
    },
  },
  'aria-errormessage': {
    description: 'Identifies the element that provides an error message for the checkbox',
    table: {
      category: 'Accessibility',
      type: { summary: 'string' },
    },
    control: {
      type: 'text',
    },
  },
  title: {
    description: 'Title attribute of the checkbox input',
    table: {
      category: 'Accessibility',
      type: { summary: 'string' },
    },
    control: {
      type: 'text',
    },
  },
  ariaLabel: {
    description: 'Aria label attribute of the checkbox input',
    table: {
      category: 'Accessibility',
      type: { summary: 'string' },
    },
    control: {
      type: 'text',
    },
  },
  checkmarkType: {
    description: 'Type of checkmark',
    table: {
      category: 'Appearance',
      type: { summary: 'string' },
    },
    control: {
      type: 'select',
      options: Object.keys(STYLE_TYPE),
    },
  },
  type: {
    description: 'Type of the checkbox input',
    table: {
      category: 'Behavior',
      type: { summary: 'string' },
    },
    control: {
      type: 'text',
    },
  },
};
