import React from 'react';
import { Footer } from '../index';
import { FooterProps } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Footer',
  component: Footer,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ ...args }: FooterProps) => {
  const { variant } = args;

  return (
    <div>
      <Footer variant={variant} />
    </div>
  );
};
