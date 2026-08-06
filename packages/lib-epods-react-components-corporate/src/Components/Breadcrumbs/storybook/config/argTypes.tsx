const sampleLink = 'javascript:void(0)';

export const argTypes = {
  collapse: {
    table: { category: 'Options' },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  uncollapsedItems: {
    table: { category: 'Options' },
    defaultValue: 2,
    control: { type: 'number' },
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
    defaultValue: undefined,
    control: { type: 'function' },
  },
  items: {
    table: {
      category: 'Content',
      type: {
        summary: `{
                    home?: boolean;
                    icon?: string;
                    label?: string;
                    href?: string;
                    navLink?: any;
                }[]`,
      },
    },
    defaultValue: [
      {
        href: sampleLink,
        label: 'Home',
        home: true,
      },
      {
        href: sampleLink,
        label: 'Services',
      },
      {
        href: sampleLink,
        label: 'Technologies',
      },
      {
        href: sampleLink,
        label: 'Prices',
      },
      {
        href: sampleLink,
        label: 'This is a very long text that should be truncated because it is longer than 150px',
      },
      {
        href: sampleLink,
        label: 'Offers',
      },
      {
        label: 'Current',
      },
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
