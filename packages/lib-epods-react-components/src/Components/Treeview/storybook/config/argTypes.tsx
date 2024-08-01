export const argTypes = {
  showChevrons: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: true },
  showIcons: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: true },
  showCheckboxes: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: true },
  showExtraInfo: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: true },
  // -----------------------------------
  data: {
    description: 'Tree data',
    table: {
      category: 'Control',
    },
  },
  size: {
    description: 'Tree density',
    table: {
      category: 'Control',
      type: {
        summary: ['compact', 'compact2', 'default'],
      },
      defaultValue: {
        summary: 'default',
      },
    },
    control: {
      type: 'select',
      options: ['compact', 'compact2', 'default'],
    },
    defaultValue: 'default',
  },
  indentation: {
    description: 'Tree density',
    table: {
      category: 'Control',
      type: {
        summary: ['compact', 'default'],
      },
      defaultValue: {
        summary: 'default',
      },
    },
    control: {
      type: 'select',
      options: ['compact', 'default'],
    },
    defaultValue: 'default',
  },
  onBlur: {
    description: 'Calls an onBlur event',
    table: {
      category: 'Events',
      type: {
        summary: '((event: any) => any)',
      },
    },
  },
  onSelect: {
    description: 'Calls an onSelect event',
    table: {
      category: 'Events',
      type: {
        summary: '({element, isBranch, isExpanded, isSelected, isHalfSelected, isDisabled, treeState }) => void',
      },
    },
  },
  nodeRenderer: {
    description: 'Renders prop for the node. See other tabs for more details.',
    table: {
      category: 'Control',
    },
  },
  onExpand: {
    description: 'Calls an onExpand event',
    table: {
      category: 'Events',
      type: {
        summary: '({element, isExpanded, isSelected, isHalfSelected, isDisabled, treeState}) => void',
      },
    },
  },
  multiSelect: {
    description: 'Allows multiple nodes to be selected',
    table: {
      category: 'Control',
    },
  },
  propagateSelect: {
    description: 'If set to true, selecting a node will also select its descendants',
    table: {
      category: 'Control',
    },
  },
  propagateSelectUpwards: {
    description:
      'If set to true, selecting a node will update the state of its parent. For example, a parent node in a checkbox will automatically be selected if all of its children are.',
    table: {
      category: 'Control',
    },
  },
  propagateCollapse: {
    description: 'If set to true, collapsing a node will also collapse its descendants',
    table: {
      category: 'Control',
    },
  },
  expandOnKeyboardSelect: {
    description: 'Selecting a node with a keyboard (using Space or Enter) will also toggle its expanded state',
    table: {
      category: 'Control',
    },
  },
  togglableSelect: {
    description: 'Defines whether the selected state can be toggled',
    table: {
      category: 'Control',
    },
  },
  defaultExpandedIds: {
    description: 'Array with ids of the default selected nodes',
    table: {
      category: 'Control',
    },
  },
  defaultSelectedIds: {
    description: 'Array with ids of the default expanded nodes',
    table: {
      category: 'Control',
    },
  },
  defaultDisabledIds: {
    description: 'Array with ids of the default disabled nodes',
    table: {
      category: 'Control',
    },
  },
  clickAction: {
    description: 'Action performed on click',
    table: {
      category: 'Control',
    },
  },
  className: {
    description: 'This className can be added to the outermost dom element, the ul tag with role = “tree".',
    table: {
      category: 'Control',
    },
  },
  // -----------------------------------
  // -----------------------------------
  id: { table: { disable: true } },
  inputRef: { table: { disable: true } },
  key: { table: { disable: true } },
  ref: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  name: { table: { disable: true } },
  tabIndex: { table: { disable: true } },
  'input-props': { table: { disable: true } },
};
