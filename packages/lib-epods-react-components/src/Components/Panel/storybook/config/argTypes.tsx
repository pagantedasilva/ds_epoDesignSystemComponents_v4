const VARIANT_DESCRIPTION = 'Defines the variant of the component';

export const argTypes = {
  headerEllipsis: {
    description: 'Cuts the header text and adds "..." at the end',
    table: {
      category: 'Theme',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    control: { type: 'boolean' },
    defaultValue: false,
  },
  title: {
    description: 'Title on the header',
    table: {
      category: 'Content',
      type: { summary: 'React.Node' },
      defaultValue: { summary: null },
    },
    control: { type: 'text' },
    defaultValue: 'Panel title',
  },
  headerActions: {
    description: 'Content rendered beside the expand/collapse toggle in the header',
    table: {
      category: 'Content',
      type: { summary: 'ReactNode' },
      defaultValue: { summary: null },
    },
    control: { type: 'text' },
  },
  hideSeparator: {
    description: 'Hides the horizontal separator of the header',
    table: {
      category: 'Theme',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  hideShadow: {
    description: 'Hides the shadow of the panel',
    table: {
      category: 'Theme',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  headerBackground: {
    description: VARIANT_DESCRIPTION,
    defaultValue: '#ffffff',
    table: {
      category: 'Theme',
      type: { summary: 'string' },
      defaultValue: { summary: '#ffffff' },
    },
    control: { type: 'color' },
  },
  contentBackground: {
    description: VARIANT_DESCRIPTION,
    defaultValue: '#ffffff',
    table: {
      category: 'Theme',
      type: { summary: 'string' },
      defaultValue: { summary: '#ffffff' },
    },
    control: { type: 'color' },
  },
  chevronPlacement: {
    description: VARIANT_DESCRIPTION,
    defaultValue: 'left',
    table: {
      category: 'Theme',
      type: { summary: 'TChevronPlacement' },
      defaultValue: { summary: 'left' },
    },
    control: {
      type: 'select',
      options: ['left', 'right'],
    },
  },
  hideBorder: {
    description: '`deprecated` Hides the border of the panel.',
    table: {
      category: 'Customization',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  hideBorderTop: {
    description: '`deprecated` Hides the top border of the panel.',
    table: {
      category: 'Customization',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  hideBorderBottom: {
    description: '`deprecated` Hides the bottom border of the panel.',
    table: {
      category: 'Customization',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  hasTreeViewLine: {
    description: 'Show vertical divider line before Panel content',
    table: {
      category: 'Theme',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  rounded: {
    description:
      'Defines the corner radius of the component. Recommended: `rounded`, `rounded-0`, `rounded-first`, `rounded-last`. Options `rounded-sm`, `rounded-lg`, `rounded-sm-first`, `rounded-lg-first`, `rounded-sm-last`, `rounded-lg-last` are `deprecated`.',
    defaultValue: 'rounded',
    table: {
      category: 'Theme',
      type: { summary: 'string' },
      defaultValue: { summary: 'rounded' },
    },
    control: {
      type: 'select',
      options: [
        'rounded',
        'rounded-0',
        'rounded-first',
        'rounded-last',
        'rounded-sm',
        'rounded-lg',
        'rounded-sm-first',
        'rounded-lg-first',
        'rounded-sm-last',
        'rounded-lg-last',
      ],
      labels: {
        'rounded-sm': 'rounded-sm (deprecated)',
        'rounded-lg': 'rounded-lg (deprecated)',
        'rounded-sm-first': 'rounded-sm-first (deprecated)',
        'rounded-lg-first': 'rounded-lg-first (deprecated)',
        'rounded-sm-last': 'rounded-sm-last (deprecated)',
        'rounded-lg-last': 'rounded-lg-last (deprecated)',
      },
    },
  },
  theme: {
    description:
      'Defines the theme variant of the component. Recommended: `default`, `phantom`. Options `neutral`, `positive`, `negative`, `info`, `warning` are `deprecated`.',
    defaultValue: 'default',
    table: {
      category: 'Theme',
      type: { summary: 'string' },
      defaultValue: { summary: 'default' },
    },
    control: {
      type: 'select',
      options: ['default', 'phantom', 'neutral', 'positive', 'negative', 'info', 'warning'],
      labels: {
        neutral: 'neutral (deprecated)',
        positive: 'positive (deprecated)',
        negative: 'negative (deprecated)',
        info: 'info (deprecated)',
        warning: 'warning (deprecated)',
      },
    },
  },
  size: {
    description:
      'Defines the size of the component. Recommended: `mini`, `compact`, `default`. Option `large` is `deprecated`.',
    defaultValue: 'default',
    table: {
      category: 'Theme',
      type: { summary: 'Size' },
      defaultValue: { summary: 'default' },
    },
    control: {
      type: 'select',
      options: ['mini', 'compact', 'default', 'large'],
      labels: {
        large: 'large (deprecated)',
      },
    },
  },
  children: {
    description: 'Content on the panel',
    table: {
      category: 'Content',
      type: { summary: 'ReactNode' },
      disable: true,
    },
    control: {
      type: 'text',
    },
  },
  onChange: { table: { disable: true } },
  onClick: { table: { disable: true } },
  onKeyDown: { table: { disable: true } },
  disabled: { table: { disable: true } },
  expanded: { table: { disable: true } },
  accordionList: { table: { disable: true } },
  renderPanelContent: { table: { disable: true } },
  renderAll: { table: { disable: true } },
  'header-props': { table: { disable: true } },
  text: { table: { disable: true } },
  link: { table: { disable: true } },
  externalLink: { table: { disable: true } },
  layout: { table: { disable: true } },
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
  story: { table: { disable: true }, hide: true },
};
