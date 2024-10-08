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
      table: { disable: true },
    },
    isNotification: {
        table: { disable: true },
      },
  },
};

export const IsNotification = ({ children, theme }: CorporateBadgeProps) => {
  const [css] = useStyletron();

  return (
    <div className="d-flex p-m align-items-center">
      <CorporateBadge theme={theme} isNotification={true} />

      <span
        className={css({
          fontSize: '14px',
          paddingLeft: '6px',
        })}
      >
        List Item
      </span>
    </div>
  );
};
