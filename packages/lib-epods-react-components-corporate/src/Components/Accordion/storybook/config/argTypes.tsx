export const argTypes = {
  id: {
    description: 'Unique identifier for the component',
    table: {
      category: 'General',
      type: {
        summary: 'String',
      },
    },
    defaultValue: 'accordion-id',
  },
  headerEllipsis: {
    description: 'Truncates the header text with ellipsis',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Boolean',
      },
    },
    defaultValue: true,
  },
  hideSeparator: {
    description: 'Hide the separator between the header and the body',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Boolean',
      },
    },
    defaultValue: false,
  },
  hideShadow: {
    description: 'Hide the shadow between the header and the body',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Boolean',
      },
    },
    defaultValue: true,
  },
  hideBorder: {
    description: 'Hide all the borders',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Boolean',
      },
    },
    defaultValue: false,
  },
  hideBorderTop: {
    description: 'Hide the top border',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Boolean',
      },
    },
    defaultValue: false,
  },
  hideBorderBottom: {
    description: 'Hide the bottom border',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Boolean',
      },
    },
    defaultValue: false,
  },
  hideVerticalSpacing: {
    description: 'Hide the vertical spacing between the header and the body',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Boolean',
      },
    },
    defaultValue: false,
  },
  hideHorizontalSpacing: {
    description: 'Hide the horizontal spacing for the selected container',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Boolean',
      },
    },
    defaultValue: false,
  },
  theme: {
    description: 'Themes attribute',
    table: {
      category: 'Theme',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'default',
      },
    },
    control: {
      type: 'select',
      options: ['default', 'light-grey', 'dark-grey'],
    },
    defaultValue: 'default',
  },
  chevronPlacement: {
    description: 'Defines the position of the chevron',
    table: {
      category: 'Appearance',
      type: {
        summary: 'String',
      },
    },
    control: {
      type: 'select',
      options: ['left', 'right'],
    },
    defaultValue: 'right',
  },
  size: {
    description: 'Sets the size density for the panel',
    table: {
      category: 'Appearance',
      type: {
        summary: 'String',
      },
    },
    control: {
      type: 'select',
      options: ['large', 'default', 'compact', 'mini'],
    },
    defaultValue: 'default',
  },
  rounded: {
    description: 'Rounding of the corners',
    table: {
      category: 'Appearance',
      type: {
        summary: 'String',
      },
    },
    control: {
      type: 'select',
      options: ['rounded', 'rounded-sm', 'rounded-lg', 'rounded-0'],
    },
    defaultValue: 'rounded',
  },
  headerBackground: {
    description: 'Set the header background color',
    table: {
      category: 'Appearance',
      type: {
        summary: 'String',
      },
    },
  },
  contentBackground: {
    description: 'Set the content background color',
    table: {
      category: 'Appearance',
      type: {
        summary: 'String',
      },
    },
  },
  cardBackground: {
    description: 'Set the card background color',
    table: {
      category: 'Appearance',
      type: {
        summary: 'String',
      },
    },
  },
  secondLevel: {
    description: 'Set a panel as the second level panel',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Boolean',
      },
    },
  },
  transparentContent: {
    description: 'Set content background to transparent',
    table: {
      category: 'Appearance',
      type: {
        summary: 'Boolean',
      },
    },
  },
  onExpand: {
    description: 'Returns an array of the nodes that are expanded',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Function',
      },
    },
  },
  wrapperClassName: {
    description: 'Injects a className attribute in the root tag',
    table: {
      category: 'General',
      type: {
        summary: 'String',
      },
    },
  },
  accordion: {
    description: 'Sets the panel as an accordion',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Boolean',
      },
    },
    defaultValue: true,
  },
  children: {
    description: 'Child elements to be rendered within the panel',
    table: {
      category: 'Content',
      type: {
        summary: 'ReactNode',
      },
    },
  },
  disabled: {
    description: 'Disables the panel',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Boolean',
      },
    },
  },
  initialState: {
    description: 'Initial state of the accordion or panel',
    table: {
      category: 'State',
      type: {
        summary: 'Object',
      },
    },
  },
  onChange: {
    description: 'Callback function triggered when the state changes',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Function',
      },
    },
  },
  overrides: {
    description: 'Allows to override the default styles and components',
    table: {
      category: 'Style',
      type: {
        summary: 'Object',
      },
    },
  },
  stateReducer: {
    description: 'State reducer for managing state changes',
    table: {
      category: 'State',
      type: {
        summary: 'Function',
      },
    },
  },
  renderPanelContent: {
    description: 'Determines whether to render the panel content',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Boolean',
      },
    },
  },
  renderAll: {
    description: 'Determines whether to render all content at once',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Boolean',
      },
    },
  },
  onClick: {
    description: 'Callback function triggered on click',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Function',
      },
    },
  },
  onKeyDown: {
    description: 'Callback function triggered on key down',
    table: {
      category: 'Behavior',
      type: {
        summary: 'Function',
      },
    },
  },
};
