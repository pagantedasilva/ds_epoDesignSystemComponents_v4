import React from 'react';
import { Link } from '../index';
import { LinkProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Link',
  component: Link,
  argTypes: argTypes,
};

export const PlaygroundLite = ({ ...args }: LinkProps) => {
  return <Link {...args} />;
};
