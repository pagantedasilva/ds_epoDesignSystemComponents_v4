const COMPONENT_LIST = [
  'Applicationnumber',
  'Avatar',
  'Badge',
  'Breadcrumbs',
  'Button',
  'Buttongroup',
  'Card',
  'Checkbox',
  'Contextmenu',
  'DataTree',
  'Datatable',
  'Datepicker',
  'Dialog',
  'Dossierinput',
  'Drawer',
  'Dropdown',
  'DropdownButton',
  'Feedback',
  // 'FileNumberInput',
  'FormControl',
  'Header',
  // 'Headernext',
  'History',
  'Icon',
  'Input',
  'Link',
  'List',
  'Notification',
  'Paginator',
  'Panel',
  'PhoneInput',
  'Popover',
  'PriorityContainer',
  'ProgressBar',
  'Radio',
  'Radiogroup',
  'RoleIndicator',
  'Sidebar',
  // 'SidebarLegacy', no stories
  'Skeleton',
  'Slider',
  'Spinner',
  'Splitbutton',
  'Stepper',
  'Tabs',
  'Tag',
  'Textarea',
  'Toggle',
  'Tooltip',
  'Treeview',
  'Upload',
];

const VIEW_PORTS = [
  // ,
  // ,
  // ,
  {
    label: 'XS',
    width: 320,
    height: 480,
    deviceScaleFactor: 2,
    mobile: true,
    hasTouch: true,
  },
  {
    label: 'SM',
    width: 576,
    height: 667,
    deviceScaleFactor: 2.0,
    pageScaleFactor: 1.0,
    mobile: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1',
  },
  {
    label: 'MD',
    width: 768,
    height: 1024,
  },
  {
    label: 'LG',
    width: 960,
    height: 1280,
    deviceScaleFactor: 1.0,
    pageScaleFactor: 1.0,
    mobile: true,
    userAgent:
      'Mozilla/5.0 (iPad; CPU iPad OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1',
  },
  {
    label: 'XL2',
    width: 1920,
    height: 1080,
  },
];

const ALL_ID = 'All';

const THEME_LIST = ['light', 'dark'];

module.exports = {
  COMPONENT_LIST,
  VIEW_PORTS,
  ALL_ID,
  THEME_LIST,
  BASE_URL: 'http://127.0.0.1:8080/', // LOCAL PROD BUILD
  // BASE_URL: 'https://designsystem.apps.epo.org/storybook/neutral/3/', //EXTERNAL
  // BASE_URL: 'http://localhost:33130/',// LOCAL DEV BUILD
};
