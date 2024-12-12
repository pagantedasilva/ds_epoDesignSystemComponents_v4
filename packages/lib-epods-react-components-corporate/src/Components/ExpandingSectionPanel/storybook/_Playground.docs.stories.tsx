import React from 'react';
import { HeadlineComponent, ExpandingSectionPanel } from '../index';
import { ExpandingSectionPanelProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/ExpandingSectionPanel',
  component: ExpandingSectionPanel,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const Playground = ({ ...args }: ExpandingSectionPanelProps) => {
  return (
    <div
      className="p-m"
      style={{
        maxWidth: '876px',
      }}
    >
      <ExpandingSectionPanel {...args}>
        <HeadlineComponent
          checked
          headline="Headline 5"
          description="Short discription text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
          onChange={() => console.log('CHANGED!')}
        />
        <HeadlineComponent
          headline="Headline 5"
          description="Short discription text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
        />
        <HeadlineComponent
          checked
          headline="Headline 5"
          description="Short discription text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
        />
        <HeadlineComponent
          headline="Headline 5"
          description="Short discription text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
        />
        <HeadlineComponent
          headline="Headline 5"
          description="Short discription text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
        />
      </ExpandingSectionPanel>
    </div>
  );
};

Playground.args = {
  title: 'Headline 3',
  subtitle:
    'Short description text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
};
