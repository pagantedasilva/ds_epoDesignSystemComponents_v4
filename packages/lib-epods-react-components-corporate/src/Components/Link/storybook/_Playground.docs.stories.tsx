import React from 'react';
import { Link } from '../index';
import { LinkProps } from '../types';
import { baseArgTypes } from './config/argTypes';

export default {
  title: 'Navigation/Link',
  component: Link,
  argTypes: baseArgTypes,
};

export const PlaygroundLite = ({ ...args }: LinkProps) => {
  return <Link {...args} />;
};
