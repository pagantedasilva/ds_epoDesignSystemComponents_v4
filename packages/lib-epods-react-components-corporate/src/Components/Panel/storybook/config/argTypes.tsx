export const argTypes = {
  headerIcon: {
    description: 'Icon on the header',
    table: {
      category: 'Content',
      type: {
        summary: 'string',
      },
    },
    defaultValue: 'devices_other',
    control: {
      type: 'text',
    },
  },
  hideSectionBorder: {
    description: 'Determines to render section border or not',
    table: {
      category: 'Content',
      type: {
        summary: 'boolean',
      },
    },
    defaultValue: false,
    control: {
      type: 'boolean',
    },
  },
  title: {
    description: 'Title on the header',
    table: {
      category: 'Content',
      type: {
        summary: 'ReactNode',
      },
    },
    defaultValue: 'Panel header ',
    control: {
      type: 'text',
    },
  },
  size: {
    description: 'Defines the size of the component',
    defaultValue: 'default',
    name: 'size',
    table: {
      category: 'Theme',
      disable: false,
      type: {
        summary: 'default | compact',
      },
      defaultValue: {
        summary: 'default',
        //detail: 'Something'
      },
    },
    control: {
      type: 'select',
      options: ['compact', 'default'],
    },
  },
  children: {
    description: 'Content on the panel',
    table: {
      category: 'Content',
      type: {
        summary: 'ReactNode',
      },
    },
  },
  //action: { table: {  category: 'Theme' } },
  //onAction: { table: {  category: 'Theme' } },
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
  // -----------------------------------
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
