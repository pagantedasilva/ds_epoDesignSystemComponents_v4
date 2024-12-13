import React from 'react';

export const argTypes = {
  theme: {
    description: 'Defines the variant of the component',
    table: {
      category: 'Layout and content',
      type: {
        summary: '"primary" | "secondary" | "tertiary" | "toggle" | "minimal"',
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'primary',
        //detail: 'Something'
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
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'default',
        //detail: 'Something'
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
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'mode_edit',
        // summary: 'more_horiz',
        //detail: 'Something'
      },
    },
    control: { type: 'text' },
    defaultValue: 'mode_edit',
    // defaultValue: 'more_horiz',
  },
  // 'iconChevron' is actually adding the down arrow icon to the right side of the button. It sholud be done by 'showArrow'
  iconChevron: {
    description: 'Defines the icon for each list item',
    table: {
      category: 'Layout and content',
      type: {
        summary: 'String',
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'keyboard_arrow_down',
        //detail: 'Something'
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
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: false,
        //detail: 'Something'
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
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: true,
        //detail: 'Something'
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
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: false,
        //detail: 'Something'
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
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'auto',
        //detail: 'Something'
      },
    },
  },
  closeOnScroll: {
    description: 'TBD',
    table: {
      category: 'Control',
      type: {
        summary: 'Boolean',
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: false,
        //detail: 'Something'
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
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: false,
        //detail: 'Something'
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
        //detail: 'something really really long',
      }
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
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'round',
        //detail: 'Something'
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
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: false,
        //detail: 'Something'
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
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'undefined',
        //detail: 'Something'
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
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: false,
        //detail: 'Something'
      },
    },
  },
  multiselect: {
    description: 'Renders the list of items with checkboxes allowing you to select multiple options',
    table: {
      category: 'Control',
      type: {
        summary: 'Boolean',
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: false,
        //detail: 'Something'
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
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'undefined',
        //detail: 'Something'
      },
    },
  },
  buttonClassName: {
    description: 'TBD',
    table: {
      category: 'Control',
      type: {
        summary: 'Object',
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'undefined',
        //detail: 'Something'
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
