import React from 'react';
import { Link } from '../index';
import { LinkProps } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Link',
  component: Link,
  argTypes: argTypes,
};

export const PlaygroundLite = ({ ...args }: LinkProps) => {
  const { variant, children, icon, href, size } = args;

  return (
    <Link variant={variant} icon={icon} href={href} size={size}>
      {children}
    </Link>
  );
};
