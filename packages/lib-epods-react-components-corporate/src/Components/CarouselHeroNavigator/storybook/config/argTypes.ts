export const argTypes = {
  navigatorTabs: {
    control: 'object',
    description: 'Array of carousel tab items to display in the navigator',
    defaultValue: [],
    table: {
      type: {
        summary: 'NavigatorTab[]',
        detail: 'Array<{ id: number; content: React.ReactNode }>',
      },
    },
  },
  activeTab: {
    control: { type: 'number', min: 0, max: 6 },
    description: 'Index of the currently active page/slide',
    table: {
      type: { summary: 'number' },
    },
  },
  pauseActive: {
    control: 'boolean',
    description: 'Whether autoplay is currently paused',
    defaultValue: false,
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'false' },
    },
  },
  onTabClick: {
    action: 'onTabClick',
    description: 'Callback fired when a tab is clicked, receives the tab index',
    table: {
      type: { summary: '(index: number) => void' },
    },
  },
  togglePause: {
    action: 'togglePause',
    description: 'Callback to toggle the autoplay pause state',
    table: {
      type: { summary: '() => void' },
    },
  },
  onMouseEnterCb: {
    action: 'onMouseEnterCb',
    description: 'Callback fired on mouse enter',
    table: {
      type: { summary: '() => void' },
    },
  },
  onMouseLeaveCb: {
    action: 'onMouseLeaveCb',
    description: 'Callback fired on mouse leave',
    table: {
      type: { summary: '() => void' },
    },
  },
};
