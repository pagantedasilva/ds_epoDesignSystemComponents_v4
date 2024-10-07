export const argTypes = {
  collapse: {
    table: { category: 'Options' },
    defaultValue: true,
    control: { type: 'boolean' },
  },
  collapsePopover: {
    table: { category: 'Options' },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  uncollapsedItems: {
    table: { category: 'Options' },
    defaultValue: 2,
    control: { type: 'number' },
  },
  truncate: {
    table: { category: 'Options', disable: true },
    defaultValue: false,
  },
  items: {
    table: {
      category: 'Content',
      type: {
        summary: `{
                    home?: boolean;
                    icon?: string;
                    label?: string;
                    ellipsis?: boolean;
                    href?: string;
                    navLink?: any;
                }[]`,
      },
    },
    defaultValue: [
      { home: true, href: '#parent' },
      { label: 'Link 1', href: '#parent' },
      { label: 'Link 2', href: '#parent' },
      { icon: 'search', label: 'Link 3', href: '#parent' },
      { label: 'Link 4', href: '#parent' },
      { label: 'Link 5', href: '#parent' },
      { label: 'Link 6', href: '#parent' },
    ],
    control: { type: 'object' },
  },
  children: {
    table: { category: 'Content', disable: true },
  },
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
};
