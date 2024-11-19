export const argTypes = {
  header: {
    description: 'Header of the dialog',
    table: { category: 'Content' },
    defaultValue: 'Dialog title',
    control: { type: 'text' },
  },
  icon: {
    description: 'Icon of the header of the dialog',
    table: { category: 'Content' },
    defaultValue: 'chat_bubble',
  },
  headerEllipsis: {
    description: 'Cuts the header text and adds "..." at the end',
    table: { category: 'Content' },
  },
  hideHeader: {
    description: '',
    table: { category: 'Content' },
  },
  kind: {
    description: 'Defines the variant of the component',
    table: { category: 'Content' },
  },
  closeable: {
    description: 'If true, adds a close dialog icon button',
    table: { category: 'Content' },
    control: { type: 'boolean' },
  },
  disableClearTooltip: {
    description: 'Clear tooltip is not displayed',
    table: {
      table: { category: 'Content' },
      type: {
        summary: 'Boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  displayHeaderIcon: {
    description: "Set to true to hide header's icon",
    table: {
      table: { category: 'Content' },
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: true,
      },
    },
    defaultValue: true,
    control: { type: 'boolean' },
  },
  size: {
    description: 'Defines the size of the component based on a list of presets',
    table: { category: 'Content' },
    control: { type: 'select', options: ['mini', 'compact', 'default', 'large'] },
    defaultValue: 'default',
  },
  layout: {
    description: 'Defines the size of the component',
    table: { category: 'Content' },
    control: { type: 'select', options: ['default', 'full', 'auto'] },
    defaultValue: 'default',
    options: ['default', 'full', 'auto'],
  },
  footer: {
    description: 'Footer of the dialog',
    table: { category: 'Content' },
    defaultValue: '<Button />',
    control: { type: 'text' },
  },
  isDraggable: {
    description: 'Set to true will allow the dialog to be dragged by the header',
    table: {
      table: { category: 'Control' },
      type: {
        summary: 'boolean',
      },
      defaultValue: {
        summary: false,
      },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  isOpen: {
    description: 'Sets the status of the drawer',
    table: { category: 'Control' },
  },
  mountNode: {
    description: 'Sets an element in which to mount the dialog',
    table: { category: 'Control' },
  },
  animate: {
    description: 'Sets whether the Modal should be displayed by easing in and out',
    table: { category: 'Control' },
  },
  autofocus: {
    description: 'If true, the focus will shift to the first interactive element within the modal',
    table: { category: 'Control' },
    control: {
      type: 'boolean',
    },
  },
  focusLock: {
    description: 'If true, the focus will be locked to the modal contents',
    table: { category: 'Control' },
    control: {
      type: 'boolean',
    },
  },
  onClose: {
    description: 'Calls an onClose event',
    table: { category: 'Events' },
  },
  role: {
    description: 'Sets the modal role attribute',
    table: { category: 'Control' },
  },
  nonModal: {
    description: 'Disables the modal functionality.',
    table: {
      category: 'Control',
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  unstable_ModalBackdropScroll: { table: { disable: true } },
  // -----------------------------------
  id: { table: { disable: true } },
  ref: { table: { disable: true } },
  className: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  name: { table: { disable: true } },
  tabIndex: { table: { disable: true } },
  'input-props': { table: { disable: true } },

  /* children: { table: { disable: true }, hide: true },
    ariaLabel: { table: { disable: true } },
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } }, */
  story: { table: { disable: true }, hide: true },
  children: { table: { disable: true }, hide: true },
};
