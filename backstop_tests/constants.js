const NEUTRAL_COMPONENT_LIST = [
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
  'Drawer',
  'Dropdown',
  'DropdownButton',
  'Feedback',
  'FileNumberInput',
  'FormControl',
  //'Header',
  //'Headernext',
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
  //'PriorityContainer',
  'ProgressBar',
  //'Radio',
  'Radiogroup',
  //'RoleIndicator',
  'Sidebar',
  //'SidebarLegacy',
  //'Skeleton',
  'Slider',
  'Spinner',
  'Splitbutton',
  'Stepper',
  'Tabs',
  'Tag',
  'Textarea',
  'TimePicker',
  'Toggle',
  'Tooltip',
  'Treeview',
  'Upload',
];

const CORPORATE_COMPONENT_LIST = ['Button', 'Carousel'];

const COMPONENT_LIST = {
  neutral: NEUTRAL_COMPONENT_LIST,
  corporate: CORPORATE_COMPONENT_LIST,
};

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
    deviceScaleFactor: 2,
    pageScaleFactor: 1,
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
    deviceScaleFactor: 1,
    pageScaleFactor: 1,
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
const SCOPE_LIST = ['neutral', 'corporate'];
const CORPORATE_THEME = 'corporate';
const CORPORATE_SCENARIOS_DIR = 'corporate_theme';
const CORPORATE_BITMAP_REFERENCE_PATH = 'backstop_data/corporate_bitmap_references';

module.exports = {
  COMPONENT_LIST,
  VIEW_PORTS,
  ALL_ID,
  THEME_LIST,
  SCOPE_LIST,
  CORPORATE_THEME,
  CORPORATE_SCENARIOS_DIR,
  CORPORATE_BITMAP_REFERENCE_PATH,
CORPORATE_BITMAP_REFERENCE_PATH,

// ==========================================
// Neutral Storybook Serving Options
// ==========================================
BASE_URL: 'http://127.0.0.1:8080/', // Local production build
// BASE_URL: 'https://designsystem.apps.epo.org/storybook/neutral/4/', // External
// BASE_URL: 'http://localhost:33131/', // Local development build

// ==========================================
// Corporate Storybook Serving Options
// ==========================================
BASE_CORPORATE_URL: 'http://127.0.0.1:8081/', // Local production build
// BASE_CORPORATE_URL: 'https://designsystem.apps.epo.org/storybook/corporate/4/', // External
// BASE_CORPORATE_URL: 'http://localhost:33132/', // Local development build
};
