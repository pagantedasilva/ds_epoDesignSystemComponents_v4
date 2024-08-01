import React from 'react';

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
      type: { summary: 'text' },
      defaultValue: { summary: '' },
    },
    control: { type: 'text' },
    defaultValue: 'Panel header',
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
  hideBorder: {
    description: 'Hides the border of the panel',
    table: {
      category: 'Theme',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  hideBorderTop: {
    description: 'Hides the top border of the panel',
    table: {
      category: 'Theme',
      type: { summary: 'boolean' },
      defaultValue: { summary: false },
    },
    defaultValue: false,
    control: { type: 'boolean' },
  },
  hideBorderBottom: {
    description: 'Hides the bottom border of the panel',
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
  rounded: {
    description: 'Defines the variant of the component',
    defaultValue: 'rounded',
    name: (
      <>
        <h5 className="m-0 mb-xs">rounded</h5>
        <div>
          <span className="table-tag tag-danger">v2.0</span>
          <span className="table-tag tag-success">v3.0</span>
        </div>
      </>
    ),
    table: {
      category: 'Theme',
      type: { summary: 'TRounded' },
      defaultValue: { summary: 'rounded' },
    },
    control: {
      type: 'select',
      options: [
        'rounded',
        'rounded-sm',
        'rounded-lg',
        'rounded-0',
        'rounded-last',
        'rounded-sm-last',
        'rounded-lg-last',
        'rounded-first',
        'rounded-sm-first',
        'rounded-lg-first',
      ],
    },
  },
  theme: {
    description: 'Defines the variant of the component',
    defaultValue: 'default',
    name: (
      <>
        <h5 className="m-0 mb-xs">theme</h5>
        <div>
          <span className="table-tag tag-danger">v2.0</span>
          <span className="table-tag tag-success">v3.0</span>
        </div>
      </>
    ),
    table: {
      category: 'Theme',
      type: { summary: 'TRounded' },
      defaultValue: { summary: 'default' },
    },
    control: {
      type: 'select',
      options: ['default', 'neutral', 'positive', 'negative', 'info', 'warning', 'phantom'],
    },
  },
  size: {
    description: 'Defines the size of the component',
    defaultValue: 'default',
    name: (
      <>
        <h5 className="m-0 mb-xs">size</h5>
        <div>
          <span className="table-tag tag-danger">v2.0</span>
          <span className="table-tag tag-success">v3.0</span>
        </div>
      </>
    ),
    table: {
      category: 'Theme',
      type: { summary: 'Size' },
      defaultValue: { summary: 'default' },
    },
    control: {
      type: 'select',
      options: ['mini', 'compact', 'default', 'large'],
    },
  },
  headerBackground: {
    description: 'Defines the variant of the component',
    defaultValue: 'transparent',
    name: (
      <>
        <h5 className="m-0 mb-xs">headerBackground</h5>
        <div>
          <span className="table-tag tag-danger">v2.0</span>
          <span className="table-tag tag-success">v3.0</span>
        </div>
      </>
    ),
    table: {
      category: 'Theme',
      type: { summary: 'string' },
      defaultValue: { summary: 'transparent' },
    },
    control: { type: 'color' },
  },
  contentBackground: {
    description: 'Defines the variant of the component',
    defaultValue: 'transparent',
    name: (
      <>
        <h5 className="m-0 mb-xs">contentBackground</h5>
        <div>
          <span className="table-tag tag-danger">v2.0</span>
          <span className="table-tag tag-success">v3.0</span>
        </div>
      </>
    ),
    table: {
      category: 'Theme',
      type: { summary: 'string' },
      defaultValue: { summary: 'transparent' },
    },
    control: { type: 'color' },
  },
  chevronPlacement: {
    description: 'Defines the variant of the component',
    defaultValue: 'left',
    name: (
      <>
        <h5 className="m-0 mb-xs">chevronPlacement</h5>
        <div>
          <span className="table-tag tag-danger">v2.0</span>
          <span className="table-tag tag-success">v3.0</span>
        </div>
      </>
    ),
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
