import React from 'react';
import { Badge, BadgeProps } from '..';
import { useStyletron } from '../../../Themes';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Badge',
  component: Badge,
  argTypes: argTypes,
};

export const Playground = ({ children, theme }: BadgeProps) => {
  const isNotification = children == '' || children == undefined;
  const [css] = useStyletron();

  return (
    <div className="d-flex p-m align-items-center">
      {!isNotification && (
        <span
          className={css({
            fontSize: '14px',
            paddingRight: '6px',
          })}
        >
          List Item
        </span>
      )}
        <Badge theme={theme} >
          {children}
        </Badge>
      {isNotification && (
        <span
          className={css({
            fontSize: '14px',
            paddingLeft: '6px',
          })}
        >
          List Item
        </span>
      )}
    </div>
  );
};
