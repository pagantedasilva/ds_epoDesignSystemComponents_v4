import React from 'react';
import { CorporateBadge, CorporateBadgeProps } from '../..';
import { useStyletron } from '../../../../Themes';
import { argTypes } from '../config/argTypes';

export default {
  title: 'Information/CorporateBadge/Variants',
  component: CorporateBadge,
  argTypes: {
    theme: {
      description: 'Defines the variant of the component',
      table: { category: 'Theme and layout' },
      control: {
        type: 'select',
        options: ['light', 'dark', 'info', 'warning', 'error', 'success'],
      },
    },
    children: {
      description: 'Content of the badge',
      table: {
        category: 'Content',
      },
      control: { type: 'text' },
    },
    isNotification: {
      table: { disable: true },
    },
  },
};

export const IsNOTNotification = ({ children = '1', theme }: CorporateBadgeProps) => {
  const [css] = useStyletron();

  return (
    <div className="d-flex p-m align-items-center">
      <span
        className={css({
          fontSize: '14px',
          paddingRight: '6px',
        })}
      >
        List Item
      </span>
      <CorporateBadge theme={theme} isNotification={false}>
        {children}
      </CorporateBadge>
    </div>
  );
};
