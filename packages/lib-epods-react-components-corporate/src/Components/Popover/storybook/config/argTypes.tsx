import { PlacementMap } from '../../types';

export const argTypes = {
  isOpen: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: false,
    description: 'Sets the status of the popover',
    control: { disable: true },
  },
  story: { table: { disable: true }, hide: true },
  accessibilityType: {
    table: {
      disable: false,
      type: {
        summary: "'popover' | 'menu' | 'none'",
        defaultValue: 'none',
      },
      defaultValue: 'none',
      category: 'Theming and layout',
    },
    defaultValue: 'none',
    options: ['popover', 'menu', 'none'],
    description: 'Controls how this popover behaves for screen readers and other assistive devices',
    control: { type: 'select', options: ['popover', 'menu', 'none'] },
  },
  focusLock: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: true,
    description: 'If true, focus will be locked to the popover contents',
    control: { type: 'boolean' },
  },
  autoFocus: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: false,
    description: 'If true, focus will shift to the first interactive element within the popover',
    control: { type: 'boolean' },
  },
  returnFocus: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: true,
    description:
      'If true, focus will shift back to the original element after popover closes. Set this to false if focusing the original element triggers the popover.',
    control: { type: 'boolean' },
  },
  ignoreBoundary: {
    table: { category: 'Theming and layout' },
    defaultValue: false,
    description: 'If true, popover element will not avoid element boundaries',
    control: { type: 'boolean' },
  },
  onMouseEnterDelay: {
    table: { category: 'Theming and layout', disable: true },
    defaultValue: 'auto',
    description: 'Number of milliseconds to wait before showing the popover after mouse enters the trigger element',
    control: { type: 'number' },
  },
  onMouseLeaveDelay: {
    table: { category: 'Theming and layout', disable: true },
    description: 'Number of milliseconds to wait before hiding the popover after mouse leaves the trigger element',
  },
  placement: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: 'right',
    options: Object.keys(PlacementMap),
    description: 'Controls how to position the popover relative to the target.',
    control: { type: 'select', options: Object.keys(PlacementMap) },
  },
  mountNode: {
    table: { category: 'Theming and layout', disable: true },
    description: 'Defines where to mount the popover. It accepts an HTMLElement',
  },
  animateOutTime: {
    table: { category: 'Theming and layout', disable: true },
    description: 'Number of milliseconds used to fade out the popover',
    control: { type: 'number' },
  },
  popperOptions: {
    table: { category: 'Theming and layout', disable: true },
    description: 'Popper options override https://popper.js.org/popper-documentation.html#Popper.Defaults.',
  },
  renderAll: {
    table: { category: 'Theming and layout', disable: false },
    defaultValue: false,
    description: 'Renders all popover content for SEO purposes regardless of popover isOpen state',
    control: { type: 'boolean' },
  },
  children: {
    table: { category: 'Theming and layout', disable: true },
    description: 'The content that will trigger the popover',
  },
  content: {
    table: { category: 'Theming and layout', disable: true },
    description: 'The content of the popover',
  },
  showArrow: {
    description: 'Shows an arrow',
    table: {
      category: 'Theming and layout',
    },
    control: { type: 'boolean' },
    defaultValue: true,
  },
  showCloseIcon: {
    description: 'Whether to show a close icon.',
    table: {
      category: 'Theming and layout',
    },
    control: { type: 'boolean' },
    defaultValue: true,
  },
  onCloseIconClick: {
    table: { category: 'Theming and layout', disable: false },
    description: 'A function that fires on close icon click',
    control: { disable: true },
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
  onClick: {
    table: { category: 'Events', disable: false },
    description: 'Handler for target element click',
  },
  onEsc: {
    table: { category: 'Events', disable: false },
    description: 'Handler for ESC key press',
  },
  onClickOutside: {
    table: { category: 'Events', disable: false },
    description: 'Handler for clicks outside the popover',
  },
};
