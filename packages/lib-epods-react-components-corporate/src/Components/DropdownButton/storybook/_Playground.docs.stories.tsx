import React from 'react';
import { DropdownButton } from '..';
import { DropdownButtonProps } from '../types';
import { argTypes } from './config/argTypes';

import { Tooltip } from '../../Tooltip';


export default {
  title: 'Basics/DropdownButton',
  component: DropdownButton,
  argTypes: argTypes,
};

export const Playground = ({ ...args }: DropdownButtonProps) => {

  const iconItems = [
    { id: 'icons_1', label: 'Item one', icon: 'create' },
    { id: 'icons_2', label: 'Item two', icon: 'search' },
    { id: 'icons_3', label: 'Item three', icon: 'home' },
    { id: 'icons_4', label: 'Item four', icon: 'create' },
  ];

  return (
    <div style={{ height: '200px' }}>

      <Tooltip
        triggerType="hover"
        mouseTooltipLifetime={5000}
        mouseTooltipDelay={0}
        placement="right"
        content={
            <>Select an option</>
        }
      >
        <span>
          <DropdownButton 
           items={iconItems}
          />
        </span>
      </Tooltip>
    </div >
  );
};

