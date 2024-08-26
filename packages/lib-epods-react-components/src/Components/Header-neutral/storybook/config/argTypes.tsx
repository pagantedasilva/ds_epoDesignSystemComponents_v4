import React from 'react';

export const argTypes = {
  backgroundColor: {
    description: 'Background of the header',
    defaultValue: 'var(--epods--color-bg)',
    name: (
      <>
        <h5 className="m-0 mb-xs">backgroundColor</h5>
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
    type: {
      required: false,
    },
    control: {
      type: 'string',
    },
  },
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
    type: {
      required: false,
    },
    control: {
      type: 'string',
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
        summary: '<div></div>',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'ReactNode',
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
        summary: '<div></div>',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'ReactNode',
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
    type: {
      required: false,
    },
    control: {
      type: 'number',
    },
  },
  isAppSwitcherDraggable: {
    description: 'Enables the dragable AppSwitcher',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">isAppSwitcherDraggable</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: '',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'boolean',
    },
  },
  onUserStateChange: {
    description: 'Event called when app switcher changes the state',
    table: {
      category: 'Events',
      type: {
        summary: 'projectData: ProjectData[]',
      },
    },
  },
  settingsTitle: {
    description: 'Title of th settings drawwer',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">settingsTitle</h5>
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
    type: {
      required: false,
    },
    control: {
      type: 'string',
    },
  },
  settingsContainer: {
    description: 'ReactNode container of the settings drawer',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">settingsContainer</h5>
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
    type: {
      required: false,
    },
    control: {
      type: 'ReactNode',
    },
  },
  helpTitle: {
    description: 'Title of the help drawwer',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">helpTitle</h5>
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
    type: {
      required: false,
    },
    control: {
      type: 'string',
    },
  },
  helpContainer: {
    description: 'ReactNode container of the help drawer',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">helpContainer</h5>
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
    type: {
      required: false,
    },
    control: {
      type: 'ReactNode',
    },
  },
  appSwitcherTitle: {
    description: 'Title of the AppSwitcher drawwer',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">helpTitle</h5>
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
    type: {
      required: false,
    },
    control: {
      type: 'string',
    },
  },
  enableAppSwitcher: {
    description: 'Enables AppSwitcher icon',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">enableAppSwitcher</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: '',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'boolean',
    },
  },
  onClickEnableAppSwitcher: {
    description: 'Event called when user clicks on AppSwitcher icon',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
    },
  },
  enableSettings: {
    description: 'Enables Settings icon',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">enableSettings</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: '',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'boolean',
    },
  },
  onClickEnableSettings: {
    description: 'Event called when user clicks on Settings icon',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
    },
  },
  enableHelp: {
    description: 'Enable Help icon',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">enableHelp</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: '',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'boolean',
    },
  },
  onClickEnableHelp: {
    description: 'Event called when user clicks on Help icon',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
      },
    },
  },
  enable2ndWindow: {
    description: 'Enable Second window icon',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">enable2ndWindow</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: '',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'boolean',
    },
  },
  onClickEnable2ndWindow: {
    description: 'Event called when user clicks on settings icon',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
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
      category: 'Layout',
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
      type: 'string',
    },
  },
  extraUtilityActions: {
    description: 'Extra utilities buttons (add on the left of default buttons)',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">extraUtilityActions</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'An array of IUtilityButtonType',
      },
      defaultValue: {
        summary: '',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'IUtilityButtonType',
    },
  },
  productLogo: {
    description: 'Displays the logo',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">productLogo</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: '',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'boolean',
    },
  },
  tooltipProductLogo: {
    description: 'product logo tooltip',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">tooltipProductLogo</h5>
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
    type: {
      required: false,
    },
    control: {
      type: 'string',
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
      category: 'Layout',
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
      type: 'string',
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
      category: 'Layout',
      disable: false,
      type: {
        summary: 'ReactNode',
      },
      defaultValue: {
        summary: '',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'ReactNode',
    },
  },
  showProductLogoTooltipWhenViewportWidthHas: {
    description:
      'Shows product name as a tooltip when the viewport is less then value. The prop is corelated with the product name. See DFR usecase storybook.',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">showProductLogoTooltipWhenViewportWidthHas</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'number',
      },
      defaultValue: {
        summary: '1280',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'number',
    },
  },
  toggleSidebar: {
    description: 'Enables the sidebar button icon',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">toggleSidebar</h5>
      </>
    ),
    table: {
      category: 'Layout',
      disable: false,
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: '',
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'boolean',
    },
  },
  sidebarToggleClassName: {
    description: 'Classname of the sidebar logo',
    defaultValue: '',
    name: (
      <>
        <h5 className="m-0 mb-xs">sidebarToggleClassName</h5>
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
    type: {
      required: false,
    },
    control: {
      type: 'string',
    },
  },
  onClickSidebarToggle: {
    description: 'Event called when user clicks on sidebar icon',
    table: {
      category: 'Events',
      type: {
        summary: '(event) => void',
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

// summary: "'bottomLeft' | 'auto' | 'topLeft' | 'top' | 'topRight' | 'rightTop' | 'right' | 'rightBottom' | 'bottomRight' | 'bottom' | 'leftBottom' | 'left' | 'leftTop'",
