/* eslint-disable no-script-url */
import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import React from 'react';
import { Breadcrumbs } from '../..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { IItems } from '../types';

export default {
  title: 'Navigation/Breadcrumbs/Variants/Breadcrumbs Responsive',
  component: Breadcrumbs,
  argTypes: {
    collapse: { table: { category: 'Options' }, defaultValue: true },
    uncollapsedItems: { table: { category: 'Options' }, defaultValue: 2 },
    items: { table: { category: 'Content' } },
    children: { table: { category: 'Content' } },
    ref: { table: { disable: true } },
    displayHomeIcon: {
      control: { type: 'boolean' },
      table: { category: 'Non-properties' },
    },
    ...getStorybookBaseTableConfig,
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
  },
  parameters: {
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

export const BreadcrumbsResponsive = () => {
  const values: IItems[] = [
    { home: true, href: 'javascript:void(0)' },
    { label: 'Link 1', href: 'javascript:void(0)' },
    { label: 'Link 2', href: 'javascript:void(0)' },
    { label: 'Link 3', href: 'javascript:void(0)' },
    { label: 'Link 4', href: 'javascript:void(0)' },
    { label: 'Link 5', href: 'javascript:void(0)' },
    { label: 'Link 6', href: 'javascript:void(0)' },
    { label: 'Link 7', href: 'javascript:void(0)' },
    { label: 'Link 8', href: 'javascript:void(0)' },
  ];

  return (
    <div className="p-s">
      <Breadcrumbs items={values} collapsePopover={true} collapse={true} />
    </div>
  );
};
