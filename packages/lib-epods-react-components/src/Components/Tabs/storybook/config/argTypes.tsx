import { Meta } from '@storybook/react';
import { TabsProps } from '../..';

const categories = {
  THEME_AND_LAYOUT: 'Theme and layout',
  CONTROL: 'Control',
  EVENTS: 'Events',
};

export const argTypes: Meta<TabsProps>['argTypes'] = {
  disabled: {
    description: 'Renders component in disabled state',
    table: { category: categories.THEME_AND_LAYOUT },
    control: { type: 'boolean' },
  },
  reverse: {
    description: 'Toggles the position of the tabs and content',
    table: { category: categories.THEME_AND_LAYOUT },
    control: { type: 'boolean' },
  },
  headerColor: {
    description: 'Sets a background for the tabs',
    table: { category: categories.THEME_AND_LAYOUT },
    control: { type: 'boolean' },
  },
  tabsAlignment: {
    description: 'Determines how Tabs should be aligned',
    table: { category: categories.THEME_AND_LAYOUT },
    options: ['left', 'center'],
    defaultValue: 'center',
    control: { type: 'select' },
  },
  fill: {
    description: 'If true, the tabs will use the available width',
    table: { category: categories.THEME_AND_LAYOUT },
    options: ['fixed', 'intrinsic'],
    control: {
      type: 'radio',
    },
    defaultValue: 'intrinsic',
  },
  orientation: {
    description: 'The orientation of the tab component',
    table: { category: categories.THEME_AND_LAYOUT },
    options: ['horizontal', 'vertical'],
    control: {
      type: 'radio',
    },
    defaultValue: 'horizontal',
  },
  arrows: {
    description: 'Shows arrows to move through the tabs',
    table: { disable: false, category: categories.THEME_AND_LAYOUT },
    control: { type: 'boolean' },
  },
  fitTabs: {
    description: 'TBD',
    table: { category: categories.THEME_AND_LAYOUT },
    control: { type: 'boolean' },
  },
  noUnderline: {
    description: 'Hides underline decorator',
    table: { category: categories.THEME_AND_LAYOUT },
    control: { type: 'boolean' },
  },
  size: {
    description: 'Defines the size of the component based on a list of presets',
    table: {
      category: categories.THEME_AND_LAYOUT,
      type: {
        summary: "'mini', 'compact', 'large', 'default'",
      },
    },
    options: ['mini', 'compact', 'large', 'default'],
    control: { type: 'select' },
    defaultValue: 'default',
  },
  children: {
    description: 'List of Tab component',
    table: { disable: true },
  },
  items: {
    description: 'List of Tab components definded via JSON',
    table: { disable: true },
  },
  activeKey: {
    description: 'Sets the selected tab',
    table: { category: categories.CONTROL },
    control: { type: 'text' },
  },
  initTab: {
    description: 'Sets the default selected tab',
    table: { category: categories.CONTROL },
    control: { type: 'number' },
  },
  activateOnFocus: {
    description: 'Activate tabs when they receive focus',
    table: { category: categories.CONTROL },
    control: { type: 'boolean' },
  },
  onChange: {
    description: 'Calls an onChange event',
    table: { category: categories.EVENTS },
  },
  renderAll: {
    description: 'Renders all tab content for SEO purposes regardless of tab active state',
    table: { disable: true },
  },
  // -----------------------------------
  id: { table: { disable: true } },
  className: { table: { disable: true } },
  'root-ref': { table: { disable: true } },
  'root-role': { table: { disable: true } },
  'root-tabindex': { table: { disable: true } },
  'root-props': { table: { disable: true } },
};
