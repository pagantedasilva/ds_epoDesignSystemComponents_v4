import React from 'react';
import { Footer } from '../index';
import { argTypes } from './config/argTypes';
import { FooterProps } from '../types';

export default {
  title: 'Navigation/Footer',
  component: Footer,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ ...args }: FooterProps) => {
  const { footerVariant, ...rest } = args;

  return (
    <div>
      <Footer footerVariant={footerVariant} {...rest}/>
    </div>
  );
};