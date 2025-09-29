import React from 'react';
import { Badge } from '..';
import { useStyletron } from '../../../Themes';
import { CorporateBadgeProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Badge',
  component: Badge,
  argTypes: argTypes,
};

export const Playground = ({ children, theme }: CorporateBadgeProps) => {
  const [css] = useStyletron();

  return (
    <div
      className={`d-flex p-s align-items-center ${css({
        backgroundColor: theme === 'white' ? '#3a3e47' : 'transparent',
      })}`}
    >
      <Badge theme={theme}>{children}</Badge>
      <span
        className={`pl-xs ${css({
          color: theme === 'white' ? 'white' : 'black',
        })}`}
      >
        List Item
      </span>
    </div>
  );
};
