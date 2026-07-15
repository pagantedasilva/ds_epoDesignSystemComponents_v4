import { PLACEMENT } from 'baseui/popover';
import React from 'react';

export const argTypes = {
  headerList: {
    description: 'Render the header of the list',
    defaultValue: 'Recently opened',
    name: (
      <>
        <h5 className="m-0 mb-xs">headerList</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'ReactNode',
      },
      defaultValue: {
        summary: 'Recently opened',
      },
    },
    control: {
      type: 'ReactNode',
    },
  },
  inputPlaceholder: {
    description: 'Input placeholder text',
    defaultValue: 'Enter number',
    name: (
      <>
        <h5 className="m-0 mb-xs">inputPlaceholder</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: 'Enter number',
      },
    },
    control: {
      type: 'string',
    },
  },
  size: {
    description: 'Defines the size of the component',
    defaultValue: undefined,
    name: (
      <>
        <h5 className="m-0 mb-xs">size</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'default',
      },
    },
    control: {
      type: 'select',
      options: ['mini', 'compact', 'default'],
    },
  },
  inputWidth: {
    description: 'Defines custom width of the input container',
    defaultValue: undefined,
    name: (
      <>
        <h5 className="m-0 mb-xs">Input width</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: 'default',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'string',
    },
  },
  dossiers: {
    description: 'List of items',
    defaultValue: ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'],
    name: (
      <>
        <h5 className="m-0 mb-xs">dossiers</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'An array of strings ',
      },
      defaultValue: {
        summary: "['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'],",
      },
    },
    control: {
      type: 'object',
    },
  },
  popoverMountNode: {
    description: 'DOM node for rendering popover',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">popoverMountNode</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'ReactNode',
      },
      defaultValue: {
        summary: '<span ref={ref}></span>',
      },
    },
    control: {
      type: 'ReactNode',
    },
  },
  listPlacement: {
    description: 'Placement of list',
    defaultValue: PLACEMENT.bottomLeft,
    name: (
      <>
        <h5 className="m-0 mb-xs">listPlacement</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'PLACEMENT',
      },
      defaultValue: {
        summary: 'bottomLeft',
      },
    },
    control: {
      type: 'PLACEMENT',
    },
  },
  buttonOverrides: {
    description: 'Overrides of the action button (see baseweb docs)',
    defaultValue: {},
    name: (
      <>
        <h5 className="m-0 mb-xs">buttonOverrides</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'Object',
      },
      defaultValue: {
        summary: 'Object',
      },
    },
    control: {
      type: 'object',
    },
  },
  popoverProps: {
    description: 'Props for popover list',
    defaultValue: {},
    name: (
      <>
        <h5 className="m-0 mb-xs">popoverProps</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'Object',
      },
      defaultValue: {
        summary: 'Object',
      },
    },
    control: {
      type: 'Object',
    },
  },
  buttonProps: {
    description: 'Props for popover list',
    defaultValue: '{}',
    name: (
      <>
        <h5 className="m-0 mb-xs">buttonProps</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'Object',
      },
      defaultValue: {
        summary: 'Object',
      },
    },
    control: {
      type: 'Object',
    },
  },
  ignoreBoundary: {
    description: 'Ignore the boundaries of the popover',
    defaultValue: false,
    name: (
      <>
        <h5 className="m-0 mb-xs">ignoreBoundary</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: 'false',
      },
    },
    control: {
      type: 'boolean',
    },
  },
  ariaLabel: {
    description: 'Aria label for input',
    defaultValue: 'Enter number',
    name: (
      <>
        <h5 className="m-0 mb-xs">ariaLabel</h5>
      </>
    ),
    table: {
      category: 'a11y',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: 'Enter number',
      },
    },
    control: {
      type: 'string',
    },
  },
  actionButtonTooltip: {
    description: 'Tooltip for action button',
    defaultValue: 'Open',
    name: (
      <>
        <h5 className="m-0 mb-xs">actionButtonTooltip</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: 'Open',
      },
    },
    control: {
      type: 'string',
    },
  },
  buttonClassName: {
    description: 'Classname applied on action button',
    defaultValue: 'string',
    name: (
      <>
        <h5 className="m-0 mb-xs">buttonClassName</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: 'Apply custom classname on the button',
      },
    },
    control: {
      type: 'string',
    },
  },
  errorMessage: {
    description: 'Error message displayed when loading fails',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">errorMessage</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: '',
      },
    },
    control: {
      type: 'string',
    },
  },
  maxListHeight: {
    description: 'Height of the list items',
    defaultValue: '400px',
    name: (
      <>
        <h5 className="m-0 mb-xs">maxListHeight</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: '400px',
      },
    },
    control: {
      type: 'string',
    },
  },
  autofocus: {
    description: 'Height of the list items',
    defaultValue: false,
    name: (
      <>
        <h5 className="m-0 mb-xs">autofocus</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: 'By default is false',
      },
    },
    control: {
      type: 'boolean',
    },
  },
  defaultValue: {
    description: 'Default value for component',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">defaultValue</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: '',
      },
    },
    control: {
      type: 'string',
    },
  },
  isErrorRightAligned: {
    description: 'Error is aligned on the right',
    defaultValue: false,
    name: (
      <>
        <h5 className="m-0 mb-xs">isErrorRightAligned</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: 'false',
      },
    },
    control: {
      type: 'boolean',
    },
  },
  isErrorDisplayedAsOverlay: {
    description: 'Display error message as an overlay',
    defaultValue: true,
    name: (
      <>
        <h5 className="m-0 mb-xs">isErrorDisplayedAsOverlay</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: 'false',
      },
    },
    control: {
      type: 'boolean',
    },
  },
  enableContextMenu: {
    description: 'Enable the context menu for component',
    defaultValue: false,
    name: (
      <>
        <h5 className="m-0 mb-xs">enableContextMenu</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: 'false',
      },
    },
    control: {
      type: 'boolean',
    },
  },
  contextMenuItems: {
    description: 'Array of context menu items',
    defaultValue: [
      { label: 'Open in new tab', iconBefore: 'open_in_new', onItemSelect: () => console.log('open in new selected') },
      { label: 'Open in:', iconBefore: 'apps', disabled: true },
      { label: 'Ansera', href: '//www.example.com/ansera' },
      {
        label: 'DFR',
        iconAfter: 'launch',
        href: '//www.example.com/dfr',
        onItemSelect: () => console.log('DFR selected'),
      },
    ],
    name: (
      <>
        <h5 className="m-0 mb-xs">contextMenuItems</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'An array of menu items',
      },
      defaultValue: {
        summary: 'Enter number',
      },
    },
    control: {
      type: 'object',
    },
  },
  onClickOutside: {
    description: 'Event called when user clicks outside of the component',
    table: {
      category: 'Events',
      type: {
        summary: '() => any) | undefined',
      },
    },
  },
  onListOpen: {
    description: 'Event called when list is open',
    table: {
      category: 'Events',
      type: {
        summary: '() => any) | undefined',
      },
    },
  },
  onListClose: {
    description: 'Event called when list is close',
    table: {
      category: 'Events',
      type: {
        summary: '() => any) | undefined',
      },
    },
  },
  onItemSelect: {
    description: 'Event called when item list is selected',
    table: {
      category: 'Events',
      type: {
        summary: '(item) => any) | undefined',
      },
    },
  },
  onInputSelect: {
    description: 'Event called when enter is pressed (focus is on onput)',
    table: {
      category: 'Events',
      type: {
        summary: '(item) => any) | undefined',
      },
    },
  },
  onButtonClick: {
    description: 'Event called when user clicks on arrow button',
    table: {
      category: 'Events',
      type: {
        summary: '(item) => any) | undefined',
      },
    },
  },
  iconBefore: {
    description: 'An icon rendered at the start of the input',
    table: {
      category: 'Layout',
      type: { summary: 'string' },
      defaultValue: { summary: 'undefined' },
    },
    control: { type: 'text' },
  },
  story: {
    description: 'Storybook description',
    table: {
      disable: true,
      category: 'Events',
      type: {
        summary: '(item) => any) | undefined',
      },
    },
  },
};

export const valueControlArgTypes = {
  value: {
    description: 'Controlled value of the input (takes precedence over defaultValue)',
    defaultValue: '',
    table: {
      category: 'Value control',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: '',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'text',
    },
  },
  onChange: {
    description: 'Event called when user changes input value',
    table: {
      category: 'Value control',
      type: {
        summary: '(value: string) => void | undefined',
      },
    },
  },
  preserveInputOnBlur: {
    description: 'When true, preserves current input value on blur instead of restoring previous committed value',
    defaultValue: false,
    table: {
      category: 'Value control',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: 'false',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'boolean',
    },
  },
};
