export const argTypes = {
  size: {
    description: 'Defines the size of the component',
    defaultValue: 'default',
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: 'default',
      },
    },
    control: {
      type: 'select',
      options: ['compact', 'default'],
    },
  },
  productName: {
    description: 'Project name (DFR, Ansera, MyEPO)',
    defaultValue: '',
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
      type: 'text',
    },
  },
  leftLayout: {
    description: 'Left layout of the header',
    defaultValue: '',
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'ReactNode',
      },
      defaultValue: {
        summary: '',
      },
    },
  },
  rightLayout: {
    description: 'Right layout of the header',
    defaultValue: '',
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'ReactNode',
      },
      defaultValue: {
        summary: '',
      },
    },
  },
  leftLayoutClassname: {
    description: 'Classname of the left layout',
    defaultValue: '',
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
      type: 'text',
    },
  },
  rightLayoutClassname: {
    description: 'Classname of the right layout',
    defaultValue: '',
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
      type: 'text',
    },
  },
  zIndex: {
    description: 'zIndex of the header component',
    defaultValue: '',
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'number',
      },
      defaultValue: {
        summary: '',
      },
    },
    control: {
      type: 'number',
    },
  },
  productLogo: {
    description: 'Displays the logo',
    defaultValue: false,
    table: {
      category: 'Product Logo',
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
  tooltipProductLogo: {
    description: 'Product logo tooltip',
    defaultValue: '',
    table: {
      category: 'Product Logo',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: '',
      },
    },
    control: {
      type: 'text',
    },
  },
  productLogoClassname: {
    description: 'Classname of the product logo',
    defaultValue: '',
    table: {
      category: 'Product Logo',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: '',
      },
    },
    control: {
      type: 'text',
    },
  },
  productLogoContainer: {
    description: 'Render what icon is required (svg recommended)',
    defaultValue: '',
    table: {
      category: 'Product Logo',
      disable: false,
      type: {
        summary: 'ReactNode',
      },
      defaultValue: {
        summary: '',
      },
    },
  },
  showProductLogoTooltipWhenViewportWidthHas: {
    description:
      'Shows product name as a tooltip when the viewport is less than value. The prop is correlated with the product name. See DFR usecase storybook.',
    defaultValue: 1280,
    table: {
      category: 'Product Logo',
      disable: false,
      type: {
        summary: 'number',
      },
      defaultValue: {
        summary: '1280',
      },
    },
    control: {
      type: 'number',
    },
  },
  toggleSidebar: {
    description: 'Enables the sidebar button icon',
    defaultValue: false,
    table: {
      category: 'Sidebar',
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
  sidebarIconToggleClassName: {
    description: 'Classname of the sidebar toggle icon',
    defaultValue: '',
    table: {
      category: 'Sidebar',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: '',
      },
    },
    control: {
      type: 'text',
    },
  },
  sidebarIsOpen: {
    description: 'Sidebar default state. May be open by default (e.g. page is loaded)',
    defaultValue: false,
    table: {
      category: 'Sidebar',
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
  sidebarButton: {
    description: 'Sidebar button config with tooltip and icon for open/close states',
    defaultValue: undefined,
    table: {
      category: 'Sidebar',
      disable: false,
      type: {
        summary: '{ tooltip?: { open: string, close: string }, icon?: { open: string, close: string } }',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: {
      type: 'object',
    },
  },
  onClickSidebarToggle: {
    description: 'Event called when user clicks on sidebar icon',
    table: {
      category: 'Events',
      type: {
        summary: '(value) => void',
      },
    },
  },
  onTouchStartSidebarToggle: {
    description: 'Event called when user touches the screen on sidebar button',
    table: {
      category: 'Events',
      type: {
        summary: '(value) => void',
      },
    },
  },
  utilitiesContainerClassName: {
    description: 'Classname of the utility buttons container',
    defaultValue: '',
    table: {
      category: 'Utilities',
      disable: false,
      type: {
        summary: 'string',
      },
      defaultValue: {
        summary: '',
      },
    },
    control: {
      type: 'text',
    },
  },
  extraUtilityActions: {
    description: 'Extra utilities buttons (added on the left of default buttons)',
    defaultValue: [],
    table: {
      category: 'Utilities',
      disable: false,
      type: {
        summary: 'IUtilityButtonType[]',
      },
      defaultValue: {
        summary: '[]',
      },
    },
    control: {
      type: 'object',
    },
  },
  utilityConfigProps: {
    description:
      'Props of utilities buttons and side canvas. Keys: help, 2ndWindow, settings, appSwitcher. Each key accepts buttonProps and sideCanvasProps. ' +
      'Use buttonProps.disableDefaultBehavior to suppress the default side canvas behaviour, ' +
      'so custom behaviour can be handled entirely via the onClick / onTouchStart callbacks.',
    defaultValue: undefined,
    table: {
      category: 'Utilities',
      disable: false,
      type: {
        summary:
          'Record<UtilityButtonsKeys, { buttonProps?: IUtilityButtonProps, sideCanvasProps?: IUtilitySideCanvasProps }>\n\n',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: {
      type: 'object',
    },
  },
  updateCanvasState: {
    description: 'Callback for changing the sidecanvas state',
    table: {
      category: 'Events',
      type: {
        summary: '(canvas: ActiveSideCanvas) => void',
      },
    },
  },
  buttonRefMap: {
    description:
      'Mapping of ActiveSideCanvas types to their corresponding button refs. Used to include utility button refs in focus lock for proper focus management.',
    defaultValue: undefined,
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'Record<ActiveSideCanvas, React.RefObject<HTMLElement> | undefined>',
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
  sideCanvasProps: {
    description: 'Props forwarded to the internal SideCanvas instance.',
    defaultValue: undefined,
    table: {
      category: 'SideCanvas',
      disable: false,
      type: {
        summary: 'Partial<ISideCanvasProps>',
      },
      defaultValue: {
        summary: 'undefined',
      },
    },
    control: {
      type: 'object',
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
