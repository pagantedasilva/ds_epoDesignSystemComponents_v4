import React from 'react';
import { Badge, BadgeProps } from '../';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { argTypes } from './config/argTypes';

export default {
  title: 'Drupal/Information/Badge',
  component: Badge,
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
export const PlaygroundLite = ({
  children = (
    <>
      <b>Badge - </b>123
    </>
  ),
  theme,
  size = 'default',
  ...args
}: BadgeProps) => {
  return (
    <div className="p-m">
      <Badge theme={theme} disabled={false} size={size} {...args}>
        {children}
      </Badge>
    </div>
  );
};
