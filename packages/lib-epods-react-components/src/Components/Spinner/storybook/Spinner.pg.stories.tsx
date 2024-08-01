import React from 'react';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Spinner, SpinnerProps } from '..';
import { argTypes } from './config/argTypes';
export default {
  title: 'Drupal/Information/Spinner',
  component: Spinner,
  argTypes: argTypes,
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = ({ ...args }: SpinnerProps) => (
  <div className="p-m">
    <Spinner {...args} />
  </div>
);
