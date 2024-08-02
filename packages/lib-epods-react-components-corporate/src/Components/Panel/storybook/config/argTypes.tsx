import React from 'react';

export const argTypes = {
  headerEllipsis: {
    description: 'Cuts the header text and adds "..." at the end',
    table: {
      category: 'Theme',
      disable: false,
    },
    type: 'boolean',
    defaultValue: false,
  },
  headerIcon: {
    description: 'Icon on the header',
    table: {
      category: 'Content',
    },
    defaultValue: undefined,
  },
  title: {
    description: 'Title on the header',
    table: {
      category: 'Content',
    },
    defaultValue: 'Panel header ',
  },
  rounded: {
    description: 'Defines the variant of the component',
    defaultValue: 'rounded',
    name: 'rounded',
    table: {
      category: 'Theme',
      disable: false,
      type: {
        // summary: "String",
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'rounded',
        //detail: 'Something'
      },
    },
    type: {
      required: false,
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
    name: 'theme',
    table: {
      category: 'Theme',
      disable: false,
      type: {
        //summary: "String",
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'default',
        //detail: 'Something'
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'select',
      options: ['default', 'light-grey', 'dark-grey'],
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
        // summary: "String",
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'default',
        //detail: 'Something'
      },
    },
    type: {
      required: false,
    },
    control: {
      type: 'select',
      options: ['mini', 'compact', 'default', 'large'],
    },
  },
  chevronPlacement: {
    description: 'Defines the variant of the component',
    defaultValue: undefined,
    name: 'chevronPlacement',
    table: {
      category: 'Theme',
      disable: false,
      type: {
        summary: 'String',
        //detail: 'something really really long',
      },
      defaultValue: {
        summary: 'right',
        //detail: 'Something'
      },
    },
    type: {
      required: false,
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
