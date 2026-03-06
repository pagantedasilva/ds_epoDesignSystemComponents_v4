export const argTypes = {
  defaultIsExpanded: {
    description: 'Component is open by default',
    defaultValue: true,
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: 'true',
      },
    },
    control: {
      type: 'boolean',
    },
  },
  defaultSizeIndex: {
    description: 'Sets the index of the default size from containerSizes array',
    defaultValue: 0,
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
    control: {
      type: 'number',
    },
  },
  pinable: {
    description: 'Displays Pin button or not',
    defaultValue: true,
    table: {
      category: 'Theme and layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: 'true',
      },
    },
    control: {
      type: 'boolean',
    },
  },
  pinMode: {
    description: 'Defines the size of the component',
    defaultValue: false,
    table: {
      category: 'Theme and layout',
      disable: false,
      type: {
        summary: '{ default: boolean } | false | undefined',
      },
      defaultValue: {
        summary: 'false',
      },
    },
    control: {
      type: 'object',
    },
  },
  closeable: {
    description: 'Displays Close button or not',
    defaultValue: false,
    table: {
      category: 'Theme and layout',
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
  minimumOverlayWidth: {
    description: 'Minimum width value of the overlay',
    defaultValue: 200,
    table: {
      category: 'Dimensions',
      disable: false,
      type: {
        summary: 'number',
      },
      defaultValue: {
        summary: '200',
      },
    },
    control: {
      type: 'number',
    },
  },
  maximumOverlayWidth: {
    description: 'Maximum width value of the overlay. Limits all resize operations (drag, keyboard, size buttons).',
    defaultValue: undefined,
    table: {
      category: 'Dimensions',
      disable: false,
      type: {
        summary: 'number',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: {
      type: 'number',
    },
  },
  initialOverlayWidth: {
    description: 'Initial width value of the overlay on mount',
    defaultValue: undefined,
    table: {
      category: 'Dimensions',
      disable: false,
      type: {
        summary: 'number',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: {
      type: 'number',
    },
  },
  containerSizes: {
    description: 'Sets the sizes of S, M, L (number represents pixels)',
    defaultValue: [],
    table: {
      category: 'Dimensions',
      disable: false,
      type: {
        summary: 'number[]',
      },
      defaultValue: {
        summary: '[]',
      },
    },
    control: {
      type: 'object',
    },
  },
  headerStyle: {
    description: 'Style of the header',
    defaultValue: '{}',
    table: {
      disable: false,
      category: 'Layout',
      type: {
        summary: 'object',
      },
      defaultValue: {
        summary: 'Style the header of component. Use object',
      },
    },
    control: {
      type: 'object',
    },
  },
  bodyStyle: {
    description: 'Style of the body',
    defaultValue: '{}',
    table: {
      disable: false,
      category: 'Layout',
      type: {
        summary: 'object',
      },
      defaultValue: {
        summary: 'Style the body component. Use object',
      },
    },
    control: {
      type: 'object',
    },
  },
  overlayContainerStyle: {
    description: 'Style of the container',
    defaultValue: '{}',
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
    control: {
      type: 'object',
    },
  },
  onClose: {
    description: 'Event callback called when component is closed',
    table: {
      category: 'Events',
      type: {
        summary: '(params: { event: React.MouseEvent<HTMLButtonElement, MouseEvent>, isOpen: boolean }) => void',
      },
    },
  },
  onPinModeChanged: {
    description: 'Event callback called when pin mode is changed',
    table: {
      category: 'Events',
      type: {
        summary: '(params: { event: React.MouseEvent<HTMLButtonElement, MouseEvent>, isPinned: boolean }) => void',
      },
    },
  },
  onSizeChanged: {
    description: 'Event callback called when size is changed',
    table: {
      category: 'Events',
      type: {
        summary: '(params: { event: React.MouseEvent<HTMLButtonElement, MouseEvent>, selectedIndex: number }) => void',
      },
    },
  },
  onDragging: {
    description: 'Event callback fired continuously during resize drag operation',
    table: {
      category: 'Events',
      type: {
        summary: '(width: number) => void',
      },
    },
  },
  onKeyDownResize: {
    description: 'Custom keyboard handler for resize functionality',
    table: {
      category: 'Events',
      type: {
        summary:
          '(e: React.KeyboardEvent<HTMLDivElement>, resizeContext: { asideRef, pinnedSpaceRef, orientation }) => void',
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
