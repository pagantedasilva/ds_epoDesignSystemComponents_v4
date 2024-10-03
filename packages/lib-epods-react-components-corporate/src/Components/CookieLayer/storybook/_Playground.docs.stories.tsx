import React from 'react';
import { CookieLayer, CookieLayerContainer } from '../index';
import { CookieLayerProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Components&Patterns/CookieLayer',
  component: CookieLayer,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ ...args }: CookieLayerProps) => {
  return (
    <div>
      <CookieLayer>
        <CookieLayerContainer>
          
        </CookieLayerContainer>
      </CookieLayer>
    </div>
  );
};
