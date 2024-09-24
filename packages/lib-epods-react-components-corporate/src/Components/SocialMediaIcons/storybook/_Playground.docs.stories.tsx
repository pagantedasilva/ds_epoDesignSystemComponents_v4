import React from 'react';
import { SocialMediaIconsProps } from '..';
import { SocialMediaIcons } from '../index';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/SocialMediaIcons',
  component: SocialMediaIcons,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ ...args }: SocialMediaIconsProps) => {
  const { soMeIconsVariant } = args;

  return (
    <div style={{ width: '100px', height: '100px' }}>
      <SocialMediaIcons soMeIconsVariant={soMeIconsVariant} />
    </div>
  );
};
