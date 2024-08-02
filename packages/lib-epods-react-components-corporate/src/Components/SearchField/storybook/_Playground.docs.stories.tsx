import React from 'react';
import { argTypes } from './config/argTypes';
import { SearchField } from '..';
import { SearchFieldProps } from '../types';

export default {
  title: 'Forms/SearchField',
  component: SearchField,
  argTypes: argTypes,
};

export const Playground = ({ ...args }: SearchFieldProps) => {
  return (
    <div style={{ width: '250px' }}>
      <SearchField {...args}></SearchField>
    </div>
  );
};
