import React from 'react';

export const argTypes = {
  size: {
    description: 'Defines the size of the component',
    defaultValue: 'default',
    name: (
      <>
        <h5 className="m-0 mb-xs">size</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">productName</h5>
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
      type: 'text',
    },
  },
  leftLayout: {
    description: 'Left layout of the header',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">leftLayout</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">rightLayout</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">leftLayoutClassname</h5>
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
      type: 'text',
    },
  },
  rightLayoutClassname: {
    description: 'Classname of the right layout',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">rightLayoutClassname</h5>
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
      type: 'text',
    },
  },
  zIndex: {
    description: 'zIndex of the header component',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">zIndex</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">productLogo</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">tooltipProductLogo</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">productLogoClassname</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">productLogoContainer</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">showProductLogoTooltipWhenViewportWidthHas</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">toggleSidebar</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">sidebarIconToggleClassName</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">sidebarIsOpen</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">sidebarButton</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">utilitiesContainerClassName</h5>
      </>
    ),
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
    name: (
      <>
        <h5 className="m-0 mb-xs">extraUtilityActions</h5>
      </>
    ),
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
      'Props of utilities buttons and side canvas. Keys: help, 2ndWindow, settings, appSwitcher. Each key has buttonProps and sideCanvasProps.',
    defaultValue: undefined,
    name: (
      <>
        <h5 className="m-0 mb-xs">utilityConfigProps</h5>
      </>
    ),
    table: {
      category: 'Utilities',
      disable: false,
      type: {
        summary:
          'Record<UtilityButtonsKeys, { buttonProps?: IUtilityButtonProps, sideCanvasProps?: IUtilitySideCanvasProps }>',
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
