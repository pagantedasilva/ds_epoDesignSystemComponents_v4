import React from 'react';
import { DropdownButton } from '..';
import { DropdownButtonProps } from '../types';
import { argTypes } from './config/argTypes';
import { Button } from '../../Button';

export default {
  title: 'Basics/DropdownButton',
  component: DropdownButton,
  argTypes: argTypes,
};

export const _Playground = ({ size = 'regular' }: DropdownButtonProps) => {
  return (
    <div style={{ height: '200px' }}>
      <DropdownButton
        buttonComponent={
          <Button iconBefore="mode_edit" iconAfter="keyboard_arrow_down" size="small" className="pl-xs pr-xs" />
        }
        items={[
          {
            label: 'item one',
          },
          {
            label: 'item two',
          },
        ]}
        onClick={({ item }) => {
          console.log('Item selected: ', item);
        }}
        size={size}
      />
    </div>
  );
};
