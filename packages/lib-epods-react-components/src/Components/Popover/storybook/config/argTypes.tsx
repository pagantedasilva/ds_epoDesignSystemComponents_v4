export const argTypes = {
  accessibilityType: {
    table: {
      disable: true,
      type: {
        summary: "'popover' | 'menu' | 'none'",
        defaultValue: 'none',
      },
      defaultValue: 'none',
      category: 'Theming and layout',
    },
    defaultValue: 'none',
    options: ['popover', 'menu', 'none'],
    type: 'select',
    description: 'Controls how this popover behaves for screen readers and other assistive devices',
  },
  focusLock: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: true,
    description: 'If true, focus will be locked to the popover contents',
    type: 'boolean',
  },
  autoFocus: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: false,
    description: 'If true, focus will shift to the first interactive element within the popover',
    type: 'boolean',
  },
  returnFocus: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: true,
    description:
      'If true, focus will shift back to the original element after popover closes. Set this to false if focusing the original element triggers the popover.',
    type: 'boolean',
  },
  ignoreBoundary: {
    table: { category: 'Theming and layout' },
    defaultValue: false,
    description: 'If true, popover element will not avoid element boundaries',
    type: 'boolean',
  },
  onMouseEnterDelay: {
    table: { category: 'Theming and layout', disable: true },
    defaultValue: 'auto',
    description: 'Number of milliseconds to wait before showing the popover after mouse enters the trigger element',
    type: 'number',
  },
  onMouseLeaveDelay: {
    table: { category: 'Theming and layout', disable: true },
    description: 'Number of milliseconds to wait before hiding the popover after mouse leaves the trigger element',
  },
  placement: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: 'right',
    options: ['top', 'bottom', 'left', 'right', 'auto'],
    description: 'Controls how to position the popover relative to the target.',
    type: 'select',
  },
  mountNode: {
    table: { category: 'Theming and layout', disable: true },
    description: 'Defines where to mount the popover. It accepts an HTMLElement',
  },
  animateOutTime: {
    table: { category: 'Theming and layout', disable: true },
    description: 'Number of milliseconds used to fade out the popover',
    type: 'number',
  },
  popperOptions: {
    table: { category: 'Theming and layout', disable: true },
    description: 'Popper options override https://popper.js.org/popper-documentation.html#Popper.Defaults.',
  },
  renderAll: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: false,
    description: 'Renders all popover content for SEO purposes regardless of popover isOpen state',
    type: 'boolean',
  },
  children: {
    table: { category: 'Theming and layout', disable: true },
    description: 'The content that will trigger the popover',
  },
  content: {
    table: { category: 'Theming and layout', disable: true },
    description: 'The content of the popover',
  },
  dismissOnClickOutside: {
    table: { disable: true, category: 'Theming and layout' },
    defaultValue: true,
    description: 'Dismiss the popover when click outside of the popover itself',
    type: 'boolean',
  },
  dismissOnEsc: {
    table: { disable: true, category: 'Theming and layout' },
    defaultValue: true,
    description: 'Dismiss the popover when click the escape key on a keyboard',
    type: 'boolean',
  },
  isOpen: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: false,
    description: 'Sets the status of the popover',
  },
  initialState: {
    table: { category: 'Theming and layout', disable: true },
    defaultValue: { isOpen: false },
    description: 'Sets the initial state for the stateful-popover',
  },
  onBlur: {
    table: { category: 'Events', disable: false },
    description: 'Calls an onBlur event',
  },
  onFocus: {
    table: { category: 'Events', disable: false },
    description: '	Calls an onFocus event',
  },
  onOpen: {
    table: { category: 'Events', disable: false },
    description: 'Calls an onOpen event',
  },
  onClose: {
    table: { category: 'Events', disable: false },
    description: 'Calls an onClose event',
  },
  size: {
    table: { category: 'Theming and layout' },
    description: 'Size of the popover',
    type: 'select',
    options: ['mini', 'compact', 'default', 'large'],
    defaultValue: 'default',
  },
  // --------------------------------
  showArrow: {
    description: 'Shows an arrow',
    table: {
      category: 'Theming and layout',
    },
    type: 'boolean',
    defaultValue: true,
  },
  inverted: { table: { category: 'Experimental' } },
  BgColor: { table: { disable: true } },
  triggerType: { table: { disable: true } },
  stateReducer: { table: { disable: true } },
  overrides: { table: { disable: true } },
  anchorProps: { table: { disable: true } },
  // -----------------------------------
  story: { table: { disable: true } },
  id: { table: { disable: true } },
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
  /* -------------------------------------------- */
};
