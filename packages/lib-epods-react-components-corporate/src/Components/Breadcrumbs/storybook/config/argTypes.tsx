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
      {
        href: 'javascript:void(0)',
        label: 'Home',
        home: true,
      },
      {
        href: 'javascript:void(0)',
        label: 'Services',
      },
      {
        href: 'javascript:void(0)',
        label: 'Technologies',
      },
      {
        href: 'javascript:void(0)',
        label: 'Prices',
      },
      {
        href: 'javascript:void(0)',
        label: 'This is a very long text that should be truncated because it is longer than 150px',
      },
      {
        href: 'javascript:void(0)',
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
