import React from 'react';
import { CorporateBadge, CorporateBadgeProps } from '..';
import { useStyletron } from '../../../Themes';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/CorporateBadge',
  component: CorporateBadge,
  argTypes: argTypes,
};

export const Playground = ({ children, theme }: CorporateBadgeProps) => {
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
        <CorporateBadge theme={theme} isNotification={isNotification}>
          {children}
        </CorporateBadge>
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
