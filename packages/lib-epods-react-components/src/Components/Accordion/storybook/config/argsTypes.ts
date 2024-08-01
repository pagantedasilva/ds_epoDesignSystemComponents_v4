export const argsTypes = {
  theme: {
    description: 'Themes attribute',
    table: {
      type: {
        summary: ['phantom', 'info', 'positive', 'warning', 'negative', 'default', 'neutral'],
      },
    },
    options: ['phantom', 'info', 'positive', 'warning', 'negative', 'default', 'neutral'],
    control: {
      type: 'select',
    },
  },
  headerEllipsis: {
    description: 'Cuts the header text and adds "..." at the end',
    type: 'boolean',
    defaultValue: false,
  },
  hideSeparator: {
    description: 'Hides the horizontal separator of the header',
    type: 'boolean',
    defaultValue: false,
  },
  disabled: {
    description: 'Disable accordion',
    type: 'boolean',
    defaultValue: false,
  },
  hideBorder: {
    description: 'Hides the border of the panel',
    type: 'boolean',
    defaultValue: false,
  },
  hideBorderTop: {
    description: 'Hides the top border of the panel',
    type: 'boolean',
    defaultValue: false,
  },
  hideBorderBottom: {
    description: 'Hides the bottom border of the panel',
    type: 'boolean',
    defaultValue: false,
  },
  hideShadow: {
    description: 'Hides the shadow of the panel',
    type: 'boolean',
    defaultValue: false,
  },
  hideVerticalSpacing: {
    description: 'Hide the vertical spacing between the header and the body',
    type: 'boolean',
    defaultValue: false,
  },
  hideHorizontalSpacing: {
    description: 'Hide the horizontal spacing for the selected container',
    type: 'boolean',
    defaultValue: false,
  },
  chevronPlacement: {
    description: 'Defines the variant of the component',
    defaultValue: 'left',
    options: ['left', 'right'],
    control: {
      type: 'select',
    },
  },
  size: {
    description: 'Defines the size of the component',
    type: {
      required: false,
    },
    options: ['mini', 'compact', 'default', 'large'],
    control: {
      type: 'select',
    },
  },
  rounded: {
    description: 'Defines the variant of the component',
    defaultValue: 'rounded',
    options: ['rounded', 'rounded-sm', 'rounded-lg', 'rounded-0'],
    control: {
      type: 'select',
    },
  },
  headerBackground: {
    description: 'Set the header background color',
    defaultValue: 'transparent',
    control: {
      type: 'color',
    },
  },
  contentBackground: {
    description: 'Set the content background color',
    defaultValue: 'transparent',
    control: {
      type: 'color',
    },
  },
  cardBackground: {
    description: 'Set the card background color',
    defaultValue: 'transparent',
    control: {
      type: 'color',
    },
  },
  secondLevel: {
    description: 'Set a panel as the second level panel',
    type: 'boolean',
    defaultValue: false,
  },

  accordion: { table: { category: 'Layout' }, control: { type: 'boolean' } },
};
