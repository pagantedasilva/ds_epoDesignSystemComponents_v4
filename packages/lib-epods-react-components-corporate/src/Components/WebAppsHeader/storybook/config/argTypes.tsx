export const argTypes = {
  buttonSection: {
    description: 'The section where the buttons will be displayed',
    table: {
      category: 'Theme and layout',
      type: { summary: 'ReactNode' },
    },
    control: { type: 'object' },
  },
  className: {
    description: 'Class name for the component',
    table: {
      category: 'Theme and layout',
      type: { summary: 'string' },
    },
    control: { type: 'text' },
  },
  isMenuOpened: {
    description: 'Props if the menu is opened for the menu button to show the proper icon',
    table: {
      category: 'State',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  menuButtonLabel: {
    description: 'The label for the menu button, used for accessibility',
    table: {
      category: 'Accessibility',
      type: { summary: 'string' },
    },
    control: { type: 'text' },
    defaultValue: 'Open / Close menu button',
  },
  onLogoClick: {
    description: 'Triggered when the logo is clicked',
    table: {
      category: 'Events',
      type: { summary: '(event) => void' },
    },
    control: { disable: true },
  },
  onlyDesktopButtonSection: {
    description: 'Displays the button section only on desktop view',
    table: {
      category: 'Theme and layout',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  onMenuButtonClick: {
    description: 'Triggered when the menu button is clicked',
    table: {
      category: 'Events',
      type: { summary: '(event) => void' },
    },
    control: { disable: true },
  },
  onTitleClick: {
    description: 'Triggered when the title is clicked',
    table: {
      category: 'Events',
      type: { summary: '(event) => void' },
    },
    control: { disable: true },
  },
  title: {
    description: 'The title displayed in the component',
    table: {
      category: 'Theme and layout',
      type: { summary: 'string' },
    },
    control: { type: 'text' },
    defaultValue: 'Service Name',
  },
  overrides: {
    description:
      'Override components for MenuButton, Logo, and Title (e.g. overrides={{ Logo: { component: () => <h4>test</h4> } }})',
    table: {
      category: 'Custom Components',
    },
    control: { disable: true },
  },
};
