import { TETHER_PLACEMENT } from 'baseui/layer';
import { ACCESSIBILITY_TYPE, TRIGGER_TYPE } from 'baseui/popover';

export const argTypes = {
  placement: {
    table: {
      category: 'Theming and layout',
      type: {
        summary: ['top', 'bottom', 'left', 'right', 'auto'],
      },
    },
    defaultValue: 'right',
    options: ['top', 'bottom', 'left', 'right', 'auto'],
    description: 'Controls how to position the popover relative to the target.',
    control: { type: 'select', options: ['top', 'bottom', 'left', 'right', 'auto'] },
  },
  size: {
    table: {
      category: 'Theming and layout',
      type: {
        summary: ['mini', 'compact', 'default', 'large'],
      },
    },
    description: 'Size of the popover',
    control: {
      type: 'select',
      options: ['mini', 'compact', 'default', 'large'],
      defaultValue: 'default',
    },
  },
  triggerType: {
    table: {
      disable: true,
      category: 'Control',
      type: {
        summary: ['hover', 'click'],
      },
    },
    defaultValue: 'hover',
    options: ['hover', 'click'],
    control: { type: 'select', options: ['hover', 'click'] },
  },
  onMouseEnterDelay: {
    table: {
      category: 'Control',
      type: {
        summary: 'number',
      },
    },
    defaultValue: '500',
    control: { type: 'number' },
  },
  onMouseLeaveDelay: {
    table: {
      category: 'Control',
      type: {
        summary: 'number',
      },
    },
    defaultValue: '0',
    control: { type: 'number' },
  },
  anchorProps: { table: { disable: true } },
  overrides: { table: { disable: true } },
  inverted: { table: { disable: true } },
  apps: { table: { disable: true } },
  iconAfter: { table: { disable: true } },
  iconBefore: { table: { disable: true } },
  link: { table: { disable: true } },
  mountNode: { table: { disable: true } },
  anchor: { table: { disable: true } },
  BodyStyle: { table: { disable: true } },
  children: { table: { disable: true } },
  initialState: { table: { disable: true } },
  content: { table: { disable: true } },
  accessibilityType: { table: { disable: true } },
  accessibilityRelation: {
    table: {
      category: 'Control',
      type: {
        summary: ['description', 'label'],
      },
    },
    defaultValue: 'description',
    options: ['description', 'label'],
    description:
      'Controls the ARIA relationship between the trigger and the tooltip. Use "description" (default) when the tooltip provides supplementary info (aria-describedby). Use "label" when the tooltip IS the accessible name (aria-labelledby).',
    control: { type: 'select', options: ['description', 'label'] },
  },
  focusLock: {
    table: {
      category: 'Theming and layout',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: true,
    description: 'If true, focus will be locked to the popover contents',
    control: { type: 'boolean' },
  },
  autoFocus: {
    table: {
      category: 'Theming and layout',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    description: 'If true, focus will shift to the first interactive element within the popover',
    control: { type: 'boolean' },
  },
  returnFocus: {
    table: {
      category: 'Theming and layout',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: true,
    description:
      'If true, focus will shift back to the original element after popover closes. Set this to false if focusing the original element triggers the popover.',
    control: { type: 'boolean' },
  },
  dismissOnClickOutside: { table: { disable: true } },
  dismissOnEsc: { table: { disable: true } },
  ignoreBoundary: { table: { disable: true }, defaultValue: true },
  popperOptions: { table: { disable: true } },
  renderAll: {
    table: {
      category: 'Theming and layout',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    description: 'Renders all popover content for SEO purposes regardless of popover isOpen state',
    control: { type: 'boolean' },
  },
  isOpen: { table: { disable: true } },
  stateReducer: { table: { disable: true } },
  animateOutTime: { table: { disable: true } },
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

export const statefulTooltipArgs = {
  accessibilityType: {
    table: {
      type: {
        summary: Object.keys(ACCESSIBILITY_TYPE),
      },
    },
    defaultValue: ACCESSIBILITY_TYPE.tooltip,
    options: ACCESSIBILITY_TYPE,
    description: 'Controls how this popover behaves for screen readers and other assistive devices',
    control: { type: 'select', options: ACCESSIBILITY_TYPE },
  },
  focusLock: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: 'false',
    description: 'If true, focus will be locked to the popover contents.',
    control: { type: 'boolean' },
  },
  autoFocus: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: 'false',
    description: 'If true, focus will shift to the first interactive element within the popover.',
    control: { type: 'boolean' },
  },
  returnFocus: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: 'false',
    description:
      'If true, focus will shift back to the original element after popover closes. Set this to false if focusing the original element triggers the popover.',
    control: { type: 'boolean' },
  },
  onMouseEnterDelay: {
    table: {
      type: {
        summary: 'number',
      },
    },
    description: 'Number of milliseconds to wait before showing the popover after mouse enters the trigger element.',
    control: { type: 'number' },
  },
  onMouseLeaveDelay: {
    table: {
      type: {
        summary: 'number',
      },
    },
    description: 'Number of milliseconds to wait before hiding the popover after mouse leaves the trigger element.',
    control: { type: 'number' },
  },
  placement: {
    table: {
      type: {
        summary: Object.keys(TETHER_PLACEMENT),
      },
    },
    defaultValue: TETHER_PLACEMENT.auto,
    options: TETHER_PLACEMENT,
    description: 'Controls how this popover behaves for screen readers and other assistive devices',
    control: { type: 'select', options: TETHER_PLACEMENT },
  },
  showArrow: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: 'false',
    description: 'If true, an arrow will be shown pointing from the popover to the trigger element.',
    control: { type: 'boolean' },
  },
  triggerType: {
    table: {
      type: {
        summary: Object.keys(TRIGGER_TYPE),
      },
    },
    defaultValue: TRIGGER_TYPE.hover,
    options: TRIGGER_TYPE,
    description: 'Controls how to position the popover relative to the target.',
    control: { type: 'select', options: TRIGGER_TYPE },
  },
  mountNode: {
    table: {
      type: {
        summary: 'React.ReactNode',
      },
    },
    description: 'Defines where to mount the popover. It accepts an HTMLElement.',
    control: { type: 'object' },
  },
  animateOutTime: {
    table: {
      type: {
        summary: 'number',
      },
    },
    description: 'Number of milliseconds used to fade out the popover.',
    control: { type: 'number' },
  },
  popperOptions: {
    table: {
      type: {
        summary: 'Popper options',
      },
    },
    description: 'Popper options override https://popper.js.org/popper-documentation.html#Popper.Defaults.',
    control: { type: 'object' },
  },
  renderAll: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: 'false',
    description: 'Renders all popover content for SEO purposes regardless of popover isOpen state.',
    control: { type: 'boolean' },
  },
  children: {
    table: {
      type: {
        summary: 'React.ReactNode',
      },
    },
    description: 'The content that will trigger the popover.',
    control: { type: 'object' },
  },
  content: {
    table: {
      type: {
        summary: 'React.ReactNode',
      },
    },
    description: 'The content of the popover.',
    control: { type: 'object' },
  },
  dismissOnClickOutside: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    control: { type: 'boolean' },
  },
  dismissOnEsc: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    control: { type: 'boolean' },
  },
  onOpen: {
    table: {
      category: 'Events',
      type: {
        summary: '() => void',
      },
    },
    description: 'Calls an onOpen event',
  },
  onClose: {
    table: {
      category: 'Events',
      type: {
        summary: '() => void',
      },
    },
    description: 'Calls an onClose event',
  },
};

