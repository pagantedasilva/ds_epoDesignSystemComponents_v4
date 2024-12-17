import React from 'react';

export const argTypes = {
  theme: {
    description: 'Defines the variant of the component',
    table: {
      category: 'Layout and content',
      type: {
        summary: '"primary" | "secondary" | "tertiary" | "toggle" | "minimal"',
      },
      defaultValue: {
        summary: 'primary',
      },
    },
    control: {
      type: 'select',
      options: ['primary', 'secondary', 'tertiary', 'toggle', 'minimal'],
    },
    defaultValue: 'primary',
  },
  size: {
    description: 'Defines the size of the component based on a list of presets',
    table: {
      category: 'Layout and content',
      type: {
        summary: '"mini" | "compact" | "default"',
      },
      defaultValue: {
        summary: 'default',
      },
    },
    control: {
      type: 'select',
      options: ['mini', 'compact', 'default', 'large'],
    },
    defaultValue: 'default',
  },
  icon: {
    description: 'Defines the icon for each list item',
    table: {
      category: 'Layout and content',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'mode_edit',
      },
    },
    control: { type: 'text' },
    defaultValue: 'mode_edit',
  },
  iconChevron: {
    description: 'Defines the icon for each list item',
    table: {
      category: 'Layout and content',
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'keyboard_arrow_down',
      },
    },
    control: { type: 'text' },
    defaultValue: 'keyboard_arrow_down',
  },
  disabled: {
    description: 'Renders the list in a disabled mode',
    table: {
      category: 'Control',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  showArrow: {
    description: 'Renders the popover arrow',
    table: {
      category: 'Control',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: true,
      },
    },
    defaultValue: true,
    control: {
      type: 'boolean',
    },
  },
  isLoading: {
    description: 'Renders the button in loading mode',
    table: {
      category: 'Control',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  popoverPlacement: {
    description: 'Defines the placement that the list of options is anchored',
    table: {
      category: 'Control',
      type: {
        summary:
          "'bottomLeft' | 'auto' | 'topLeft' | 'top' | 'topRight' | 'rightTop' | 'right' | 'rightBottom' | 'bottomRight' | 'bottom' | 'leftBottom' | 'left' | 'leftTop'",
      },
      defaultValue: {
        summary: 'auto',
      },
    },
  },
  closeOnScroll: {
    description: 'TBD',
    table: {
      category: 'Control',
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
  },
  ignoreBoundary: {
    description: 'If true, popover element will not avoid element boundaries',
    table: {
      category: 'Control',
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
  },
  shape: {
    description: 'Defines the shape of the component',
    table: {
      category: 'Layout and content',
      type: {
        summary: "'default' | 'pill' | 'round' | 'square' | 'first' | 'last'",
      },
    },
    control: {
      type: 'select',
      options: ['default', 'pill', 'round', 'square', 'first', 'last'],
    },
    defaultValue: 'round',
  },
  buttonGroupShape: {
    description: 'Defines the shape of the dropdown button inside of the button group',
    table: {
      category: 'Layout and content',
      type: {
        summary: "'default' | 'pill' | 'round' | 'square' | 'first' | 'last'",
      },
      defaultValue: {
        summary: 'round',
      },
    },
  },
  items: {
    description: 'Defines the shape of the item list',
    table: {
      category: 'Content',
      disable: true,
      type: {
        summary: `{
    id: number | string;                    
    label: string;                    
    disabled: boolean;                    
    icon: string | boolean;                    
    checked: boolean;                    
    custom: any;                    
}[]`,
      },
      defaultValue: {
        summary: false,
      },
    },
  },
  children: {
    description: 'Content of the dropdown button',
    table: {
      category: 'Content',
      disable: true,
      type: {
        summary: 'ReactNode',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
  },
  ref: {
    description: 'TBD',
    table: {
      category: 'Control',
      disable: true,
    },
  },
  renderAll: {
    description: 'Renders all popover content for SEO purposes regardless of popover isOpen state',
    table: {
      category: 'Control',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
  },
  multiselect: {
    description: 'Renders the list of items with checkboxes allowing you to select multiple options',
    table: {
      category: 'Control',
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
  },
  onItemSelect: {
    description: 'Calls an onItemSelect event',
    table: {
      category: 'Events',
      disable: true,
    },
    action: 'onItemSelect',
  },
  onClickOutside: {
    description: 'Calls an onItemSelect event',
    table: {
      category: 'Events',
      disable: true,
    },
    action: 'onItemSelect',
  },
  callToClose: {
    description: 'Calls an onItemSelect event',
    table: {
      category: 'Events',
      disable: true,
    },
    action: 'onItemSelect',
  },
  nestedComponent: {
    description: 'Allows a custom layout to be added after the list of options',
    table: {
      category: 'Control',
    },
  },
  rootProps: {
    description: 'TBD',
    table: {
      category: 'Control',
      type: {
        summary: 'Object',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
  },
  buttonClassName: {
    description: 'TBD',
    table: {
      category: 'Control',
      type: {
        summary: 'Object',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
  },
  exampleItems: {
    description: 'Example pseudo-property',
    table: {
      category: 'Layout and content',
    },
    control: {
      type: 'select',
      options: ['basicItems', 'iconItems', 'someIconItems', 'groupedItems', 'nestedItems'],
    },
    defaultValue: 'iconItems',
  },
  styleListContainer: {
    description: 'Defines the style object used for the list',
    table: {
      category: 'Styling',
    },
    defaultValue: {
      width: '280px',
    },
  },
  popoverOverrides: {
    description: 'Overrides for Popover component',
    table: {
      category: 'Styling',
    },
  },
  story: { table: { disable: true }, hide: true },
};
