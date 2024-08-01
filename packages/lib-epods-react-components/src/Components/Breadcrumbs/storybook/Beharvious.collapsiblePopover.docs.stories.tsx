/* eslint-disable no-script-url */
import React from 'react';
import { Breadcrumbs } from '..';
import { IItems } from '../types';

export default {
  title: 'Navigation/Breadcrumbs/Behaviours/Collapsible With Popover',
  argTypes: {},
};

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

export const CollapsibleWithPopover = () => {
  return (
    <div className="p-s">
      <Breadcrumbs items={values} collapse={true} collapsePopover={true} />
    </div>
  );
};
