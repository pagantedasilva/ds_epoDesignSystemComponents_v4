import React from 'react';

import { Breadcrumbs } from '..';
import { BreadcrumbsProps } from '../types';

import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Breadcrumbs',
  component: Breadcrumbs,
  argTypes: argTypes,
};

export const Playground = ({  displayHomeIcon, items, ...args }) => {

  const newItems = displayHomeIcon ? [{ home: true, href: 'javascript:void(0)' }, ...items.slice(1)] : items;
  
  return (
      <Breadcrumbs {...args} items={newItems}></Breadcrumbs>
  );
};
