import React from 'react';
import { Breadcrumbs } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Breadcrumbs',
  component: Breadcrumbs,
  argTypes: argTypes,
};

export const Playground = ({ items, ...args }) => {
  return <Breadcrumbs {...args} items={items}></Breadcrumbs>;
};
