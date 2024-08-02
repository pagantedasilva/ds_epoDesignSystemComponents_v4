import React from 'react';

import { Breadcrumbs, BreadcrumbsProps } from '..';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
  title: 'Drupal/Navigation/Breadcrumbs',
  component: Breadcrumbs,
  argTypes: {
    collapse: { table: { category: 'Options' }, defaultValue: true },
    uncollapsedItems: { table: { category: 'Options' }, defaultValue: 2 },
    collapsePopover: { table: { category: 'Options' }, control: { type: 'boolean' }, defaultValue: false },
    items: { table: { category: 'Content', disable: true } },
    children: { table: { category: 'Content', disable: true } },
    displayHomeIcon: {
      control: { type: 'boolean' },
      table: { category: 'Non-properties' },
    },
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
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};
export const PlaygroundLite = ({
  items = [
    { label: 'Home', href: 'javascript:void(0)' },
    { label: 'Services', href: 'javascript:void(0)' },
    { label: 'Technologies', href: 'javascript:void(0)' },
    { label: 'Prices', href: 'javascript:void(0)' },
    { label: 'Offers', href: 'javascript:void(0)' },
    { label: 'Current' },
  ],
  displayHomeIcon,
  ...args
}: BreadcrumbsProps) => {
  const newItems = displayHomeIcon ? [{ home: true, href: 'javascript:void(0)' }, ...items.slice(1)] : items;

  return (
    <div className="p-m">
      <Breadcrumbs {...args} items={newItems}></Breadcrumbs>
    </div>
  );
};
