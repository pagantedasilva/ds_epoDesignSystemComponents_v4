export const argTypes = {
  collapse: {
    table: { category: 'Options', defaultValue: { summary: true }, type: { summary: 'Boolean' } },
    defaultValue: true,
    control: { type: 'boolean' },
    description: 'The breadcrumbs are collapsed on render',
  },
  collapsePopover: {
    table: { category: 'Options', defaultValue: { summary: false }, type: { summary: 'Boolean' } },
    control: { type: 'boolean' },
    defaultValue: false,
    description: 'Enables collapsed items to be shown as a popover on click',
  },
  uncollapsedItems: {
    table: {
      category: 'Options',
      defaultValue: { summary: 2 },
      type: { summary: 'Number' },
    },
    defaultValue: 2,
    control: { type: 'number' },
    description: 'Count of items shown at the start/end when breadcrumbs are collapsed',
  },
  onNavigate: {
    table: {
      category: 'Control',
      type: {
        summary: '(item: IItems) => void',
      },
    },
    description:
      'Custom navigation handler. <br /> When provided, this function is called instead of the default browser navigation when a breadcrumb is clicked. Receives the item object. Use it to handle custom navigation (e.g., React Router, Next.js router).',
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
      { home: true, href: 'https://example.com' },
      { label: 'Link 1', href: 'https://example.com' },
      { label: 'Link 2', href: 'https://example.com' },
      { icon: 'search', label: 'Link 3', href: 'https://example.com' },
      { label: 'Link 4', href: 'https://example.com' },
      { label: 'Link 5', href: 'https://example.com' },
      { label: 'Link 6', href: 'https://example.com' },
      { label: 'Link 7', href: 'https://example.com' },
      { label: 'Link 8', href: 'https://example.com' },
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
