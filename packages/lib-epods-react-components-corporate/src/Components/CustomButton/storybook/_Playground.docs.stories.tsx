import React from 'react';
import { argTypes } from './config/argTypes';
import { CustomButton } from '..';
import { CustomButtonProps } from '../types';
import { Avatar } from '../../Avatar';

export default {
  title: 'Basics/CustomButton',
  component: CustomButton,
  argTypes: argTypes,
};

export const Playground = ({ avatarName, items, ...args }: CustomButtonProps) => {

  return (
      <CustomButton
        onItemSelect={(item: any) => (console.log('selected item', item))}
        items={items}
      >
        <Avatar name={avatarName} />
        <span className="ml-m">{avatarName}</span>
      </CustomButton>
  );
};