export const statelessTooltipArgs = {
  accessibilityType: {
    table: {
      type: {
        summary: Object.keys(ACCESSIBILITY_TYPE),
      },
    },
    defaultValue: ACCESSIBILITY_TYPE.tooltip,
    options: ACCESSIBILITY_TYPE,
    description: 'Controls how this popover behaves for screen readers and other assistive devices',
    control: { type: 'select', options: ACCESSIBILITY_TYPE },
  },
  animateOutTime: {
    table: {
      type: {
        summary: 'number',
      },
    },
    description: 'How long should be fade out animation in ms, default 0ms',
    control: { type: 'number' },
  },
  focusLock: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    description: 'If true, focus will be locked to the popover contents.',
    control: { type: 'boolean' },
  },
  autoFocus: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    description: 'If true, focus will shift to the first interactive element within the popover.',
    control: { type: 'boolean' },
  },
  id: {
    table: {
      type: {
        summary: 'string',
      },
    },
    control: { type: 'text' },
  },
  ignoreBoundary: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    description: 'If true, popover element will not avoid element boundaries.',
    control: { type: 'boolean' },
  },
  mountNode: {
    table: {
      type: {
        summary: 'React.ReactNode',
      },
    },
    description: 'Defines where to mount the popover. It accepts an HTMLElement.',
    control: { type: 'object' },
  },
  onBlur: {
    table: {
      type: {
        summary: '(e: React.FocusEvent) => unknown',
      },
    },
    description: 'Handler for blur events on trigger element.',
    control: { type: 'text' },
  },
  onClick: {
    table: {
      type: {
        summary: '(e: React.SyntheticEvent) => unknown',
      },
    },
    description: 'Handler for click events on trigger element.',
    control: { type: 'text' },
  },
  onFocus: {
    table: {
      type: {
        summary: '(e: React.FocusEvent) => unknown',
      },
    },
    description: "Handler for 'Esc' keypress events.",
    control: { type: 'text' },
  },
  focusOptions: {
    table: {
      type: {
        summary: 'FocusOptions',
      },
    },
    description: 'Pass FocusOptions for focusing (used as `HtmlElement.focus(focusOptions)`)',
    control: { type: 'object' },
  },
  onMouseEnter: {
    table: {
      type: {
        summary: '(e: React.MouseEvent) => unknown',
      },
    },
    description: 'Handler for mouseenter events on trigger element.',
    control: { type: 'text' },
  },
  onMouseEnterDelay: {
    table: {
      type: {
        summary: 'number',
      },
    },
    description:
      'Number of milliseconds to wait before showing the popover after mouse enters the trigger element (for triggerType `hover`).',
    control: { type: 'number' },
  },
  onMouseLeave: {
    table: {
      type: {
        summary: '(e: React.MouseEvent) => unknown',
      },
    },
    description: 'Handler for mouseleave events on trigger element.',
    control: { type: 'text' },
  },
  onMouseLeaveDelay: {
    table: {
      type: {
        summary: 'number',
      },
    },
    description:
      'Number of milliseconds to wait before showing the popover after mouse leaves the trigger element (for triggerType `hover`).',
    control: { type: 'number' },
  },
  overrides: {
    table: {
      type: {
        summary: 'PopoverOverrides',
      },
    },
    control: { type: 'object' },
  },
  placement: {
    table: {
      type: {
        summary: 'TetherPlacement',
      },
    },
    description: 'How to position the popover relative to the target.',
    control: { type: 'object' },
  },
  popperOptions: {
    table: {
      type: {
        summary: 'any',
      },
    },
    description:
      'Popper options override: https://github.com/popperjs/popper.js/blob/v1.x/docs/_includes/popper-documentation.md',
    control: { type: 'object' },
  },
  renderAll: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    description: 'Renders all popover content for SEO purposes regardless of popover isOpen state',
    control: { type: 'boolean' },
  },
  returnFocus: {
    table: {
      type: {
        summary: 'boolean | FocusOptions | ((returnTo: Element) => boolean | FocusOptions)',
      },
    },
    description:
      'If true, focus will shift back to the original element that triggered the popover. Be careful with elements that open the popover on focus (e.g. input) this will cause the popover to reopen on close!',
    control: { type: 'object' },
  },
  showArrow: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    description: 'Whether or not to show the arrow pointing from the popover to the trigger.',
    control: { type: 'boolean' },
  },
  triggerType: {
    table: {
      type: {
        summary: 'TriggerType',
      },
    },
    description: 'Whether to toggle the popover when trigger is clicked or hovered.',
    control: { type: 'object' },
  },
  popoverMargin: {
    table: {
      type: {
        summary: 'number',
      },
    },
    description: 'Margin of the popover',
    control: { type: 'number' },
  },
  children: {
    table: {
      type: {
        summary: 'React.ReactNode',
      },
    },
    description: 'The content that will trigger the popover.',
    control: { type: 'object' },
  },
  content: {
    table: {
      type: {
        summary: 'React.ReactNode',
      },
    },
    description: 'The content of the popover.',
    control: { type: 'object' },
  },
  isOpen: {
    table: {
      type: {
        summary: 'boolean',
      },
    },
    description: 'Whether or not to show the popover.',
    control: { type: 'boolean' },
  },
  onClickOutside: {
    table: {
      type: {
        summary: '(event: MouseEvent) => unknown',
      },
    },
    description: 'Handler for clicks outside the anchor/popover elements.',
    control: { type: 'text' },
  },
  onEsc: {
    table: {
      type: {
        summary: '() => unknown',
      },
    },
    description: 'Handler for click events on trigger element.',
    control: { type: 'text' },
  },
};
