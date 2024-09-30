import React from 'react';
import { SocialMediaIcons } from '../index';
import { SocialMediaIconsProps } from '..';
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
  const { variant } = args;
 
  return (
    <div style={{width: '100px', height: '100px'}} >
      <SocialMediaIcons variant={variant} />
    </div>
  );
};