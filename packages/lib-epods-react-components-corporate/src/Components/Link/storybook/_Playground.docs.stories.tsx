import React from 'react';
import { Link } from '../index';
import { LinkProps } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Link',
  component: Link,
  argTypes: argTypes,
  args: {
    // story: 'prod',
  },
};

export const PlaygroundLite = ({ ...args }: LinkProps) => {
  const { 
    variant, 
    label, 
    icon,
    url,
    size
   } = args;

  return (
      <Link 
      variant={variant} 
      icon={icon} 
      url={url}
      size={size}
      >
        {label}
      </Link>
  );
};
