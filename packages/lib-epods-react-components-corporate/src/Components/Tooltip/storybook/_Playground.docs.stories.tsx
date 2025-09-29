import React from 'react';
import { Button } from '../../Button/index';
import { Tooltip } from '../index';
import { TooltipProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Tooltip',
  component: Tooltip,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ ...args }: TooltipProps) => {
  return (
    <div
      className="py-m my-0 pl-l d-flex"
      style={{ width: 'fit-content', height: '130px', alignItems: 'center', marginLeft: '200px' }}
    >
      <Tooltip {...args}>
        <span>
          <Button theme="primary">Hover here</Button>
        </span>
      </Tooltip>
    </div>
  );
};
