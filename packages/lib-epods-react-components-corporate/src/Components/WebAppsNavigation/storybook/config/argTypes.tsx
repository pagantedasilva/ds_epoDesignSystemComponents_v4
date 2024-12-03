export const argTypes = {
  isInitiallyCollapsed: {
    description: 'Defines if the navigation panel is initially collapsed',
    table: {
      category: 'State',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  isMenuOpenOrExpanded: {
    description: 'Indicates if the menu is open or expanded',
    table: {
      category: 'State',
      type: { summary: 'boolean' },
    },
    defaultValue: true,
    control: { type: 'boolean' },
  },
  toggleMenu: {
    description: 'Function to toggle the menu state',
    table: {
      category: 'Events',
      type: { summary: '(menuOpenOrClose: boolean) => void' },
    },
    control: { disable: true },
  },
  navigation: {
    description: 'List of navigation items',
    table: {
      category: 'Data',
      type: { summary: 'NavigationItemType[]' },
    },
    control: { type: 'object' },
  },
  navigationUtilitiesList: {
    description: 'List of utility items in the navigation panel',
    table: {
      category: 'Data',
      type: { summary: 'UtilitiesListItem[]' },
    },
    control: { type: 'object' },
  },
  navigationUtilitiesContent: {
    description: 'Custom content for the utilities section',
    table: {
      category: 'Data',
      type: { summary: 'UtilitiesContent[]' },
    },
    control: { type: 'object' },
  },
  webAppsHeaderRef: {
    description: 'Reference to the WebAppsHeader for it to be excluded from the click outside listener',
    table: {
      category: 'Theme and layout',
      type: { summary: 'string' },
    },
    control: { type: 'text' },
  },
  className: {
    description: 'Additional CSS class names for the component',
    table: {
      category: 'Theme and layout',
      type: { summary: 'string' },
    },
    control: { type: 'text' },
  },
};
