export const argTypes = {
  theme: {
    description: 'Defines the variant of the component',
    table: { category: 'Theme and layout' },
    control: {
      type: 'select',
      options: ['light', 'dark', 'info', 'warning', 'error', 'success'],
    },
  },
  children: {
    description: 'Content of the badge',
    table: {
      category: 'Content',
    },
    control: { type: 'text' },
    defaultValue: ''
  },
  size: {
    table: { disable: true },
    defaultValue: 'default',
  },
  isNotification: {
    table: { disable: true },
  },
  disabled: {
    table: { disable: true },
  },
  backgroundColor: {
    table: { disable: true },
  },
  disabledBackgroundColor: {
    table: { disable: true },
  },
  textColor: {
    table: { disable: true },
  },
  disabledTextColor: {
    table: { disable: true },
  },
  borderColor: {
    table: { disable: true },
  },
  disabledBorderColor: {
    table: { disable: true },
  },
  borderWidth: {
    table: { disable: true },
  },
  borderRadius: {
    table: { disable: true },
  },
  borderStyle: {
    table: { disable: true },
  },
  fontSize: {
    table: { disable: true },
  },
  fontWeight: {
    table: { disable: true },
  },
  ariaLabel: { table: { disable: true } },
  id: { table: { disable: true } },
  ref: { table: { disable: true } },
  className: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
  story: { table: { disable: true }, hide: true },
};
