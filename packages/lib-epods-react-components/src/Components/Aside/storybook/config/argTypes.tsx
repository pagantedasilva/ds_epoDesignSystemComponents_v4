import React from 'react';

export const argTypes = {
  defaultIsExpanded: {
    description: 'Component is open by default',
    defaultValue: false,
    name: (
      <>
        <h5 className="m-0 mb-xs">defaultIsExpanded</h5>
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
    type: {
      required: false,
    },
    control: {
      type: 'boolean',
    },
  },
  defaultSizeIndex: {
    description: 'Sets the index of the default size from containerSizes array',
    defaultValue: false,
    name: (
      <>
        <h5 className="m-0 mb-xs">defaultSizeIndex</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'number',
      },
      defaultValue: {
        summary: '0',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'number',
    },
  },
  containerSizes: {
    description: 'Sets the sizes of S, M, L (number represents pixels)',
    defaultValue: [],
    name: (
      <>
        <h5 className="m-0 mb-xs">containerSizes</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'number[]',
      },
      defaultValue: {
        summary: '[]',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'number[]',
    },
  },
  pinable: {
    description: 'Displays Pin button or not',
    defaultValue: false,
    name: (
      <>
        <h5 className="m-0 mb-xs">pinable</h5>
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
    type: {
      required: false,
    },
    control: {
      type: 'boolean',
    },
  },
  pinMode: {
    description: 'Defines the size of the component',
    defaultValue: undefined,
    name: (
      <>
        <h5 className="m-0 mb-xs">pinMode</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: '{ default: boolean } | false | undefined',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'object',
    },
  },
  closeable: {
    description: 'Displays Close button or not',
    defaultValue: false,
    name: (
      <>
        <h5 className="m-0 mb-xs">closeable</h5>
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
    type: {
      required: false,
    },
    control: {
      type: 'boolean',
    },
  },
  minimumOverlayWidth: {
    description: 'Minimum width value of the overlay',
    defaultValue: '200',
    name: (
      <>
        <h5 className="m-0 mb-xs">minimumOverlayWidth</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: '200',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'String',
    },
  },
  initialOverlayWidth: {
    description: 'Minimum default width value of the overlay',
    defaultValue: '200',
    name: (
      <>
        <h5 className="m-0 mb-xs">initialOverlayWidth</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'String',
      },
      defaultValue: {
        summary: '200',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'String',
    },
  },
  headerStyle: {
    description: 'Style of the header',
    defaultValue: '{}',
    name: (
      <>
        <h5 className="m-0 mb-xs">headerStyle</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'object',
      },
      defaultValue: {
        summary: 'Style the header of component. Use object',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'object',
    },
  },
  bodyStyle: {
    description: 'Style of the body',
    defaultValue: '{}',
    name: (
      <>
        <h5 className="m-0 mb-xs">bodyStyle</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'object',
      },
      defaultValue: {
        summary: 'Style the body component. Use object',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'object',
    },
  },
  overlayContainerStyle: {
    description: 'Style of the container',
    defaultValue: '{}',
    name: (
      <>
        <h5 className="m-0 mb-xs">overlayContainerStyle</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'object',
      },
      defaultValue: {
        summary: 'Style the container component. Use object',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'object',
    },
  },
  onClose: {
    description: 'Event callback called when component is closed',
    table: {
      category: 'Events',
      type: {
        summary:
          'event:  ({isOpen: boolean & (React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>)}) => void',
      },
    },
  },
  onPinModeChanged: {
    description: 'Event callback called when pin mode is changed',
    table: {
      category: 'Events',
      type: {
        summary:
          '(event:  React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>, isPinned: boolean) => void',
      },
    },
  },
  onSizeChanged: {
    description: 'Event callback called when size is changed',
    table: {
      category: 'Events',
      type: {
        summary:
          '(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>, selectedIndex: Number) => void',
      },
    },
  },
  onWidthChanged: {
    description: 'Event callback called when width is changed',
    table: {
      category: 'Events',
      type: {
        summary: '(width: number) => void',
      },
    },
  },
  onClickOutside: {
    description: 'Event callback called when click occurs outside of the overlay',
    table: {
      category: 'Events',
      type: {
        summary: '() => void',
      },
    },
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
