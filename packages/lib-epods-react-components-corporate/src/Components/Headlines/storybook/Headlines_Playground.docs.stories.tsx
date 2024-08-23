import React from 'react';
import { HeadlineComponent, HeadlinesPanel } from '../index';
import { HeadlinesPanelProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Headlines',
  component: HeadlinesPanel,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const Playground = ({ ...args }: HeadlinesPanelProps) => {
  return (
    <div
      className="p-m"
      style={{
        maxWidth: '876px',
      }}
    >
      <HeadlinesPanel {...args}>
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
      </HeadlinesPanel>
    </div>
  );
};

Playground.args = {
  title: 'Headline 3',
  subtitle:
    'Short description text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
};
