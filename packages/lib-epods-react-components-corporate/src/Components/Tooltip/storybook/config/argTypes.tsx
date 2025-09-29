export const argTypes = {
  placement: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: 'right',
    options: ['top', 'bottom', 'left', 'right', 'auto'],
    description: 'Controls how to position the popover relative to the target.',
    control: { type: 'select', options: ['top', 'bottom', 'left', 'right', 'auto'] },
    type: {
      summary: '"top" | "bottom" | "left" | "right" | "auto"',
    },
  },
  triggerType: {
    table: { disable: true, category: 'Control' },
    defaultValue: 'hover',
    options: ['hover', 'click'],
    control: { type: 'select', options: ['hover', 'click'] },
  },
  content: {
    table: { category: 'Theming and layout' },
    defaultValue: 'Download invoice',
    description: 'The content of the tootip',
    type: {
      summary: 'ReactNode',
    },
  },
  onMouseEnterDelay: {
    table: { category: 'Control' },
    defaultValue: '500',
    control: { type: 'number' },
    type: {
      summary: 'Number',
    },
  },
  onMouseLeaveDelay: {
    table: { category: 'Control' },
    defaultValue: '0',
    control: { type: 'number' },
    type: {
      summary: 'Number',
    },
  },
  anchorProps: { table: { disable: true } },
  overrides: { table: { disable: true } },
  inverted: { table: { disable: true } },
  apps: { table: { disable: true } },
  iconAfter: { table: { disable: true } },
  iconBefore: { table: { disable: true } },
  link: { table: { disable: true } },
  mountNode: {
    table: { category: 'Theming and layout', disable: true },
    //defaultValue: 'auto',
    //options: ['top', 'bottom', 'left', 'right', 'auto'],
    description: 'Defines where to mount the popover. It accepts an HTMLElement',
    //control: { type: 'select' }
  },
  anchor: { table: { disable: true } },
  BodyStyle: { table: { disable: true } },

  children: { table: { disable: true } },
  initialState: { table: { disable: true } },
  accessibilityType: { table: { disable: true } },
  dismissOnClickOutside: { table: { disable: true } },
  dismissOnEsc: { table: { disable: true } },
  ignoreBoundary: { table: { disable: true }, defaultValue: true },
  popperOptions: { table: { disable: true } },
  renderAll: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: false,
    //options: ['top', 'bottom', 'left', 'right', 'auto'],
    description: 'Renders all popover content for SEO purposes regardless of popover isOpen state',
    control: { type: 'boolean' },
    type: {
      summary: 'Boolean',
    },
  },
  isOpen: {
    table: { category: 'Theming and layout', disable: true },
    defaultValue: false,
    //options: ['top', 'bottom', 'left', 'right', 'auto'],
    description: 'Sets the status of the tooltip',
    control: { type: 'boolean' },
  },
  stateReducer: { table: { disable: true } },
  animateOutTime: { table: { disable: true } },
  onBlur: {
    table: { category: 'Events', disable: false },
    //defaultValue: 'auto',
    //options: ['top', 'bottom', 'left', 'right', 'auto'],
    description: 'Calls an onBlur event',
    //control: { type: 'select' }
    type: {
      summary: '(() => any)',
    },
  },
  onFocus: {
    table: { category: 'Events', disable: false },
    //defaultValue: 'auto',
    //options: ['top', 'bottom', 'left', 'right', 'auto'],
    description: '	Calls an onFocus event',
    //control: { type: 'select' }
    type: {
      summary: '(() => any)',
    },
  },
  onOpen: {
    table: { category: 'Events', disable: false },
    //defaultValue: 'auto',
    description: 'Calls an onOpen event',
    //control: { type: 'select' }
    type: {
      summary: '(() => any)',
    },
  },
  onClose: {
    table: { category: 'Events', disable: false },
    //defaultValue: 'auto',
    description: 'Calls an onClose event',
    //control: { type: 'select' }
    type: {
      summary: '(() => any)',
    },
  },
  // -----------------------------------
  story: { table: { disable: true } },
  id: { table: { disable: true } },
  inputRef: { table: { disable: true } },
  key: { table: { disable: true } },
  ref: { table: { disable: true } },
  className: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  name: { table: { disable: true } },
  tabIndex: { table: { disable: true } },
  'input-props': { table: { disable: true } },
};
