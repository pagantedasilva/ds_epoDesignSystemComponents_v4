/* eslint-disable no-script-url */
import React from 'react';

import { Breadcrumbs } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { IItems } from '..';
import { Breadcrumbs as _Breadcrumbs } from '..';

export default {
  title: 'Navigation/Breadcrumbs/Behaviours/Collapsable',
  component: Breadcrumbs,
  argTypes: {
    collapse: { table: { category: 'Options' }, defaultValue: true },
    uncollapsedItems: { table: { category: 'Options' }, defaultValue: 2 },
    items: { table: { category: 'Content' } },
    children: { table: { category: 'Content' } },
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    displayHomeIcon: {
      control: { type: 'boolean' },
      table: { category: 'Non-properties' },
    },
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    actions: {
      //argTypesRegex: '^on.*',
      //handles: ['mouseover', 'click .btn'],
    },
    docs: {
      source: {
        // type: 'code' // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};


export const Collapsable = () => {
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
      <Breadcrumbs items={values} collapse={true} />
    </div>
  );
};
