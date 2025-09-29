export const argTypes = {
  header: {
    description: 'Header of the dialog',
    table: {
      category: 'Content',
      type: { summary: 'ReactNode' },
      defaultValue: { summary: 'null' },
    },
  },
  icon: {
    description: 'Icon of the header of the dialog',
    table: {
      category: 'Content',
      type: { summary: 'string' },
      defaultValue: { summary: 'language' },
    },
    defaultValue: 'language',
    control: { type: 'text' },
  },
  displayHeaderIcon: {
    description: 'Disable or enable showing icon in Modal Header',
    table: {
      category: 'Dialog title',
      type: { summary: 'boolean' },
      defaultValue: { summary: true },
    },
    defaultValue: true,
    control: { type: 'boolean' },
  },
  closeable: {
    description: 'If true, adds a close dialog icon button',
    table: {
      category: 'Content',
      type: { summary: 'boolean' },
      defaultValue: { summary: true },
    },
    defaultValue: true,
    control: { type: 'boolean' },
  },
  disableClearTooltip: {
    description: 'Clear tooltip is not displayed',
    table: {
      category: 'Content',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  size: {
    description: 'Defines the size of the component based on a list of presets',
    table: {
      category: 'Content',
      type: { summary: `'small' | 'large'` },
      defaultValue: { summary: 'large' },
    },
    control: { type: 'select', options: ['small', 'large'] },
    defaultValue: 'large',
  },
  layout: {
    description: 'Defines the layout of the component',
    table: {
      category: 'Content',
      type: { summary: `'default' | 'full' | 'auto'` },
      defaultValue: { summary: 'default' },
    },
    control: { type: 'select', options: ['default', 'full', 'auto'] },
    defaultValue: 'default',
  },
  footer: {
    description: 'Footer of the dialog',
    table: {
      category: 'Content',
      type: { summary: 'ReactNode' },
      defaultValue: { summary: 'undefined' },
      disable: true,
    },
  },
  isOpen: {
    description: 'Sets the status of the drawer',
    table: {
      category: 'Control',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
      disable: true,
    },
  },
  mountNode: {
    description: 'Sets an element in which to mount the dialog',
    table: {
      category: 'Control',
      type: { summary: 'HTMLElement | null' },
      disable: true,
    },
  },
  animate: {
    description: 'Sets whether the Modal should be displayed by easing in and out',
    table: {
      category: 'Control',
      type: { summary: 'boolean' },
      defaultValue: { summary: true },
      disable: true,
    },
  },
  focusLock: {
    description: 'If true, the focus will be locked to the modal contents',
    table: {
      category: 'Control',
      type: { summary: 'boolean' },
      defaultValue: { summary: true },
    },
    defaultValue: true,
    control: { type: 'boolean' },
  },
  onClose: {
    description: 'Calls an onClose event',
    table: {
      category: 'Events',
      type: { summary: '() => void' },
      disable: true,
    },
  },
  role: {
    description: 'Sets the modal role attribute',
    table: {
      category: 'Control',
      type: { summary: 'string' },
      disable: true,
    },
  },
  unstable_ModalBackdropScroll: { table: { disable: true } },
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
  story: { table: { disable: true }, hide: true },
  children: { table: { disable: true }, hide: true },
};
